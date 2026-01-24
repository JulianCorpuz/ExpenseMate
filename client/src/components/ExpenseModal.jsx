import React, { useState, useEffect } from 'react';
import { AiOutlineClose } from 'react-icons/ai';
import { format } from 'date-fns';

const EXPENSE_CATEGORIES = [
  'Food & Dining',
  'Transportation',
  'Shopping',
  'Entertainment',
  'Bills & Utilities',
  'Healthcare',
  'Education',
  'Other'
];

const INCOME_CATEGORIES = [
  'Salary',
  'Freelance',
  'Investment',
  'Business',
  'Bonus',
  'Gift',
  'Other'
];

const ExpenseModal = ({ isOpen, onClose, onSubmit, expense = null, loading = false }) => {
  const [formData, setFormData] = useState({
    amount: '',
    category: '',
    type: 'expense',
    note: '',
    date: format(new Date(), 'yyyy-MM-dd')
  });

  useEffect(() => {
    if (expense) {
      setFormData({
        amount: expense.amount.toString(),
        category: expense.category,
        type: expense.type,
        note: expense.note || '',
        date: expense.date
      });
    } else {
      setFormData({
        amount: '',
        category: '',
        type: 'expense',
        note: '',
        date: format(new Date(), 'yyyy-MM-dd')
      });
    }
  }, [expense, isOpen]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleTypeChange = (newType) => {
    setFormData(prev => ({
      ...prev,
      type: newType,
      category: '' // Reset category when type changes
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const categories = formData.type === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center p-4 z-50">
      <div className="bg-white dark:bg-binance-card border border-gray-300 dark:border-binance-border rounded max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-binance-border">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            {expense ? 'Edit Transaction' : 'Add New Transaction'}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-500 dark:text-binance-gray hover:text-gray-900 dark:hover:text-white"
          >
            <AiOutlineClose size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-xs uppercase font-medium text-gray-600 dark:text-binance-gray mb-2">
              Type
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => handleTypeChange('expense')}
                className={`py-2 px-4 rounded font-medium transition-colors ${
                  formData.type === 'expense'
                    ? 'bg-binance-red text-white'
                    : 'bg-gray-200 dark:bg-binance-hover text-gray-600 dark:text-binance-gray'
                }`}
              >
                Expense
              </button>
              <button
                type="button"
                onClick={() => handleTypeChange('income')}
                className={`py-2 px-4 rounded font-medium transition-colors ${
                  formData.type === 'income'
                    ? 'bg-binance-green text-white'
                    : 'bg-gray-200 dark:bg-binance-hover text-gray-600 dark:text-binance-gray'
                }`}
              >
                Income
              </button>
            </div>
          </div>

          <div>
            <label htmlFor="amount" className="block text-xs uppercase font-medium text-gray-600 dark:text-binance-gray mb-2">
              Amount *
            </label>
            <input
              type="number"
              id="amount"
              name="amount"
              value={formData.amount}
              onChange={handleChange}
              required
              min="0"
              step="0.01"
              className="input-field"
              placeholder="0.00"
            />
          </div>

          <div>
            <label htmlFor="category" className="block text-xs uppercase font-medium text-gray-600 dark:text-binance-gray mb-2">
              Category *
            </label>
            <select
              id="category"
              name="category"
              value={formData.category}
              onChange={handleChange}
              required
              className="input-field"
            >
              <option value="">Select a category</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="date" className="block text-xs uppercase font-medium text-gray-600 dark:text-binance-gray mb-2">
              Date *
            </label>
            <input
              type="date"
              id="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              required
              max={format(new Date(), 'yyyy-MM-dd')}
              className="input-field"
            />
          </div>

          <div>
            <label htmlFor="note" className="block text-xs uppercase font-medium text-gray-600 dark:text-binance-gray mb-2">
              Note
            </label>
            <textarea
              id="note"
              name="note"
              value={formData.note}
              onChange={handleChange}
              rows="3"
              className="input-field"
              placeholder="Add a note (optional)"
            />
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 btn-secondary"
              disabled={loading}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 btn-primary"
              disabled={loading}
            >
              {loading ? 'Saving...' : expense ? 'Update' : 'Add'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ExpenseModal;
