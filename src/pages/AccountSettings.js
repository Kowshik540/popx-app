import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import MobileFrame from '../components/MobileFrame';
import './AccountSettings.css';

function AccountSettings() {
  const location = useLocation();
  const user = location.state?.user;

  const [profileImage, setProfileImage] = useState(null);

  const displayName = user?.fullName || 'Maax Verstappen';
  const displayEmail = user?.email || 'Max@Redbull.Com';

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setProfileImage(reader.result);
      reader.readAsDataURL(file);
    }
  };

  return (
    <MobileFrame>
      <div className="account-container">
        {/* Header */}
        <div className="account-header">
          <h1 className="account-title">Account Settings</h1>
        </div>

        <div className="divider" />

        {/* Profile section */}
        <div className="profile-section">
          <div className="avatar-wrapper">
            <div className="avatar">
              {profileImage ? (
                <img src={profileImage} alt="Profile" className="avatar-img" />
              ) : (
                <div className="avatar-placeholder">
                  <svg width="42" height="42" viewBox="0 0 24 24" fill="#aaa">
                    <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z" />
                  </svg>
                </div>
              )}
            </div>

            {/* Camera icon overlay */}
            <label htmlFor="avatar-upload" className="camera-btn" title="Change photo">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="#fff">
                <path d="M12 15.5A3.5 3.5 0 018.5 12 3.5 3.5 0 0112 8.5a3.5 3.5 0 013.5 3.5 3.5 3.5 0 01-3.5 3.5zm7-10.5h-2.17l-1.24-1.35A2 2 0 0014.12 3H9.88a2 2 0 00-1.47.65L7.17 5H5A2 2 0 003 7v12a2 2 0 002 2h14a2 2 0 002-2V7a2 2 0 00-2-2z" />
              </svg>
              <input
                type="file"
                id="avatar-upload"
                accept="image/*"
                style={{ display: 'none' }}
                onChange={handleImageChange}
              />
            </label>
          </div>

          <div className="profile-info">
            <p className="profile-name">{displayName}</p>
            <p className="profile-email">{displayEmail}</p>
          </div>
        </div>

        {/* Bio */}
        <p className="profile-bio">
          Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr,
          Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et
          Dolore Magna Aliquyam Erat, Sed Diam
        </p>

        <div className="divider divider-dashed" />
      </div>
    </MobileFrame>
  );
}

export default AccountSettings;
