import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { parseExpenseFromNaturalLanguage } from "@/services/geminiService";
import { Sparkles } from "lucide-react";

interface SmartInputProps {
  onExpenseParsed: (amount: string, description: string) => void;
}

export default function SmartInput({ onExpenseParsed }: SmartInputProps) {
  const [text, setText] = useState("");
  const [isParsing, setIsParsing] = useState(false);

  const handleParse = async () => {
    if (!text) return;
    setIsParsing(true);
    const result = await parseExpenseFromNaturalLanguage(text);
    if (result) {
      onExpenseParsed(result.amount, result.description);
      setText("");
    }
    setIsParsing(false);
  };

  return (
    <div className="flex gap-2">
      <Input
        placeholder='Try: "spent 450 on lunch with team" or "uber to airport 850"'
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && handleParse()}
      />
      <Button onClick={handleParse} disabled={isParsing || !text} variant="outline" size="icon">
        <Sparkles className="h-4 w-4" />
      </Button>
    </div>
  );
}
