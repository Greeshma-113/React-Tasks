import React from 'react';

export default function Profile() {
  const profileData = {
    name: "Alex Dev",
    college: "Institute of Technology",
    course: "Computer Science & Engineering",
    city: "San Francisco"
  };

  return (
    <div className="profile-card">
      <div className="profile-gradient-bg"></div>
      <div className="profile-avatar">
        <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
          <circle cx="50" cy="50" r="48" fill="url(#avatar-grad)" />
          <path d="M50 30a15 15 0 1 0 0 30 15 15 0 0 0 0-30zm-25 45a25 25 0 0 1 50 0z" fill="#ffffff" />
          <defs>
            <linearGradient id="avatar-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#8b5cf6" />
              <stop offset="100%" stopColor="#ec4899" />
            </linearGradient>
          </defs>
        </svg>
      </div>
      <div className="profile-info">
        <h3 className="profile-name">{profileData.name}</h3>
        <p className="profile-role">Frontend Engineer</p>
        
        <div className="profile-details">
          <div className="detail-item">
            <span className="detail-label">🎓 College</span>
            <span className="detail-val">{profileData.college}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">💻 Course</span>
            <span className="detail-val">{profileData.course}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">📍 City</span>
            <span className="detail-val">{profileData.city}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
