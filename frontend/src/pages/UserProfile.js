import React, { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { authAPI } from '../services/api';
import { toast } from 'react-toastify';
import "./Auth.css";
import "./Dashboard.css";

const UserProfile = () => {
  const { user, updateUser } = useContext(AuthContext);
  const [isEditing, setIsEditing] = useState(false);

  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    address: user?.address || ''
  });

  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePasswordChange = (e) => {
    setPasswordData({ ...passwordData, [e.target.name]: e.target.value });
  };

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    try {
      const response = await authAPI.updateDetails(formData);
      updateUser(response.data.data);
      toast.success('Profile updated successfully!');
      setIsEditing(false);
    } catch (error) {
      toast.error('Failed to update profile');
    }
  };

  const handleUpdatePassword = async (e) => {
    e.preventDefault();

    if (passwordData.newPassword !== passwordData.confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }

    if (passwordData.newPassword.length < 6) {
      toast.error('Password must be at least 6 characters');
      return;
    }

    try {
      await authAPI.updatePassword({
        currentPassword: passwordData.currentPassword,
        newPassword: passwordData.newPassword
      });
      toast.success('Password updated successfully!');
      setPasswordData({
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
      });
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update password');
    }
  };

  return (
    <div className="profile-page">
      <div className="profile-container">

        {/* ===== Profile Header ===== */}
        <div className="profile-header">
          <div className="avatar">
            {user?.name?.charAt(0).toUpperCase()}
          </div>
          <div>
            <h1>{user?.name}</h1>
            <p>Membership ID: {user?.membershipId}</p>
            <span className="role-badge">{user?.role}</span>
          </div>
        </div>

        {/* ===== Profile Content Grid ===== */}
        <div className="profile-grid">

          {/* ===== Personal Information ===== */}
          <div className="profile-card">
            <div className="section-header">
              <h2>Personal Information</h2>
              {!isEditing ? (
                <button
                  className="edit-btn"
                  onClick={() => setIsEditing(true)}
                >
                  Edit Profile
                </button>
              ) : (
                <button
                  className="edit-btn"
                  onClick={() => setIsEditing(false)}
                >
                  Cancel
                </button>
              )}
            </div>

            {!isEditing ? (
              <>
                <div className="profile-info-row">
                  <strong>Name</strong>
                  <span>{user?.name}</span>
                </div>
                <div className="profile-info-row">
                  <strong>Email</strong>
                  <span>{user?.email}</span>
                </div>
                <div className="profile-info-row">
                  <strong>Phone</strong>
                  <span>{user?.phone || 'Not provided'}</span>
                </div>
                <div className="profile-info-row">
                  <strong>Address</strong>
                  <span>{user?.address || 'Not provided'}</span>
                </div>
              </>
            ) : (
              <form onSubmit={handleUpdateProfile}>
                <input
                  type="text"
                  name="name"
                  placeholder="Name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone"
                  value={formData.phone}
                  onChange={handleChange}
                />
                <textarea
                  name="address"
                  placeholder="Address"
                  rows="3"
                  value={formData.address}
                  onChange={handleChange}
                />
                <button type="submit" className="update-btn">
                  Save Changes
                </button>
              </form>
            )}
          </div>

          {/* ===== Change Password ===== */}
          <div className="profile-card">
            <h2>Change Password</h2>
            <form onSubmit={handleUpdatePassword}>
              <input
                type="password"
                name="currentPassword"
                placeholder="Current Password"
                value={passwordData.currentPassword}
                onChange={handlePasswordChange}
                required
              />
              <input
                type="password"
                name="newPassword"
                placeholder="New Password"
                value={passwordData.newPassword}
                onChange={handlePasswordChange}
                required
              />
              <input
                type="password"
                name="confirmPassword"
                placeholder="Confirm New Password"
                value={passwordData.confirmPassword}
                onChange={handlePasswordChange}
                required
              />
              <button type="submit" className="update-btn">
                Update Password
              </button>
            </form>

            {user?.fines > 0 && (
              <div className="fine-section">
                <h3>Outstanding Fines</h3>
                <div className="fine-amount">
                  <span>${user.fines}</span>
                  <button className="btn btn-danger">Pay Now</button>
                </div>
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
};

export default UserProfile;
