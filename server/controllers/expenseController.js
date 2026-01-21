import { db } from '../config/firebase.js';

/**
 * Get all expenses for the authenticated user
 */
export const getExpenses = async (req, res) => {
  try {
    const userId = req.user.uid;
    const { startDate, endDate, category, type } = req.query;

    console.log('📋 Fetching expenses for user:', userId);
    console.log('Filters:', { startDate, endDate, category, type });

    // Simplified query - just get all expenses for this user
    // No date filters to avoid index requirements
    let query = db.collection('expenses').where('userId', '==', userId);

    console.log('⏳ Executing Firestore query...');
    const snapshot = await query.get();
    console.log('📦 Firestore returned', snapshot.size, 'documents');
    
    let expenses = [];

    snapshot.forEach((doc) => {
      expenses.push({
        id: doc.id,
        ...doc.data()
      });
    });

    console.log('📝 Raw expenses:', JSON.stringify(expenses, null, 2));

    // Apply filters in memory after fetching
    if (startDate) {
      expenses = expenses.filter(e => e.date >= startDate);
      console.log('After startDate filter:', expenses.length);
    }
    if (endDate) {
      expenses = expenses.filter(e => e.date <= endDate);
      console.log('After endDate filter:', expenses.length);
    }
    if (category) {
      expenses = expenses.filter(e => e.category === category);
      console.log('After category filter:', expenses.length);
    }
    if (type) {
      expenses = expenses.filter(e => e.type === type);
      console.log('After type filter:', expenses.length);
    }

    // Sort by date descending in memory
    expenses.sort((a, b) => {
      if (!a.date || !b.date) return 0;
      return b.date.localeCompare(a.date);
    });

    console.log('✅ Returning', expenses.length, 'expenses after filtering and sorting');

    res.status(200).json({
      success: true,
      data: expenses
    });
  } catch (error) {
    console.error('❌ Get expenses error:', error);
    console.error('Error code:', error.code);
    console.error('Error message:', error.message);
    console.error('Full error:', JSON.stringify(error, null, 2));
    res.status(500).json({
      success: false,
      message: 'Failed to fetch expenses',
      error: error.message,
      errorCode: error.code
    });
  }
};

/**
 * Create a new expense
 */
export const createExpense = async (req, res) => {
  try {
    const userId = req.user.uid;
    const { amount, category, type, note, date } = req.body;

    // Validation
    if (!amount || !category || !type || !date) {
      return res.status(400).json({
        success: false,
        message: 'Missing required fields: amount, category, type, date'
      });
    }

    if (type !== 'income' && type !== 'expense') {
      return res.status(400).json({
        success: false,
        message: 'Type must be either "income" or "expense"'
      });
    }

    const expenseData = {
      userId,
      amount: parseFloat(amount),
      category,
      type,
      note: note || '',
      date,
      createdAt: new Date().toISOString()
    };

    const docRef = await db.collection('expenses').add(expenseData);

    res.status(201).json({
      success: true,
      message: 'Expense created successfully',
      data: {
        id: docRef.id,
        ...expenseData
      }
    });
  } catch (error) {
    console.error('Create expense error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to create expense',
      error: error.message
    });
  }
};

/**
 * Update an expense
 */
export const updateExpense = async (req, res) => {
  try {
    const userId = req.user.uid;
    const { id } = req.params;
    const { amount, category, type, note, date } = req.body;

    // Check if expense exists and belongs to user
    const expenseRef = db.collection('expenses').doc(id);
    const doc = await expenseRef.get();

    if (!doc.exists) {
      return res.status(404).json({
        success: false,
        message: 'Expense not found'
      });
    }

    if (doc.data().userId !== userId) {
      return res.status(403).json({
        success: false,
        message: 'Forbidden - Not authorized to update this expense'
      });
    }

    // Build update data
    const updateData = {};
    if (amount !== undefined) updateData.amount = parseFloat(amount);
    if (category) updateData.category = category;
    if (type) updateData.type = type;
    if (note !== undefined) updateData.note = note;
    if (date) updateData.date = date;

    await expenseRef.update(updateData);

    const updatedDoc = await expenseRef.get();

    res.status(200).json({
      success: true,
      message: 'Expense updated successfully',
      data: {
        id: updatedDoc.id,
        ...updatedDoc.data()
      }
    });
  } catch (error) {
    console.error('Update expense error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update expense',
      error: error.message
    });
  }
};

/**
 * Delete an expense
 */
export const deleteExpense = async (req, res) => {
  try {
    const userId = req.user.uid;
    const { id } = req.params;

    // Check if expense exists and belongs to user
    const expenseRef = db.collection('expenses').doc(id);
    const doc = await expenseRef.get();

    if (!doc.exists) {
      return res.status(404).json({
        success: false,
        message: 'Expense not found'
      });
    }

    if (doc.data().userId !== userId) {
      return res.status(403).json({
        success: false,
        message: 'Forbidden - Not authorized to delete this expense'
      });
    }

    await expenseRef.delete();

    res.status(200).json({
      success: true,
      message: 'Expense deleted successfully'
    });
  } catch (error) {
    console.error('Delete expense error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to delete expense',
      error: error.message
    });
  }
};

/**
 * Get expense summary/statistics
 */
export const getExpenseSummary = async (req, res) => {
  try {
    const userId = req.user.uid;
    const { startDate, endDate } = req.query;

    let query = db.collection('expenses').where('userId', '==', userId);

    if (startDate) {
      query = query.where('date', '>=', startDate);
    }
    if (endDate) {
      query = query.where('date', '<=', endDate);
    }

    const snapshot = await query.get();
    
    let totalIncome = 0;
    let totalExpenses = 0;
    const categoryBreakdown = {};

    snapshot.forEach((doc) => {
      const data = doc.data();
      const amount = parseFloat(data.amount);

      if (data.type === 'income') {
        totalIncome += amount;
      } else {
        totalExpenses += amount;
      }

      // Category breakdown
      if (!categoryBreakdown[data.category]) {
        categoryBreakdown[data.category] = 0;
      }
      categoryBreakdown[data.category] += amount;
    });

    const balance = totalIncome - totalExpenses;

    res.status(200).json({
      success: true,
      data: {
        totalIncome,
        totalExpenses,
        balance,
        categoryBreakdown,
        transactionCount: snapshot.size
      }
    });
  } catch (error) {
    console.error('Get summary error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch summary',
      error: error.message
    });
  }
};
