export interface MonthlyData {
  month: string;
  income: number;
  expenses: number;
}

export interface CategoryData {
  name: string;
  value: number;
}

export const mockTransactions: MonthlyData[] = [
  { month: "June", income: 50000, expenses: 32000 },
  { month: "July", income: 52000, expenses: 35000 },
  { month: "August", income: 54000, expenses: 37000 },
  { month: "September", income: 56000, expenses: 40000 },
  { month: "October", income: 58000, expenses: 42000 },
  { month: "November", income: 60000, expenses: 45000 },
];

export const mockCategories: CategoryData[] = [
  { name: "Food", value: 30 },
  { name: "Rent", value: 25 },
  { name: "Shopping", value: 20 },
  { name: "Travel", value: 15 },
  { name: "Others", value: 10 },
];

// Helper functions
export const getTotalIncome = (): number => {
  return mockTransactions.reduce((sum, item) => sum + item.income, 0);
};

export const getTotalExpenses = (): number => {
  return mockTransactions.reduce((sum, item) => sum + item.expenses, 0);
};

export const getSavings = (): number => {
  return getTotalIncome() - getTotalExpenses();
};

export const getFinancialHealthScore = (): number => {
  // Mock calculation: Based on savings ratio
  const totalIncome = getTotalIncome();
  const totalExpenses = getTotalExpenses();
  const savingsRatio = (getSavings() / totalIncome) * 100;
  
  // Score between 0-100, with a base score of 50
  const score = Math.min(100, Math.max(0, 50 + (savingsRatio * 0.5)));
  return Math.round(score);
};

