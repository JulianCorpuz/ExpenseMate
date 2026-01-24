import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import ExpenseModal from '../components/ExpenseModal';
import ExpenseItem from '../components/ExpenseItem';
import ExpenseCharts from '../components/ExpenseCharts';
import { useAuth } from '../context/AuthContext';
import { 
  getExpenses, 
  createExpense, 
  updateExpense, 
  deleteExpense,
  getExpenseSummary 
} from '../services/expenseService';
import toast from 'react-hot-toast';
import { AiOutlinePlus, AiOutlineFilter } from 'react-icons/ai';
import { format, startOfMonth, endOfMonth, startOfWeek, endOfWeek, startOfDay, endOfDay, startOfYear, endOfYear } from 'date-fns';

const Dashboard = () => {
  const { userData, currentUser } = useAuth();
  const [expenses, setExpenses] = useState([]);
  const [summary, setSummary] = useState({
    totalIncome: 0,
    totalExpenses: 0,
    balance: 0
  });
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingExpense, setEditingExpense] = useState(null);
  const [modalLoading, setModalLoading] = useState(false);
  const [timePeriod, setTimePeriod] = useState('month'); // daily, weekly, monthly, yearly
  const [filters, setFilters] = useState({
    startDate: format(startOfMonth(new Date()), 'yyyy-MM-dd'),
    endDate: format(endOfMonth(new Date()), 'yyyy-MM-dd'),
    category: '',
    type: ''
  });
  const [showFilters, setShowFilters] = useState(false);

  // Update date range when time period changes
  useEffect(() => {
    const now = new Date();
    let startDate, endDate;

    switch (timePeriod) {
      case 'daily':
        startDate = startOfDay(now);
        endDate = endOfDay(now);
        break;
      case 'weekly':
        startDate = startOfWeek(now);
        endDate = endOfWeek(now);
        break;
      case 'monthly':
        startDate = startOfMonth(now);
        endDate = endOfMonth(now);
        break;
      case 'yearly':
        startDate = startOfYear(now);
        endDate = endOfYear(now);
        break;
      default:
        startDate = startOfMonth(now);
        endDate = endOfMonth(now);
    }

    setFilters(prev => ({
      ...prev,
      startDate: format(startDate, 'yyyy-MM-dd'),
      endDate: format(endDate, 'yyyy-MM-dd')
    }));
  }, [timePeriod]);

  useEffect(() => {
    fetchData();
  }, [filters]);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [expensesData, summaryData] = await Promise.all([
        getExpenses(filters),
        getExpenseSummary({ 
          startDate: filters.startDate, 
          endDate: filters.endDate 
        })
      ]);
      
      setExpenses(expensesData.data || []);
      setSummary(summaryData.data || { totalIncome: 0, totalExpenses: 0, balance: 0 });
    } catch (error) {
      console.error('Error fetching data:', error);
      
      // More helpful error messages
      if (error.message?.includes('Network Error') || error.code === 'ERR_NETWORK') {
        toast.error('Cannot connect to server. Make sure backend is running on port 5000');
      } else if (error.message?.includes('Firebase') || error.message?.includes('firestore')) {
        toast.error('Database not configured. Please set up Firestore in Firebase Console');
      } else if (error.message?.includes('auth')) {
        toast.error('Authentication error. Please try logging in again');
      } else {
        toast.error(error.message || 'Failed to load data. Check console for details');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleAddExpense = async (formData) => {
    try {
      setModalLoading(true);
      await createExpense(formData);
      toast.success('Transaction added successfully!');
      setModalOpen(false);
      fetchData();
    } catch (error) {
      console.error('Error creating expense:', error);
      toast.error(error.message || 'Failed to add transaction');
    } finally {
      setModalLoading(false);
    }
  };

  const handleUpdateExpense = async (formData) => {
    try {
      setModalLoading(true);
      await updateExpense(editingExpense.id, formData);
      toast.success('Transaction updated successfully!');
      setModalOpen(false);
      setEditingExpense(null);
      fetchData();
    } catch (error) {
      console.error('Error updating expense:', error);
      toast.error(error.message || 'Failed to update transaction');
    } finally {
      setModalLoading(false);
    }
  };

  const handleDeleteExpense = async (id) => {
    if (!window.confirm('Are you sure you want to delete this transaction?')) {
      return;
    }

    try {
      await deleteExpense(id);
      toast.success('Transaction deleted successfully!');
      fetchData();
    } catch (error) {
      console.error('Error deleting expense:', error);
      toast.error(error.message || 'Failed to delete transaction');
    }
  };

  const handleEdit = (expense) => {
    setEditingExpense(expense);
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setEditingExpense(null);
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  const resetFilters = () => {
    setFilters({
      startDate: format(startOfMonth(new Date()), 'yyyy-MM-dd'),
      endDate: format(endOfMonth(new Date()), 'yyyy-MM-dd'),
      category: '',
      type: ''
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-binance-bg transition-colors duration-200">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
              Welcome back, {userData?.name || currentUser?.displayName || 'User'}!
            </h2>
            <p className="text-gray-500 dark:text-binance-gray">
              Here's your financial overview
            </p>
          </div>
          <button
            onClick={() => setModalOpen(true)}
            className="btn-primary flex items-center gap-2"
          >
            <AiOutlinePlus size={20} />
            Add Transaction
          </button>
        </div>

        {/* Time Period Selector */}
        <div className="flex gap-2 mb-6 overflow-x-auto">
          {['daily', 'weekly', 'monthly', 'yearly'].map((period) => (
            <button
              key={period}
              onClick={() => setTimePeriod(period)}
              className={`px-4 py-2 rounded font-medium transition-colors whitespace-nowrap ${
                timePeriod === period
                  ? 'bg-binance-yellow text-black'
                  : 'bg-white dark:bg-binance-card text-gray-600 dark:text-binance-gray hover:bg-gray-100 dark:hover:bg-binance-hover border border-gray-300 dark:border-binance-border'
              }`}
            >
              {period.charAt(0).toUpperCase() + period.slice(1)}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 mb-6 sm:mb-8">
          <div className="card border-l-4 border-binance-green">
            <h3 className="text-xs uppercase font-medium text-gray-500 dark:text-binance-gray mb-2">
              Total Income
            </h3>
            <p className="text-2xl sm:text-3xl font-bold text-binance-green">
              ${summary.totalIncome.toFixed(2)}
            </p>
          </div>

          <div className="card border-l-4 border-binance-red">
            <h3 className="text-xs uppercase font-medium text-gray-500 dark:text-binance-gray mb-2">
              Total Expenses
            </h3>
            <p className="text-2xl sm:text-3xl font-bold text-binance-red">
              ${summary.totalExpenses.toFixed(2)}
            </p>
          </div>

          <div className={`card border-l-4 ${summary.balance >= 0 ? 'border-binance-yellow' : 'border-binance-red'}`}>
            <h3 className="text-xs uppercase font-medium text-gray-500 dark:text-binance-gray mb-2">
              Balance
            </h3>
            <p className={`text-2xl sm:text-3xl font-bold ${
              summary.balance >= 0 
                ? 'text-binance-yellow' 
                : 'text-binance-red'
            }`}>
              ${summary.balance.toFixed(2)}
            </p>
          </div>
        </div>

        {/* Visual Insights Charts */}
        {expenses.length > 0 && (
          <div className="mb-6">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Visual Insights</h2>
            <ExpenseCharts expenses={expenses} />
          </div>
        )}

        <div className="card mb-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4 mb-4">
            <h2 className="text-lg sm:text-xl font-semibold text-gray-900 dark:text-white">
              Recent Transactions
            </h2>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="btn-secondary flex items-center gap-2 text-sm sm:text-base w-full sm:w-auto justify-center"
            >
              <AiOutlineFilter size={18} />
              Filters
            </button>
          </div>

          {showFilters && (
            <div className="mb-6 p-4 bg-gray-100 dark:bg-binance-hover rounded">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                <div>
                  <label className="block text-xs uppercase font-medium text-gray-600 dark:text-binance-gray mb-2">
                    Start Date
                  </label>
                  <input
                    type="date"
                    name="startDate"
                    value={filters.startDate}
                    onChange={handleFilterChange}
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase font-medium text-gray-600 dark:text-binance-gray mb-2">
                    End Date
                  </label>
                  <input
                    type="date"
                    name="endDate"
                    value={filters.endDate}
                    onChange={handleFilterChange}
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase font-medium text-gray-600 dark:text-binance-gray mb-2">
                    Category
                  </label>
                  <select
                    name="category"
                    value={filters.category}
                    onChange={handleFilterChange}
                    className="input-field"
                  >
                    <option value="">All Categories</option>
                    <option value="Food & Dining">Food & Dining</option>
                    <option value="Transportation">Transportation</option>
                    <option value="Shopping">Shopping</option>
                    <option value="Entertainment">Entertainment</option>
                    <option value="Bills & Utilities">Bills & Utilities</option>
                    <option value="Healthcare">Healthcare</option>
                    <option value="Education">Education</option>
                    <option value="Salary">Salary</option>
                    <option value="Freelance">Freelance</option>
                    <option value="Investment">Investment</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs uppercase font-medium text-gray-600 dark:text-binance-gray mb-2">
                    Type
                  </label>
                  <select
                    name="type"
                    value={filters.type}
                    onChange={handleFilterChange}
                    className="input-field"
                  >
                    <option value="">All Types</option>
                    <option value="income">Income</option>
                    <option value="expense">Expense</option>
                  </select>
                </div>
              </div>
              <button
                onClick={resetFilters}
                className="mt-4 text-sm text-binance-yellow hover:text-binance-yellow-dark"
              >
                Reset Filters
              </button>
            </div>
          )}

          {loading ? (
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-binance-yellow mx-auto"></div>
            </div>
          ) : expenses.length > 0 ? (
            <div className="space-y-3">
              {expenses.map((expense) => (
                <ExpenseItem
                  key={expense.id}
                  expense={expense}
                  onEdit={handleEdit}
                  onDelete={handleDeleteExpense}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-500 dark:text-binance-gray mb-4">
                No transactions found. Start by adding your first transaction!
              </p>
              <button
                onClick={() => setModalOpen(true)}
                className="btn-primary"
              >
                Add Transaction
              </button>
            </div>
          )}
        </div>
      </div>

      <ExpenseModal
        isOpen={modalOpen}
        onClose={handleCloseModal}
        onSubmit={editingExpense ? handleUpdateExpense : handleAddExpense}
        expense={editingExpense}
        loading={modalLoading}
      />
    </div>
  );
};

export default Dashboard;
