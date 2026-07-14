import React from 'react';

export default function Main({ children }) {
  return (
    <main className="app-main">
      <div className="main-container">
        {children}
      </div>
    </main>
  );
}
