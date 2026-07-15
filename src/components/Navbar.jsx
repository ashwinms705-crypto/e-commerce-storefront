import React from 'react';

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-container">
        <div className="logo-section">
          <span className="logo-icon">✨</span>
          <h1 className="logo-text">Horizon Storefront</h1>
        </div>
        <div className="nav-badges">
          <div className="badge">
            <span className="badge-icon">🛍️</span>
            <span className="badge-text">Cart (0)</span>
          </div>
        </div>
      </div>
    </header>
  );
}
