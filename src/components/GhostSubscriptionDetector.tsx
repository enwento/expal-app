import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { detectSubscriptions } from "@/services/geminiService";
import { Expense } from "@/types";

interface GhostSubscriptionDetectorProps {
  expenses: Expense[];
}

export default function GhostSubscriptionDetector({ expenses }: GhostSubscriptionDetectorProps) {
  const [subscriptions, setSubscriptions] = useState<
    { name: string; amount: number; last_payment: string }[] | null
  >(null);
  const [isDetecting, setIsDetecting] = useState(false);

  const handleDetectSubscriptions = async () => {
    setIsDetecting(true);
    const expenseData = expenses.map((e) => ({
      amount: e.amount,
      description: e.description,
      date: e.date.toISOString(),
    }));
    const result = await detectSubscriptions(expenseData);
    setSubscriptions(result);
    setIsDetecting(false);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Ghost Subscription Detector</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <Button onClick={handleDetectSubscriptions} disabled={isDetecting} className="w-full">
          {isDetecting ? "Scanning for subscriptions..." : "Find Forgotten Subscriptions"}
        </Button>
        {subscriptions && (
          <div>
            {subscriptions.length > 0 ? (
              <ul className="space-y-2 text-sm">
                {subscriptions.map((sub, index) => (
                  <li
                    key={index}
                    className="flex justify-between p-2 bg-muted rounded-lg"
                  >
                    <span>{sub.name}</span>
                    <span>₹{sub.amount.toFixed(2)} / month</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-center text-muted-foreground">
                No potential subscriptions found.
              </p>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
