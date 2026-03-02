// utils/dummyData.js
export const accounts = [
  { id: 1, name: 'Main Operating Account', bank: 'Chase', balance: 1250000.75, currency: 'USD' },
  { id: 2, name: 'Payroll Account', bank: 'Bank of America', balance: 350000.00, currency: 'USD' },
  { id: 3, name: 'Investment Account', bank: 'Goldman Sachs', balance: 2750000.50, currency: 'USD' },
];

export const transactions = [
  { id: 1, date: '2023-05-15', description: 'Client Payment - Acme Corp', account: 'Main Operating', amount: 125000, type: 'credit', category: 'Revenue' },
  { id: 2, date: '2023-05-16', description: 'Office Rent', account: 'Main Operating', amount: -15000, type: 'debit', category: 'Operations' },
  { id: 3, date: '2023-05-17', description: 'Employee Salaries', account: 'Payroll', amount: -320000, type: 'debit', category: 'Payroll' },
  { id: 4, date: '2023-05-18', description: 'Software Subscription', account: 'Main Operating', amount: -2500, type: 'debit', category: 'Technology' },
  { id: 5, date: '2023-05-19', description: 'Investment Dividend', account: 'Investment', amount: 12500, type: 'credit', category: 'Investment Income' },
];

export const cashFlowData = {
  labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
  datasets: [
    {
      label: 'Cash In',
      data: [500000, 600000, 700000, 800000, 900000, 1000000],
      backgroundColor: '#4CAF50',
    },
    {
      label: 'Cash Out',
      data: [450000, 550000, 650000, 750000, 850000, 950000],
      backgroundColor: '#F44336',
    },
  ],
};

export const metrics = {
  totalCash: 4350000.25,
  cashInMonth: 137500,
  cashOutMonth: 347500,
  liquidityRatio: 3.2,
};
