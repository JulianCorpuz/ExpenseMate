import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { logoutUser } from '../services/authService';
import { useAuth } from '../context/AuthContext';
import { FiLogOut, FiMoon, FiSun, FiUser } from 'react-icons/fi';
import { MdDashboard } from 'react-icons/md';
import toast from 'react-hot-toast';
import { useState, useEffect } from 'react';

const Navbar = () => {
  const { currentUser, userData } = useAuth();
  const navigate = useNavigate();
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const isDark = localStorage.getItem('darkMode') === 'true';
    setDarkMode(isDark);
    if (isDark) {
      document.documentElement.classList.add('dark');
    }
  }, []);

  const toggleDarkMode = () => {
    const newMode = !darkMode;
    setDarkMode(newMode);
    localStorage.setItem('darkMode', newMode);
    if (newMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  const handleLogout = async () => {
    try {
      await logoutUser();
      toast.success('Logged out successfully');
      navigate('/login');
    } catch (error) {
      console.error('Logout error:', error);
      toast.error('Failed to log out');
    }
  };

  return (
    <nav className="bg-white dark:bg-binance-card border-b border-gray-200 dark:border-binance-border transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to={currentUser ? "/dashboard" : "/"} className="flex items-center gap-3 hover:opacity-80 transition-opacity">
            <MdDashboard className="text-binance-yellow text-2xl" />
            <h1 className="text-xl font-bold text-gray-900 dark:text-white">
              ExpenseMate
            </h1>
          </Link>

          <div className="flex items-center gap-4">
            <Link
              to="/profile"
              className="flex items-center gap-2 px-3 py-2 rounded hover:bg-gray-100 dark:hover:bg-binance-hover transition-colors cursor-pointer"
              title="View Profile"
            >
              <div className="text-right hidden sm:block">
                <p className="text-sm font-medium text-gray-900 dark:text-white">
                  {userData?.name || currentUser?.displayName || 'User'}
                </p>
                <p className="text-xs text-gray-500 dark:text-binance-gray">
                  {currentUser?.email}
                </p>
              </div>
              <div className="w-10 h-10 rounded-full bg-binance-yellow flex items-center justify-center flex-shrink-0">
                <FiUser className="text-binance-dark" size={20} />
              </div>
            </Link>

            <button
              onClick={toggleDarkMode}
              className="p-2 rounded hover:bg-gray-100 dark:hover:bg-binance-hover transition-colors"
              aria-label="Toggle dark mode"
            >
              {darkMode ? (
                <FiSun className="text-binance-yellow" size={20} />
              ) : (
                <FiMoon className="text-gray-600 dark:text-binance-gray" size={20} />
              )}
            </button>

            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 bg-binance-red hover:opacity-80 text-white rounded transition-opacity"
            >
              <FiLogOut size={18} />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
