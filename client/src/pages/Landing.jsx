import React from 'react';
import { Link } from 'react-router-dom';
import { MdDashboard, MdTrendingUp, MdSecurity, MdDevices } from 'react-icons/md';

const Landing = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-primary-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <nav className="flex items-center justify-between mb-16">
          <div className="flex items-center gap-3">
            <MdDashboard className="text-primary-600 text-3xl" />
            <span className="text-2xl font-bold text-gray-900 dark:text-white">
              ExpenseMate
            </span>
          </div>
          <div className="flex items-center gap-4">
            <Link
              to="/login"
              className="px-6 py-2 text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 font-medium transition-colors"
            >
              Sign In
            </Link>
            <Link
              to="/register"
              className="btn-primary"
            >
              Get Started
            </Link>
          </div>
        </nav>

        <div className="text-center mb-12 sm:mb-16 md:mb-20">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-4 sm:mb-6 px-4">
            Take Control of Your
            <span className="text-primary-600 dark:text-primary-400"> Finances</span>
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-gray-600 dark:text-gray-300 mb-6 sm:mb-8 max-w-2xl mx-auto px-4">
            Track expenses, manage budgets, and achieve your financial goals with ExpenseMate - 
            your personal finance companion.
          </p>
          <div className="flex flex-col xs:flex-row items-center justify-center gap-3 sm:gap-4 px-4">
            <Link to="/register" className="btn-primary text-base sm:text-lg px-6 sm:px-8 py-2.5 sm:py-3 w-full xs:w-auto">
              Start Free Today
            </Link>
            <Link to="/login" className="btn-secondary text-base sm:text-lg px-6 sm:px-8 py-2.5 sm:py-3 w-full xs:w-auto">
              Sign In
            </Link>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mb-12 sm:mb-16 md:mb-20 px-4">
          <div className="card text-center">
            <div className="bg-primary-100 dark:bg-primary-900/30 w-14 h-14 sm:w-16 sm:h-16 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
              <MdDashboard className="text-primary-600 dark:text-primary-400 text-2xl sm:text-3xl" />
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white mb-2">
              Easy Tracking
            </h3>
            <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400">
              Quickly add and categorize your income and expenses in seconds
            </p>
          </div>

          <div className="card text-center">
            <div className="bg-green-100 dark:bg-green-900/30 w-14 h-14 sm:w-16 sm:h-16 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
              <MdTrendingUp className="text-green-600 dark:text-green-400 text-2xl sm:text-3xl" />
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white mb-2">
              Visual Insights
            </h3>
            <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400">
              Get instant overview of your financial health with real-time summaries
            </p>
          </div>

          <div className="card text-center">
            <div className="bg-purple-100 dark:bg-purple-900/30 w-14 h-14 sm:w-16 sm:h-16 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
              <MdSecurity className="text-purple-600 dark:text-purple-400 text-2xl sm:text-3xl" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
              Secure & Private
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              Your data is encrypted and secured with Firebase authentication
            </p>
          </div>

          <div className="card text-center">
            <div className="bg-orange-100 dark:bg-orange-900/30 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <MdDevices className="text-orange-600 dark:text-orange-400 text-3xl" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
              Anywhere Access
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              Access your finances from any device, anytime, anywhere
            </p>
          </div>
        </div>

        {/* CTA Section */}
        <div className="card text-center bg-gradient-to-r from-primary-600 to-primary-700 border-none">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to Start Your Financial Journey?
          </h2>
          <p className="text-primary-100 mb-6 max-w-2xl mx-auto">
            Join thousands of users who are already taking control of their finances with ExpenseMate
          </p>
          <Link
            to="/register"
            className="inline-block bg-white text-primary-600 hover:bg-gray-100 font-bold py-3 px-8 rounded-lg transition-colors"
          >
            Create Free Account
          </Link>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-gray-200 dark:border-gray-700 mt-20 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-gray-600 dark:text-gray-400">
          <p>© 2026 ExpenseMate. Built with React, Firebase, and Tailwind CSS.</p>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
