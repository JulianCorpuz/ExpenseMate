import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';

const COLORS = {
  income: '#0ECB81',
  expense: '#F6465D',
  categories: ['#F0B90B', '#0ECB81', '#F6465D', '#848E9C', '#B7BDC6', '#2B3139', '#FFA500', '#FF69B4']
};

const ExpenseCharts = ({ expenses }) => {
  // Category breakdown for expenses only
  const expensesByCategory = expenses
    .filter(exp => exp.type === 'expense')
    .reduce((acc, exp) => {
      acc[exp.category] = (acc[exp.category] || 0) + parseFloat(exp.amount);
      return acc;
    }, {});

  const categoryData = Object.entries(expensesByCategory).map(([name, value]) => ({
    name,
    value: parseFloat(value.toFixed(2))
  })).sort((a, b) => b.value - a.value);

  // Income vs Expense comparison
  const typeComparison = [
    {
      name: 'Income',
      amount: expenses
        .filter(exp => exp.type === 'income')
        .reduce((sum, exp) => sum + parseFloat(exp.amount), 0)
    },
    {
      name: 'Expenses',
      amount: expenses
        .filter(exp => exp.type === 'expense')
        .reduce((sum, exp) => sum + parseFloat(exp.amount), 0)
    }
  ];

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white dark:bg-binance-card border border-gray-200 dark:border-binance-border p-3 rounded shadow-lg">
          <p className="text-gray-900 dark:text-white font-semibold">{payload[0].name}</p>
          <p className="text-binance-yellow">${payload[0].value.toFixed(2)}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Income vs Expense Chart */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Income vs Expenses</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={typeComparison}>
            <CartesianGrid strokeDasharray="3 3" stroke="#2B3139" />
            <XAxis dataKey="name" stroke="#848E9C" />
            <YAxis stroke="#848E9C" />
            <Tooltip content={<CustomTooltip />} />
            <Bar dataKey="amount" fill="#F0B90B" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Expense Categories Pie Chart */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Expenses by Category</h3>
        {categoryData.length > 0 ? (
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={categoryData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {categoryData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS.categories[index % COLORS.categories.length]} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
        ) : (
          <div className="h-[300px] flex items-center justify-center text-gray-500 dark:text-binance-gray">
            No expense data to display
          </div>
        )}
      </div>
    </div>
  );
};

export default ExpenseCharts;
