import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { getUserProfile, updateUserProfile } from '../services/profileService';
import Navbar from '../components/Navbar';
import toast from 'react-hot-toast';
import { FiUser, FiMail, FiPhone, FiMapPin, FiCalendar, FiSave } from 'react-icons/fi';

const Profile = () => {
  const { currentUser, userData } = useAuth();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [profileData, setProfileData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    dateOfBirth: ''
  });

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      setLoading(true);
      const data = await getUserProfile();
      setProfileData({
        name: data.name || '',
        email: data.email || currentUser?.email || '',
        phone: data.phone || '',
        address: data.address || '',
        dateOfBirth: data.dateOfBirth || ''
      });
    } catch (error) {
      console.error('Error fetching profile:', error);
      // Fallback to auth data
      setProfileData({
        name: userData?.name || currentUser?.displayName || '',
        email: currentUser?.email || '',
        phone: '',
        address: '',
        dateOfBirth: ''
      });
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProfileData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!profileData.name.trim()) {
      toast.error('Name is required');
      return;
    }

    setSaving(true);
    try {
      await updateUserProfile({
        name: profileData.name,
        phone: profileData.phone,
        address: profileData.address,
        dateOfBirth: profileData.dateOfBirth
      });
      toast.success('Profile updated successfully!');
      
      // Reload to update navbar
      setTimeout(() => {
        window.location.reload();
      }, 1000);
    } catch (error) {
      console.error('Error updating profile:', error);
      toast.error(error.message || 'Failed to update profile');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-binance-dark transition-colors duration-200">
        <Navbar />
        <div className="flex justify-center items-center h-[calc(100vh-64px)]">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-binance-yellow"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-binance-dark transition-colors duration-200">
      <Navbar />
      
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Profile Settings</h1>
          <p className="text-gray-500 dark:text-binance-gray">Manage your account information</p>
        </div>

        <div className="bg-white dark:bg-binance-card rounded-lg border border-gray-200 dark:border-binance-border p-6 md:p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Name */}
            <div>
              <label htmlFor="name" className="flex items-center gap-2 text-sm font-medium text-gray-900 dark:text-white mb-2">
                <FiUser className="text-binance-yellow" />
                Full Name *
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={profileData.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-white dark:bg-[#1a1a1a] border border-gray-300 dark:border-binance-border rounded-lg text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:border-binance-yellow transition-colors"
                placeholder="Enter your full name"
              />
            </div>

            {/* Email (Read-only) */}
            <div>
              <label htmlFor="email" className="flex items-center gap-2 text-sm font-medium text-gray-900 dark:text-white mb-2">
                <FiMail className="text-binance-yellow" />
                Email Address
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={profileData.email}
                disabled
                className="w-full px-4 py-3 bg-gray-100 dark:bg-binance-hover border border-gray-300 dark:border-binance-border rounded-lg text-gray-500 dark:text-binance-gray cursor-not-allowed"
                placeholder="your.email@example.com"
              />
              <p className="text-xs text-gray-500 dark:text-binance-gray mt-1">
                Email cannot be changed
              </p>
            </div>

            {/* Phone */}
            <div>
              <label htmlFor="phone" className="flex items-center gap-2 text-sm font-medium text-gray-900 dark:text-white mb-2">
                <FiPhone className="text-binance-yellow" />
                Phone Number
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={profileData.phone}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-white dark:bg-[#1a1a1a] border border-gray-300 dark:border-binance-border rounded-lg text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:border-binance-yellow transition-colors"
                placeholder="+1 (555) 123-4567"
              />
            </div>

            {/* Address */}
            <div>
              <label htmlFor="address" className="flex items-center gap-2 text-sm font-medium text-gray-900 dark:text-white mb-2">
                <FiMapPin className="text-binance-yellow" />
                Address
              </label>
              <textarea
                id="address"
                name="address"
                value={profileData.address}
                onChange={handleChange}
                rows={3}
                className="w-full px-4 py-3 bg-white dark:bg-[#1a1a1a] border border-gray-300 dark:border-binance-border rounded-lg text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:border-binance-yellow transition-colors resize-none"
                placeholder="Enter your address"
              />
            </div>

            {/* Date of Birth */}
            <div>
              <label htmlFor="dateOfBirth" className="flex items-center gap-2 text-sm font-medium text-gray-900 dark:text-white mb-2">
                <FiCalendar className="text-binance-yellow" />
                Date of Birth
              </label>
              <input
                type="date"
                id="dateOfBirth"
                name="dateOfBirth"
                value={profileData.dateOfBirth}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-white dark:bg-[#1a1a1a] border border-gray-300 dark:border-binance-border rounded-lg text-gray-900 dark:text-white focus:outline-none focus:border-binance-yellow transition-colors dark:[color-scheme:dark]"
              />
            </div>

            {/* Submit Button */}
            <div className="flex gap-4 pt-4">
              <button
                type="submit"
                disabled={saving}
                className="flex items-center justify-center gap-2 px-6 py-3 bg-binance-yellow hover:bg-yellow-500 text-binance-dark font-semibold rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <FiSave size={18} />
                {saving ? 'Saving...' : 'Save Changes'}
              </button>
              
              <button
                type="button"
                onClick={fetchProfile}
                disabled={saving}
                className="px-6 py-3 bg-gray-200 dark:bg-binance-hover hover:bg-gray-300 dark:hover:bg-opacity-80 text-gray-900 dark:text-white rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Reset
              </button>
            </div>
          </form>
        </div>

        {/* Account Info Card */}
        <div className="mt-6 bg-binance-card rounded-lg border border-binance-border p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Account Information</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-binance-gray">Account Created:</span>
              <span className="text-white">
                {userData?.createdAt ? new Date(userData.createdAt.seconds * 1000).toLocaleDateString() : 'N/A'}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-binance-gray">User ID:</span>
              <span className="text-white font-mono text-xs">{currentUser?.uid}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-binance-gray">Email Verified:</span>
              <span className={currentUser?.emailVerified ? 'text-binance-green' : 'text-binance-red'}>
                {currentUser?.emailVerified ? 'Yes' : 'No'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
