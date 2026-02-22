import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Expense } from "@/types";

interface TodaysSpendingProps {
  expenses: Expense[];
}

export default function TodaysSpending({ expenses }: TodaysSpendingProps) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const todaysExpenses = expenses.filter((e) => new Date(e.date) >= today);
  const total = todaysExpenses.reduce((sum, e) => sum + e.amount, 0);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Today's Spending</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-3xl font-bold">₹{total.toFixed(2)}</p>
        <p className="text-sm text-muted-foreground mt-1">
          {todaysExpenses.length} transaction{todaysExpenses.length !== 1 ? "s" : ""} today
        </p>
        {todaysExpenses.length > 0 && (
          <ul className="mt-3 space-y-1">
            {todaysExpenses.map((e) => (
              <li key={e.id} className="flex justify-between text-sm">
                <span className="text-muted-foreground truncate max-w-[70%]">{e.description}</span>
                <span className="font-medium">₹{e.amount.toFixed(2)}</span>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}
