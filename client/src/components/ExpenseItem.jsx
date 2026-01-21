import React from 'react';
import { format } from 'date-fns';
import { AiOutlineEdit, AiOutlineDelete } from 'react-icons/ai';
import { 
  MdFastfood, 
  MdDirectionsCar, 
  MdShoppingCart, 
  MdMovie,
  MdHome,
  MdLocalHospital,
  MdSchool,
  MdWork,
  MdTrendingUp,
  MdMoreHoriz
} from 'react-icons/md';

const categoryIcons = {
  'Food & Dining': MdFastfood,
  'Transportation': MdDirectionsCar,
  'Shopping': MdShoppingCart,
  'Entertainment': MdMovie,
  'Bills & Utilities': MdHome,
  'Healthcare': MdLocalHospital,
  'Education': MdSchool,
  'Salary': MdWork,
  'Freelance': MdWork,
  'Investment': MdTrendingUp,
  'Other': MdMoreHoriz
};

const ExpenseItem = ({ expense, onEdit, onDelete }) => {
  const IconComponent = categoryIcons[expense.category] || MdMoreHoriz;
  const isIncome = expense.type === 'income';

  return (
    <div className="flex items-center justify-between p-3 sm:p-4 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg hover:shadow-md transition-shadow">
      <div className="flex items-center gap-2 sm:gap-4 flex-1 min-w-0">
        <div className={`p-2 sm:p-3 rounded-full flex-shrink-0 ${
          isIncome 
            ? 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400' 
            : 'bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400'
        }`}>
          <IconComponent className="text-lg sm:text-xl md:text-2xl" />
        </div>

        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-sm sm:text-base text-gray-900 dark:text-white truncate">
            {expense.category}
          </h3>
          <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 truncate">
            {expense.note || 'No note'}
          </p>
          <p className="text-xs text-gray-400 dark:text-gray-500 mt-0.5 sm:mt-1">
            {format(new Date(expense.date), 'MMM dd, yyyy')}
          </p>
        </div>

        <div className="text-right flex-shrink-0">
          <p className={`text-base sm:text-lg font-bold ${
            isIncome 
              ? 'text-green-600 dark:text-green-400' 
              : 'text-red-600 dark:text-red-400'
          }`}>
            {isIncome ? '+' : '-'}${parseFloat(expense.amount).toFixed(2)}
          </p>
          <p className="text-xs text-gray-500 dark:text-gray-400 capitalize hidden xs:block">
            {expense.type}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-1 sm:gap-2 ml-2 sm:ml-4">
        <button
          onClick={() => onEdit(expense)}
          className="p-1.5 sm:p-2 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/30 rounded-lg transition-colors"
          aria-label="Edit expense"
        >
          <AiOutlineEdit className="text-base sm:text-lg md:text-xl" />
        </button>
        <button
          onClick={() => onDelete(expense.id)}
          className="p-1.5 sm:p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/30 rounded-lg transition-colors"
          aria-label="Delete expense"
        >
          <AiOutlineDelete className="text-base sm:text-lg md:text-xl" />
        </button>
      </div>
    </div>
  );
};

export default ExpenseItem;
