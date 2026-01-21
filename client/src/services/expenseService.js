import axios from 'axios';
import { auth } from '../config/firebase';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

/**
 * Get auth token for API requests
 */
const getAuthToken = async () => {
  const user = auth.currentUser;
  if (user) {
    return await user.getIdToken();
  }
  return null;
};

/**
 * Create axios instance with auth header
 */
const createAuthRequest = async () => {
  const token = await getAuthToken();
  return axios.create({
    baseURL: API_URL,
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    }
  });
};

/**
 * Get all expenses with optional filters
 */
export const getExpenses = async (filters = {}) => {
  try {
    const api = await createAuthRequest();
    const params = new URLSearchParams();
    
    if (filters.startDate) params.append('startDate', filters.startDate);
    if (filters.endDate) params.append('endDate', filters.endDate);
    if (filters.category) params.append('category', filters.category);
    if (filters.type) params.append('type', filters.type);
    
    const response = await api.get(`/expenses?${params.toString()}`);
    return response.data;
  } catch (error) {
    console.error('getExpenses error:', error);
    if (error.code === 'ERR_NETWORK') {
      throw new Error('Cannot connect to server. Make sure the backend is running.');
    }
    throw error.response?.data || error;
  }
};

/**
 * Create a new expense
 */
export const createExpense = async (expenseData) => {
  try {
    const api = await createAuthRequest();
    const response = await api.post('/expenses', expenseData);
    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};

/**
 * Update an expense
 */
export const updateExpense = async (id, expenseData) => {
  try {
    const api = await createAuthRequest();
    const response = await api.put(`/expenses/${id}`, expenseData);
    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};

/**
 * Delete an expense
 */
export const deleteExpense = async (id) => {
  try {
    const api = await createAuthRequest();
    const response = await api.delete(`/expenses/${id}`);
    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};

/**
 * Get expense summary
 */
export const getExpenseSummary = async (filters = {}) => {
  try {
    const api = await createAuthRequest();
    const params = new URLSearchParams();
    
    if (filters.startDate) params.append('startDate', filters.startDate);
    if (filters.endDate) params.append('endDate', filters.endDate);
    
    const response = await api.get(`/expenses/summary?${params.toString()}`);
    return response.data;
  } catch (error) {
    console.error('getExpenseSummary error:', error);
    
    // Provide specific error messages
    if (error.code === 'ERR_NETWORK') {
      throw new Error('Cannot connect to server. Make sure the backend is running.');
    }
    
    if (error.response?.status === 401) {
      throw new Error('Please sign in again. Your session may have expired.');
    }
    
    if (error.response?.status === 403) {
      throw new Error('Permission denied. Make sure Firestore database is created and rules are deployed.');
    }
    
    if (error.response?.status === 500) {
      const errorMsg = error.response?.data?.error || '';
      if (errorMsg.includes('firestore') || errorMsg.includes('Firestore')) {
        throw new Error('Database error. Make sure Firestore database is created in Firebase Console.');
      }
    }
    
    throw error.response?.data || error;
  }
};
