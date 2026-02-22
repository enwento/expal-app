import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Expense } from "@/types";
import CurrencyConverter from "@/components/CurrencyConverter";
import SavingsGoals from "@/components/SavingsGoals";
import SavingsLineChart from "@/components/LineChart";
import ExpenseChart from "@/components/ExpenseChart";
import SmartInput from "@/components/SmartInput";
import SpendingPrediction from "@/components/SpendingPrediction";
import EnvelopeBudgeting from "@/components/EnvelopeBudgeting";
import TodaysSpending from "@/components/TodaysSpending";
import VoiceInput from "@/components/VoiceInput";
import BankAlertParser from "@/components/BankAlertParser";
import SpendingAnalysis from "@/components/SpendingAnalysis";
import GhostSubscriptionDetector from "@/components/GhostSubscriptionDetector";
import SpendingDoppelganger from "@/components/SpendingDoppelganger";
import ReceiptScanner from "@/components/ReceiptScanner";
import {
  getCategoryFromDescription,
  parseExpenseFromNaturalLanguage,
  detectSharedExpense,
} from "@/services/geminiService";
import { Sun, Moon, Users } from "lucide-react";

export default function App() {
  const [expenses, setExpenses] = useState<Expense[]>(() => {
    const saved = localStorage.getItem("expenses");
    if (saved) {
      return JSON.parse(saved).map((e: Expense & { date: string }) => ({
        ...e,
        date: new Date(e.date),
      }));
    }
    return [];
  });
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("Other");
  const [mood, setMood] = useState<string | undefined>(undefined);
  const [isCategorizing, setIsCategorizing] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [expenses]);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  const handleAddExpense = async () => {
    if (!amount || !description) return;

    const newExpense: Expense = {
      id: crypto.randomUUID(),
      amount: parseFloat(amount),
      description,
      category,
      date: new Date(),
      mood,
    };

    const isDuplicate = expenses.some(
      (e) =>
        e.amount === newExpense.amount &&
        e.description === newExpense.description &&
        new Date(e.date).getTime() > Date.now() - 60000
    );

    if (isDuplicate) {
      if (!window.confirm("This looks like a duplicate transaction. Add anyway?")) return;
    }

    const isShared = await detectSharedExpense(description);
    if (isShared) {
      if (window.confirm("This looks like a shared expense. Mark it as shared?")) {
        newExpense.isShared = true;
      }
    }

    setExpenses((prev) => [newExpense, ...prev]);
    setAmount("");
    setDescription("");
    setCategory("Other");
    setMood(undefined);
  };

  const handleCategorize = async () => {
    if (!description) return;
    setIsCategorizing(true);
    const suggested = await getCategoryFromDescription(description);
    setCategory(suggested);
    setIsCategorizing(false);
  };

  const handleExpenseParsed = (parsedAmount: string, parsedDescription: string) => {
    setAmount(parsedAmount);
    setDescription(parsedDescription);
  };

  const handleVoiceTranscript = async (transcript: string) => {
    const parsed = await parseExpenseFromNaturalLanguage(transcript);
    if (parsed) handleExpenseParsed(parsed.amount, parsed.description);
  };

  const totalExpenses = expenses.reduce((sum, e) => sum + e.amount, 0);

  return (
    <div className="flex flex-col min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
      <header className="p-4 border-b bg-white dark:bg-gray-800 dark:border-gray-700 shadow-sm flex justify-between items-center sticky top-0 z-10">
        <div>
          <h1 className="text-2xl font-bold text-gray-800 dark:text-white">Expal</h1>
          <p className="text-xs text-muted-foreground">Smart Expense Manager</p>
        </div>
        <Button onClick={() => setTheme(theme === "light" ? "dark" : "light")} variant="ghost" size="icon">
          {theme === "light" ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
        </Button>
      </header>

      <main className="flex-1 p-4 md:p-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Left / Main column */}
          <div className="md:col-span-2 space-y-6">
            {/* Smart + Voice input bar */}
            <div className="flex gap-2">
              <div className="flex-grow">
                <SmartInput onExpenseParsed={handleExpenseParsed} />
              </div>
              <VoiceInput onTranscript={handleVoiceTranscript} />
            </div>

            {/* Add Expense form */}
            <Card>
              <CardHeader>
                <CardTitle>Add New Expense</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="amount">Amount (₹)</Label>
                  <Input
                    id="amount"
                    type="number"
                    placeholder="0.00"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Input
                    id="description"
                    placeholder="What did you spend on?"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleAddExpense()}
                  />
                </div>
                <div className="flex items-end gap-2">
                  <div className="space-y-2 flex-1">
                    <Label>Category</Label>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="outline" className="w-full justify-start">
                          {category}
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent>
                        {["Food", "Transport", "Shopping", "Utilities", "Other"].map((c) => (
                          <DropdownMenuItem key={c} onSelect={() => setCategory(c)}>
                            {c}
                          </DropdownMenuItem>
                        ))}
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                  <Button onClick={handleCategorize} disabled={isCategorizing || !description}>
                    {isCategorizing ? "Categorizing..." : "AI Categorize"}
                  </Button>
                </div>
                <div className="space-y-2">
                  <Label>How are you feeling?</Label>
                  <div className="flex justify-around p-2 bg-muted rounded-lg">
                    {["😊", "😟", "😠", "😐", "🎉"].map((m) => (
                      <button
                        key={m}
                        onClick={() => setMood(mood === m ? undefined : m)}
                        className={`text-2xl p-2 rounded-full transition-colors ${
                          mood === m ? "bg-primary" : "hover:bg-accent"
                        }`}
                      >
                        {m}
                      </button>
                    ))}
                  </div>
                </div>
                <Button onClick={handleAddExpense} className="w-full" disabled={!amount || !description}>
                  Add Expense
                </Button>
              </CardContent>
            </Card>

            {/* Recent transactions */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Transactions</CardTitle>
              </CardHeader>
              <CardContent>
                {expenses.length === 0 ? (
                  <p className="text-sm text-muted-foreground text-center py-4">
                    No expenses yet. Add your first one!
                  </p>
                ) : (
                  <ul className="space-y-2">
                    {expenses.slice(0, 20).map((expense) => (
                      <li
                        key={expense.id}
                        className="flex justify-between items-center py-2 border-b border-border last:border-0"
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          {expense.isShared && <Users className="h-4 w-4 shrink-0 text-blue-500" />}
                          <div className="min-w-0">
                            <p className="text-sm font-medium truncate">{expense.description}</p>
                            <p className="text-xs text-muted-foreground">
                              {expense.category} ·{" "}
                              {new Date(expense.date).toLocaleDateString("en-IN", {
                                day: "numeric",
                                month: "short",
                              })}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          {expense.mood && <span className="text-lg">{expense.mood}</span>}
                          <span className="font-semibold">₹{expense.amount.toFixed(2)}</span>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </CardContent>
            </Card>

            {/* Charts */}
            <Card>
              <CardHeader>
                <CardTitle>Spending by Category</CardTitle>
              </CardHeader>
              <CardContent>
                <ExpenseChart expenses={expenses} />
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Savings Growth</CardTitle>
              </CardHeader>
              <CardContent>
                <SavingsLineChart />
              </CardContent>
            </Card>
          </div>

          {/* Right / Sidebar column */}
          <div className="space-y-6">
            <TodaysSpending expenses={expenses} />

            <Card>
              <CardHeader>
                <CardTitle>Monthly Summary</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold">₹{totalExpenses.toFixed(2)}</p>
                <p className="text-sm text-muted-foreground mt-1">total expenses recorded</p>
              </CardContent>
            </Card>

            <EnvelopeBudgeting expenses={expenses} />
            <CurrencyConverter />
            <SavingsGoals />
            <SpendingPrediction expenses={expenses} />
            <BankAlertParser onExpenseParsed={handleExpenseParsed} />
            <SpendingAnalysis expenses={expenses} />
            <GhostSubscriptionDetector expenses={expenses} />
            <SpendingDoppelganger expenses={expenses} />
            <ReceiptScanner onExpenseParsed={handleExpenseParsed} />
          </div>
        </div>
      </main>

      <footer className="py-4 text-center text-xs text-muted-foreground border-t">
        Expal – Smart Expense Manager · Powered by Gemini AI
      </footer>
    </div>
  );
}
