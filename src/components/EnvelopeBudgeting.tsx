import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Envelope, Expense } from "@/types";
import { Plus } from "lucide-react";

interface EnvelopeBudgetingProps {
  expenses: Expense[];
}

export default function EnvelopeBudgeting({ expenses }: EnvelopeBudgetingProps) {
  const [envelopes, setEnvelopes] = useState<Envelope[]>(() => {
    const saved = localStorage.getItem("envelopes");
    return saved
      ? JSON.parse(saved)
      : [
          { id: "1", name: "Food", budget: 5000, spent: 0 },
          { id: "2", name: "Transport", budget: 2000, spent: 0 },
          { id: "3", name: "Shopping", budget: 3000, spent: 0 },
        ];
  });
  const [newName, setNewName] = useState("");
  const [newBudget, setNewBudget] = useState("");

  useEffect(() => {
    localStorage.setItem("envelopes", JSON.stringify(envelopes));
  }, [envelopes]);

  const envelopesWithSpent = envelopes.map((env) => ({
    ...env,
    spent: expenses
      .filter((e) => e.category.toLowerCase() === env.name.toLowerCase())
      .reduce((sum, e) => sum + e.amount, 0),
  }));

  const addEnvelope = () => {
    if (!newName || !newBudget) return;
    setEnvelopes([
      ...envelopes,
      { id: crypto.randomUUID(), name: newName, budget: parseFloat(newBudget), spent: 0 },
    ]);
    setNewName("");
    setNewBudget("");
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Envelope Budgets</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {envelopesWithSpent.map((env) => {
          const pct = Math.min((env.spent / env.budget) * 100, 100);
          const isOver = env.spent > env.budget;
          return (
            <div key={env.id} className="space-y-1">
              <div className="flex justify-between text-sm">
                <span>{env.name}</span>
                <span className={isOver ? "text-red-500" : "text-muted-foreground"}>
                  ₹{env.spent.toFixed(0)} / ₹{env.budget.toFixed(0)}
                </span>
              </div>
              <div className="h-2 bg-muted rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all ${isOver ? "bg-red-500" : "bg-primary"}`}
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
          );
        })}
        <div className="flex gap-2 pt-2">
          <Input
            placeholder="Category"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            className="flex-1"
          />
          <Input
            placeholder="Budget"
            type="number"
            value={newBudget}
            onChange={(e) => setNewBudget(e.target.value)}
            className="w-24"
          />
          <Button onClick={addEnvelope} size="icon" variant="outline">
            <Plus className="h-4 w-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
