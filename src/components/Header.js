import React from 'react';
import { Link } from 'react-router-dom';
import './Header.css';

function Header({ onHomeClick }) {
  return (
    <header className="header">
      <div className="header-content">
        <h1 className="header-title">
          <span className="emoji">📚</span>
          StoryScape
          <span className="emoji">🌈</span>
        </h1>
        <nav className="nav-links">
          <Link to="/" className="nav-link" onClick={onHomeClick}>Home</Link>
          <Link to="/create" className="nav-link">Create Story</Link>
          <Link to="/story-game" className="nav-link">Story Library</Link>
          <Link to="/wellness" className="nav-link">Wellness Check</Link>
          <Link to="/math" className="nav-link">Math Learning</Link>
        </nav>
        <p className="header-subtitle">Learn Daily Tasks Through Stories! </p>
      </div>
    </header>
  );
}


export default Header;