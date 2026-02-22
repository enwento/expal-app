import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getSpendingPrediction } from "@/services/geminiService";
import { Expense } from "@/types";

interface SpendingPredictionProps {
  expenses: Expense[];
}

export default function SpendingPrediction({ expenses }: SpendingPredictionProps) {
  const [prediction, setPrediction] = useState<string | null>(null);
  const [isPredicting, setIsPredicting] = useState(false);

  const handlePredict = async () => {
    setIsPredicting(true);
    const oneMonthAgo = new Date();
    oneMonthAgo.setMonth(oneMonthAgo.getMonth() - 1);

    const recentExpenses = expenses
      .filter((e) => new Date(e.date) >= oneMonthAgo)
      .map((e) => ({ amount: e.amount, category: e.category, date: e.date.toISOString() }));

    const result = await getSpendingPrediction(recentExpenses);
    setPrediction(result);
    setIsPredicting(false);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Spending Prediction</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <Button onClick={handlePredict} disabled={isPredicting} className="w-full">
          {isPredicting ? "Predicting..." : "Predict Next Month's Spending"}
        </Button>
        {prediction && (
          <div className="p-4 bg-muted rounded-lg text-center">
            <p className="text-sm text-muted-foreground">Predicted spending next month</p>
            <p className="text-2xl font-bold mt-1">
              ₹{parseFloat(prediction).toLocaleString("en-IN")}
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
