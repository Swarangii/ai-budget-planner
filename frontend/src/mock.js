// Mock data for budget planner
export const mockCategories = [
  { id: '1', name: 'Food & Dining', type: 'expense', color: '#FF6B6B', budget: 800, icon: '🍽️' },
  { id: '2', name: 'Transportation', type: 'expense', color: '#4ECDC4', budget: 400, icon: '🚗' },
  { id: '3', name: 'Entertainment', type: 'expense', color: '#45B7D1', budget: 300, icon: '🎬' },
  { id: '4', name: 'Shopping', type: 'expense', color: '#F9CA24', budget: 500, icon: '🛒' },
  { id: '5', name: 'Bills & Utilities', type: 'expense', color: '#F0932B', budget: 600, icon: '💡' },
  { id: '6', name: 'Healthcare', type: 'expense', color: '#6C5CE7', budget: 200, icon: '🏥' },
  { id: '7', name: 'Salary', type: 'income', color: '#00B894', budget: 0, icon: '💰' },
  { id: '8', name: 'Freelance', type: 'income', color: '#00CEC9', budget: 0, icon: '💻' },
  { id: '9', name: 'Investments', type: 'income', color: '#55A3FF', budget: 0, icon: '📈' },
];

export const mockTransactions = [
  // This month's transactions
  { id: '1', amount: 5000, type: 'income', category: 'Salary', description: 'Monthly salary', date: '2025-01-01', categoryId: '7' },
  { id: '2', amount: 1200, type: 'income', category: 'Freelance', description: 'Website project', date: '2025-01-03', categoryId: '8' },
  { id: '3', amount: -85.50, type: 'expense', category: 'Food & Dining', description: 'Grocery shopping', date: '2025-01-02', categoryId: '1' },
  { id: '4', amount: -120, type: 'expense', category: 'Transportation', description: 'Gas and parking', date: '2025-01-04', categoryId: '2' },
  { id: '5', amount: -45, type: 'expense', category: 'Entertainment', description: 'Movie tickets', date: '2025-01-05', categoryId: '3' },
  { id: '6', amount: -200, type: 'expense', category: 'Shopping', description: 'Clothes', date: '2025-01-06', categoryId: '4' },
  { id: '7', amount: -350, type: 'expense', category: 'Bills & Utilities', description: 'Electricity bill', date: '2025-01-07', categoryId: '5' },
  { id: '8', amount: -150, type: 'expense', category: 'Healthcare', description: 'Doctor visit', date: '2025-01-08', categoryId: '6' },
  { id: '9', amount: -75, type: 'expense', category: 'Food & Dining', description: 'Restaurant dinner', date: '2025-01-09', categoryId: '1' },
  { id: '10', amount: -30, type: 'expense', category: 'Transportation', description: 'Uber ride', date: '2025-01-10', categoryId: '2' },
  { id: '11', amount: -25, type: 'expense', category: 'Entertainment', description: 'Streaming service', date: '2025-01-11', categoryId: '3' },
  { id: '12', amount: -180, type: 'expense', category: 'Shopping', description: 'Electronics', date: '2025-01-12', categoryId: '4' },
  { id: '13', amount: -250, type: 'expense', category: 'Bills & Utilities', description: 'Internet & phone', date: '2025-01-13', categoryId: '5' },
  { id: '14', amount: 500, type: 'income', category: 'Investments', description: 'Dividend payout', date: '2025-01-14', categoryId: '9' },
  { id: '15', amount: -65, type: 'expense', category: 'Food & Dining', description: 'Coffee and lunch', date: '2025-01-15', categoryId: '1' },
  
  // Previous month's transactions for comparison
  { id: '16', amount: 5000, type: 'income', category: 'Salary', description: 'Monthly salary', date: '2024-12-01', categoryId: '7' },
  { id: '17', amount: 800, type: 'income', category: 'Freelance', description: 'Logo design', date: '2024-12-05', categoryId: '8' },
  { id: '18', amount: -400, type: 'expense', category: 'Food & Dining', description: 'Monthly groceries', date: '2024-12-03', categoryId: '1' },
  { id: '19', amount: -180, type: 'expense', category: 'Transportation', description: 'Monthly gas', date: '2024-12-04', categoryId: '2' },
  { id: '20', amount: -120, type: 'expense', category: 'Entertainment', description: 'Concert tickets', date: '2024-12-10', categoryId: '3' },
];

// Helper functions for mock data
export const getCurrentMonthTransactions = () => {
  const currentMonth = new Date().getMonth();
  const currentYear = new Date().getFullYear();
  
  return mockTransactions.filter(transaction => {
    const transactionDate = new Date(transaction.date);
    return transactionDate.getMonth() === currentMonth && 
           transactionDate.getFullYear() === currentYear;
  });
};

export const getPreviousMonthTransactions = () => {
  const prevMonth = new Date().getMonth() - 1;
  const year = prevMonth < 0 ? new Date().getFullYear() - 1 : new Date().getFullYear();
  const month = prevMonth < 0 ? 11 : prevMonth;
  
  return mockTransactions.filter(transaction => {
    const transactionDate = new Date(transaction.date);
    return transactionDate.getMonth() === month && 
           transactionDate.getFullYear() === year;
  });
};

export const getCategoryById = (categoryId) => {
  return mockCategories.find(cat => cat.id === categoryId);
};

export const getTransactionsByCategory = (categoryId) => {
  return getCurrentMonthTransactions().filter(transaction => 
    transaction.categoryId === categoryId
  );
};

export const getTotalIncome = () => {
  return getCurrentMonthTransactions()
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);
};

export const getTotalExpenses = () => {
  return getCurrentMonthTransactions()
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + Math.abs(t.amount), 0);
};

export const getCategorySpending = () => {
  const expenses = getCurrentMonthTransactions().filter(t => t.type === 'expense');
  const categoryTotals = {};
  
  expenses.forEach(expense => {
    const category = getCategoryById(expense.categoryId);
    if (category) {
      categoryTotals[category.name] = (categoryTotals[category.name] || 0) + Math.abs(expense.amount);
    }
  });
  
  return categoryTotals;
};