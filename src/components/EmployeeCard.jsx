import React from 'react';

export default function EmployeeCard({ name, designation, salary, department }) {
  return (
    <div className="employee-card">
      <div className="emp-badge">{department}</div>
      <div className="emp-avatar">
        <span>{name.split(' ').map(n => n[0]).join('')}</span>
      </div>
      <div className="emp-info">
        <h3 className="emp-name">{name}</h3>
        <p className="emp-designation">{designation}</p>
      </div>
      <div className="emp-details">
        <div className="emp-detail-row">
          <span className="emp-detail-label">Salary</span>
          <span className="emp-detail-val">${salary.toLocaleString()}/yr</span>
        </div>
      </div>
    </div>
  );
}
