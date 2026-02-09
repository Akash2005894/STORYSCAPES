import React from 'react';
import { Link } from 'react-router-dom';
import './Header.css';

function Header() {
  return (
    <header className="header">
      <div className="header-content">
        <h1 className="header-title">
          <span className="emoji">📚</span>
          StoryScape
          <span className="emoji">🌈</span>
        </h1>
        <nav className="nav-links">
          <Link to="/" className="nav-link" style={{ color: 'white', margin: '0 10px', textDecoration: 'none', fontWeight: 'bold' }}>Home</Link>
          <Link to="/create" className="nav-link" style={{ color: 'white', margin: '0 10px', textDecoration: 'none', fontWeight: 'bold' }}>Create Story</Link>
          <Link to="/wellness" className="nav-link" style={{ color: 'white', margin: '0 10px', textDecoration: 'none', fontWeight: 'bold' }}>Wellness Check</Link>
          <Link to="/math-game" className="nav-link" style={{ color: 'white', margin: '0 10px', textDecoration: 'none', fontWeight: 'bold' }}>Math Game</Link>
        </nav>
        <p className="header-subtitle">Learn Daily Tasks Through Stories! </p>
      </div>
    </header>
  );
}


export default Header;