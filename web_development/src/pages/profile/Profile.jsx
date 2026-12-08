import React, { useContext } from 'react';
import { ShopContext } from '../../context/ShopContext';
import './Profile.css';

const Profile = () => {
  const { user } = useContext(ShopContext);

  if (!user) {
    return <div style={{padding:"50px", textAlign:"center"}}>Please Login to view your profile.</div>;
  }

  return (
    <div className="profile-container">
      <div className="profile-card">
        <h1>My Profile</h1>
        <div className="profile-avatar">
            {user.name.charAt(0).toUpperCase()}
        </div>
        
        <div className="profile-details">
            <div className="detail-group">
                <label>Full Name</label>
                <p>{user.name}</p>
            </div>
            <div className="detail-group">
                <label>Email</label>
                <p>{user.email}</p>
            </div>
            <div className="detail-group">
                <label>Phone</label>
                <p>{user.phone || "Not provided"}</p>
            </div>
            <div className="detail-group">
                <label>Address</label>
                <p>{user.address || "Not provided"}</p>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;