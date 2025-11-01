import { create } from "zustand";
import { mockTransactions, mockCategories, type MonthlyData, type CategoryData } from "@/lib/mockData";

interface DashboardState {
  transactions: MonthlyData[];
  categories: CategoryData[];
  loading: boolean;
  totalIncome: number;
  totalExpenses: number;
  savings: number;
  healthScore: number;
  fetchDashboardData: () => Promise<void>;
  calculateMetrics: () => void;
}

export const useDashboardStore = create<DashboardState>((set, get) => ({
  transactions: [],
  categories: [],
  loading: true,
  totalIncome: 0,
  totalExpenses: 0,
  savings: 0,
  healthScore: 0,

  fetchDashboardData: async () => {
    set({ loading: true });
    
    // Simulate API call delay
    await new Promise((resolve) => setTimeout(resolve, 800));

    set({
      transactions: mockTransactions,
      categories: mockCategories,
      loading: false,
    });

    get().calculateMetrics();
  },

  calculateMetrics: () => {
    const { transactions } = get();
    const totalIncome = transactions.reduce((sum, item) => sum + item.income, 0);
    const totalExpenses = transactions.reduce((sum, item) => sum + item.expenses, 0);
    const savings = totalIncome - totalExpenses;
    
    // Calculate health score
    const savingsRatio = totalIncome > 0 ? (savings / totalIncome) * 100 : 0;
    const healthScore = Math.min(100, Math.max(0, 50 + (savingsRatio * 0.5)));
    
    set({
      totalIncome,
      totalExpenses,
      savings,
      healthScore: Math.round(healthScore),
    });
  },
}));

