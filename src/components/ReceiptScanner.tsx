import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { parseReceipt } from "@/services/geminiService";
import { Camera } from "lucide-react";

interface ReceiptScannerProps {
  onExpenseParsed: (amount: string, description: string) => void;
}

export default function ReceiptScanner({ onExpenseParsed }: ReceiptScannerProps) {
  const [receiptImage, setReceiptImage] = useState<string | null>(null);
  const [isParsing, setIsParsing] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isCameraOpen, setIsCameraOpen] = useState(false);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setReceiptImage(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleParseReceipt = async () => {
    if (!receiptImage) return;
    setIsParsing(true);
    const base64Data = receiptImage.split(",")[1];
    const mimeType = receiptImage.split(";")[0].split(":")[1];
    const result = await parseReceipt({ inlineData: { data: base64Data, mimeType } });
    if (result) {
      onExpenseParsed(result.amount, result.description);
    }
    setIsParsing(false);
    setReceiptImage(null);
  };

  const openCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        setIsCameraOpen(true);
      }
    } catch {
      alert("Could not access camera. Please grant permission and try again.");
    }
  };

  const takePicture = () => {
    if (videoRef.current) {
      const canvas = document.createElement("canvas");
      canvas.width = videoRef.current.videoWidth;
      canvas.height = videoRef.current.videoHeight;
      canvas.getContext("2d")?.drawImage(videoRef.current, 0, 0);
      setReceiptImage(canvas.toDataURL("image/jpeg"));
      closeCamera();
    }
  };

  const closeCamera = () => {
    if (videoRef.current?.srcObject) {
      (videoRef.current.srcObject as MediaStream).getTracks().forEach((t) => t.stop());
      videoRef.current.srcObject = null;
    }
    setIsCameraOpen(false);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Photo Receipt Vault</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {!isCameraOpen && (
          <div className="space-y-2">
            <Label>Upload a receipt</Label>
            <div className="flex gap-2">
              <Button variant="outline" onClick={() => fileInputRef.current?.click()} className="w-full">
                Upload Image
              </Button>
              <Input
                type="file"
                accept="image/*"
                ref={fileInputRef}
                onChange={handleFileChange}
                className="hidden"
              />
              <Button variant="outline" onClick={openCamera} size="icon">
                <Camera className="h-4 w-4" />
              </Button>
            </div>
          </div>
        )}

        {isCameraOpen && (
          <div className="space-y-2">
            <video ref={videoRef} autoPlay className="w-full rounded-lg" />
            <div className="flex gap-2">
              <Button onClick={takePicture} className="w-full">Take Picture</Button>
              <Button onClick={closeCamera} variant="destructive" className="w-full">Close</Button>
            </div>
          </div>
        )}

        {receiptImage && !isCameraOpen && (
          <div className="space-y-2">
            <img
              src={receiptImage}
              alt="Receipt preview"
              className="rounded-lg max-h-60 w-full object-contain"
            />
            <div className="flex gap-2">
              <Button onClick={handleParseReceipt} disabled={isParsing} className="w-full">
                {isParsing ? "Scanning..." : "Scan Receipt"}
              </Button>
              <Button onClick={() => setReceiptImage(null)} variant="outline" className="w-full">
                Clear
              </Button>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
