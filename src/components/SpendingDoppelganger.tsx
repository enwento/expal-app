import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getSpendingDoppelganger } from "@/services/geminiService";
import { Expense } from "@/types";

interface SpendingDoppelgangerProps {
  expenses: Expense[];
}

export default function SpendingDoppelganger({ expenses }: SpendingDoppelgangerProps) {
  const [doppelganger, setDoppelganger] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerateDoppelganger = async () => {
    setIsGenerating(true);
    const expenseData = expenses.map((e) => ({
      amount: e.amount,
      category: e.category,
      date: e.date.toISOString(),
    }));
    const result = await getSpendingDoppelganger(expenseData);
    setDoppelganger(result || "Could not generate a doppelganger at this time.");
    setIsGenerating(false);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Spending Doppelganger</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <Button onClick={handleGenerateDoppelganger} disabled={isGenerating} className="w-full">
          {isGenerating ? "Generating..." : "Find My Spending Doppelganger"}
        </Button>
        {doppelganger && (
          <div className="p-4 bg-muted rounded-lg">
            <p className="text-sm italic">{doppelganger}</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
