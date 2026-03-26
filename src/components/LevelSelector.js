import React from 'react';
import './LevelSelector.css';

const LevelSelector = ({ onSelect, gameTitle, gameIcon }) => {
    const levels = [
        {
            id: 'low',
            title: 'Low',
            description: 'Simple and easy to start!',
            icon: '🌱',
            color: '#10b981'
        },
        {
            id: 'medium',
            title: 'Medium',
            description: 'A bit more of a challenge!',
            icon: '🌿',
            color: '#3b82f6'
        },
        {
            id: 'high',
            title: 'High',
            description: 'For math masters!',
            icon: '🌳',
            color: '#8b5cf6'
        }
    ];

    return (
        <div className="level-selector-container fade-in">
            <div className="level-selector-header">
                <span className="game-icon">{gameIcon}</span>
                <h1 className="game-title">{gameTitle}</h1>
                <p className="game-subtitle">Choose your challenge level!</p>
            </div>

            <div className="levels-grid">
                {levels.map((level) => (
                    <button
                        key={level.id}
                        className="level-card glass"
                        onClick={() => onSelect(level.id)}
                        style={{ '--level-color': level.color }}
                    >
                        <div className="level-icon-wrapper">
                            <span className="level-icon">{level.icon}</span>
                        </div>
                        <div className="level-info">
                            <h3 className="level-title">{level.title}</h3>
                            <p className="level-description">{level.description}</p>
                        </div>
                        <div className="level-action">Start →</div>
                    </button>
                ))}
            </div>
        </div>
    );
};

export default LevelSelector;
