import { create } from "zustand";

interface Transaction {
  id: string;
  amount: number;
  description: string;
  category: string;
  type: "income" | "expense";
  date: string;
}

interface Budget {
  id: string;
  category: string;
  amount: number;
  period: string;
}

interface Goal {
  id: string;
  title: string;
  target_amount: number;
  current_amount: number;
  target_date: string;
}

interface FinanceState {
  transactions: Transaction[];
  budgets: Budget[];
  goals: Goal[];
  setTransactions: (transactions: Transaction[]) => void;
  setBudgets: (budgets: Budget[]) => void;
  setGoals: (goals: Goal[]) => void;
  addTransaction: (transaction: Transaction) => void;
  addBudget: (budget: Budget) => void;
  addGoal: (goal: Goal) => void;
}

export const useFinanceStore = create<FinanceState>((set) => ({
  transactions: [],
  budgets: [],
  goals: [],
  setTransactions: (transactions) => set({ transactions }),
  setBudgets: (budgets) => set({ budgets }),
  setGoals: (goals) => set({ goals }),
  addTransaction: (transaction) =>
    set((state) => ({ transactions: [...state.transactions, transaction] })),
  addBudget: (budget) =>
    set((state) => ({ budgets: [...state.budgets, budget] })),
  addGoal: (goal) => set((state) => ({ goals: [...state.goals, goal] })),
}));
