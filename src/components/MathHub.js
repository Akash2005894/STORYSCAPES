import React from 'react';
import { useNavigate } from 'react-router-dom';
import './MathHub.css';

const MathHub = () => {
    const navigate = useNavigate();

    const activities = [
        {
            id: 'shapes-2d',
            title: 'Shape Adventure Island',
            description: 'Explore 2D shapes like circles, squares, and triangles!',
            icon: '🏝️',
            color: '#3b82f6',
            path: '/math/shapes-2d'
        },
        {
            id: 'shapes-3d',
            title: 'Shape Builders',
            description: 'Build with 3D shapes like cubes, spheres, and cones!',
            icon: '🏗️',
            color: '#8b5cf6',
            path: '/math/shapes-3d'
        },
        {
            id: 'fractions',
            title: 'Fraction Fun',
            description: 'Learn about fractions with colorful pizza and diagrams!',
            icon: '🍕',
            color: '#ec4899',
            path: '/math/fractions'
        },
        {
            id: 'counting',
            title: 'Fruit Counting Adventure',
            description: 'Practice counting colorful fruits in the basket!',
            icon: '🧺',
            color: '#10b981',
            path: '/math/counting'
        },
        {
            id: 'math-standard',
            title: 'Classic Math Game',
            description: 'Practice adding, subtracting, and counting fruits!',
            icon: '🍎',
            color: '#f59e0b',
            path: '/math-game'
        }
    ];

    return (
        <div className="math-hub-container fade-in">
            <h1 className="hub-title">Math Learning Hub 🧮</h1>
            <p className="hub-subtitle">Choose a fun math adventure to start learning!</p>

            <div className="activities-grid">
                {activities.map((activity) => (
                    <div
                        key={activity.id}
                        className="activity-card glass"
                        onClick={() => navigate(activity.path)}
                        style={{ '--accent-color': activity.color }}
                    >
                        <div className="activity-icon-wrapper">
                            <span className="activity-icon">{activity.icon}</span>
                        </div>
                        <div className="activity-info">
                            <h3 className="activity-title">{activity.title}</h3>
                            <p className="activity-description">{activity.description}</p>
                        </div>
                        <div className="activity-arrow">→</div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default MathHub;
