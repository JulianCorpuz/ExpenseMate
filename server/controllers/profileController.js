import { db, auth } from '../config/firebase.js';

/**
 * Get user profile data
 */
export const getUserProfile = async (req, res) => {
  try {
    const userId = req.user.uid;
    console.log('📋 Fetching profile for user:', userId);

    const userDoc = await db.collection('users').doc(userId).get();

    if (!userDoc.exists) {
      return res.status(404).json({
        success: false,
        message: 'User profile not found'
      });
    }

    const userData = userDoc.data();
    console.log('✅ Profile fetched successfully');

    res.status(200).json({
      success: true,
      data: userData
    });
  } catch (error) {
    console.error('❌ Error fetching profile:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch profile',
      error: error.message
    });
  }
};

/**
 * Update user profile
 */
export const updateUserProfile = async (req, res) => {
  try {
    const userId = req.user.uid;
    const { name, phone, address, dateOfBirth } = req.body;
    
    console.log('📝 Updating profile for user:', userId);

    // Validate required fields
    if (!name || name.trim() === '') {
      return res.status(400).json({
        success: false,
        message: 'Name is required'
      });
    }

    // Prepare update data
    const updateData = {
      name: name.trim(),
      updatedAt: new Date().toISOString()
    };

    // Add optional fields if provided
    if (phone !== undefined) {
      updateData.phone = phone.trim();
    }
    if (address !== undefined) {
      updateData.address = address.trim();
    }
    if (dateOfBirth !== undefined) {
      updateData.dateOfBirth = dateOfBirth;
    }

    // Update user document in Firestore
    await db.collection('users').doc(userId).update(updateData);

    // Update Firebase Auth display name if name changed
    try {
      await auth.updateUser(userId, {
        displayName: name.trim()
      });
      console.log('✅ Firebase Auth display name updated');
    } catch (authError) {
      console.warn('⚠️ Could not update Auth display name:', authError.message);
      // Continue even if auth update fails
    }

    // Fetch updated user data
    const updatedUserDoc = await db.collection('users').doc(userId).get();
    const updatedUserData = updatedUserDoc.data();

    console.log('✅ Profile updated successfully');

    res.status(200).json({
      success: true,
      message: 'Profile updated successfully',
      data: updatedUserData
    });
  } catch (error) {
    console.error('❌ Error updating profile:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update profile',
      error: error.message
    });
  }
};
