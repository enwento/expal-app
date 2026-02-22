import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { SavingsGoal } from "@/types";
import { Plus, Trash2 } from "lucide-react";

export default function SavingsGoals() {
  const [goals, setGoals] = useState<SavingsGoal[]>(() => {
    const saved = localStorage.getItem("savingsGoals");
    return saved ? JSON.parse(saved) : [];
  });
  const [name, setName] = useState("");
  const [target, setTarget] = useState("");
  const [contribution, setContribution] = useState<Record<string, string>>({});

  useEffect(() => {
    localStorage.setItem("savingsGoals", JSON.stringify(goals));
  }, [goals]);

  const addGoal = () => {
    if (!name || !target) return;
    setGoals([...goals, { id: crypto.randomUUID(), name, target: parseFloat(target), current: 0 }]);
    setName("");
    setTarget("");
  };

  const addContribution = (id: string) => {
    const amount = parseFloat(contribution[id] || "0");
    if (!amount) return;
    setGoals(goals.map((g) => (g.id === id ? { ...g, current: g.current + amount } : g)));
    setContribution({ ...contribution, [id]: "" });
  };

  const deleteGoal = (id: string) => {
    setGoals(goals.filter((g) => g.id !== id));
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Savings Goals</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {goals.map((goal) => {
          const pct = Math.min((goal.current / goal.target) * 100, 100);
          return (
            <div key={goal.id} className="space-y-2 p-3 bg-muted rounded-lg">
              <div className="flex justify-between items-center">
                <span className="font-medium text-sm">{goal.name}</span>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-6 w-6"
                  onClick={() => deleteGoal(goal.id)}
                >
                  <Trash2 className="h-3 w-3" />
                </Button>
              </div>
              <div className="h-2 bg-background rounded-full overflow-hidden">
                <div
                  className="h-full bg-emerald-500 rounded-full transition-all"
                  style={{ width: `${pct}%` }}
                />
              </div>
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>₹{goal.current.toFixed(0)}</span>
                <span>₹{goal.target.toFixed(0)}</span>
              </div>
              <div className="flex gap-2">
                <Input
                  type="number"
                  placeholder="Add ₹"
                  value={contribution[goal.id] || ""}
                  onChange={(e) => setContribution({ ...contribution, [goal.id]: e.target.value })}
                  className="h-8 text-xs"
                />
                <Button onClick={() => addContribution(goal.id)} size="sm" variant="outline" className="h-8 text-xs">
                  Add
                </Button>
              </div>
            </div>
          );
        })}
        <div className="flex gap-2">
          <Input
            placeholder="Goal name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="flex-1"
          />
          <Input
            type="number"
            placeholder="Target ₹"
            value={target}
            onChange={(e) => setTarget(e.target.value)}
            className="w-28"
          />
          <Button onClick={addGoal} size="icon" variant="outline">
            <Plus className="h-4 w-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
