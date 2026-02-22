import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { parseExpenseFromBankAlert } from "@/services/geminiService";

interface BankAlertParserProps {
  onExpenseParsed: (amount: string, description: string) => void;
}

export default function BankAlertParser({ onExpenseParsed }: BankAlertParserProps) {
  const [alertText, setAlertText] = useState("");
  const [isParsing, setIsParsing] = useState(false);

  const handleParse = async () => {
    if (!alertText) return;
    setIsParsing(true);
    const result = await parseExpenseFromBankAlert(alertText);
    if (result) {
      onExpenseParsed(result.amount, result.description);
      setAlertText("");
    }
    setIsParsing(false);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Bank Alert Parser</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="bank-alert">Paste a bank SMS / alert</Label>
          <textarea
            id="bank-alert"
            className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            placeholder='e.g. "INR 1,500.00 debited from A/C XX1234 at Swiggy on 15-Jan-25"'
            value={alertText}
            onChange={(e) => setAlertText(e.target.value)}
          />
        </div>
        <Button onClick={handleParse} disabled={isParsing || !alertText} className="w-full">
          {isParsing ? "Parsing..." : "Parse Alert"}
        </Button>
      </CardContent>
    </Card>
  );
}
