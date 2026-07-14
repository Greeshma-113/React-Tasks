import React from 'react';
import { BookOpen, Clock, User, Award } from 'lucide-react';

export default function CourseCard({ name, duration, trainer, fee }) {
  return (
    <div className="course-card">
      <div className="course-card-header">
        <div className="course-icon-bg">
          <BookOpen className="course-icon" size={24} />
        </div>
        <span className="course-badge">Best Seller</span>
      </div>
      <div className="course-card-content">
        <h3 className="course-title">{name}</h3>
        <div className="course-meta">
          <div className="course-meta-item">
            <Clock size={16} />
            <span>{duration}</span>
          </div>
          <div className="course-meta-item">
            <User size={16} />
            <span>Trainer: {trainer}</span>
          </div>
        </div>
      </div>
      <div className="course-card-footer">
        <div className="course-fee">
          <span className="fee-label">Course Fee</span>
          <span className="fee-amount">${fee}</span>
        </div>
        <button className="course-enroll-btn">Enroll Now</button>
      </div>
    </div>
  );
}
