import React from 'react';
import './Header.css';

const Header = () => {
  return (
    <header className="header">
      <div className="header-container">
        <div className="logo">
          <h1>NeedMate</h1>
          <p>Discover What You Didn't Know You Needed</p>
        </div>
        <nav className="nav">
          <a href="#home" className="nav-link">Home</a>
          <a href="#about" className="nav-link">About</a>
          <a href="#wishlist" className="nav-link">Wishlist</a>
        </nav>
      </div>
    </header>
  );
};

export default Header;
