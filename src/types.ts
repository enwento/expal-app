export interface Expense {
  id: string;
  amount: number;
  description: string;
  category: string;
  date: Date;
  mood?: string;
  isShared?: boolean;
}

export interface Envelope {
  id: string;
  name: string;
  budget: number;
  spent: number;
}

export interface SavingsGoal {
  id: string;
  name: string;
  target: number;
  current: number;
}
