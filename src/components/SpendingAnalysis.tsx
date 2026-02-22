import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { analyzeSpending } from "@/services/geminiService";
import { Expense } from "@/types";

interface SpendingAnalysisProps {
  expenses: Expense[];
}

export default function SpendingAnalysis({ expenses }: SpendingAnalysisProps) {
  const [analysis, setAnalysis] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleAnalyzeSpending = async () => {
    setIsAnalyzing(true);
    const oneWeekAgo = new Date();
    oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);

    const recentExpenses = expenses
      .filter((expense) => new Date(expense.date) >= oneWeekAgo)
      .map((e) => ({ amount: e.amount, category: e.category, date: e.date.toISOString() }));

    const result = await analyzeSpending(recentExpenses);
    setAnalysis(result || "Could not analyze spending at this time.");
    setIsAnalyzing(false);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Spending Analysis</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <Button onClick={handleAnalyzeSpending} disabled={isAnalyzing} className="w-full">
          {isAnalyzing ? "Analyzing..." : "Why did I overspend last week?"}
        </Button>
        {analysis && (
          <div className="p-4 bg-muted rounded-lg">
            <p className="text-sm">{analysis}</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
