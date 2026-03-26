import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import LevelSelector from './LevelSelector';
import './MathLearning.css';

const shapes3d = [
    { name: 'Cube', icon: '🧊', description: 'Like a box or a dice' },
    { name: 'Sphere', icon: '⚽', description: 'Like a ball' },
    { name: 'Cylinder', icon: '🧪', description: 'Like a can of soup' },
    { name: 'Cone', icon: '🍦', description: 'Like an ice cream cone' },
    { name: 'Pyramid', icon: '📐', description: 'Like the great pyramids' },
    { name: 'Rectangular Prism', icon: '📦', description: 'Like a cereal box' },
    { name: 'Torus', icon: '🍩', description: 'Like a donut' }
];

const ShapeBuilders = () => {
    const navigate = useNavigate();
    const [difficulty, setDifficulty] = useState(null);
    const [currentShape, setCurrentShape] = useState(null);
    const [options, setOptions] = useState([]);
    const [score, setScore] = useState(0);
    const [feedback, setFeedback] = useState(null);

    const generateProblem = useCallback(() => {
        let activeShapes = shapes3d;
        if (difficulty === 'low') activeShapes = shapes3d.slice(0, 4);
        else if (difficulty === 'medium') activeShapes = shapes3d.slice(0, 6);

        const shape = activeShapes[Math.floor(Math.random() * activeShapes.length)];
        setCurrentShape(shape);

        // Options count based on difficulty
        let optionsCount = 3;
        if (difficulty === 'medium') optionsCount = 4;
        if (difficulty === 'high') optionsCount = 6;

        const otherOptions = activeShapes
            .filter(s => s.name !== shape.name)
            .sort(() => Math.random() - 0.5)
            .slice(0, optionsCount - 1);

        const allOptions = [shape, ...otherOptions].sort(() => Math.random() - 0.5);
        setOptions(allOptions);
        setFeedback(null);
    }, [difficulty]);

    useEffect(() => {
        if (difficulty) {
            generateProblem();
        }
    }, [difficulty, generateProblem]);

    const handleAnswer = (selectedName) => {
        if (selectedName === currentShape.name) {
            setScore(s => s + 10);
            setFeedback({ text: 'Great! This ' + currentShape.name + ' looks like a ' + currentShape.description + '! 📦', type: 'success' });
            setTimeout(generateProblem, 1500);
        } else {
            setFeedback({ text: 'Not quite! Try another one. 🏗️', type: 'error' });
        }
    };

    if (!difficulty) {
        return (
            <div className="math-container fade-in">
                <button className="back-button thin" onClick={() => navigate('/math')}>← Hub</button>
                <LevelSelector
                    onSelect={setDifficulty}
                    gameTitle="Shape Builders"
                    gameIcon="🏗️"
                />
            </div>
        );
    }

    if (!currentShape) return null;

    return (
        <div className="math-container fade-in">
            <button className="back-button thin" onClick={() => {
                setDifficulty(null);
                setScore(0);
            }}>← Levels</button>
            <h1 className="math-title">Shape Builders 🏗️</h1>

            <div className="score-board">
                <span>Score: {score}</span>
                <span>Level: {difficulty.charAt(0).toUpperCase() + difficulty.slice(1)}</span>
                <span>Topic: 3D Shapes</span>
            </div>

            <div className="game-area card">
                <div className="question-section">
                    <h2>Which 3D builder is this?</h2>
                    <div className="shape-display-main" style={{ fontSize: '8rem', margin: '2rem 0' }}>
                        {currentShape.icon}
                    </div>
                    <p style={{ color: '#cbd5e1', fontWeight: '500' }}>Hint: {currentShape.description}</p>
                </div>

                <div className="options-grid" style={{ marginTop: '2rem', gridTemplateColumns: options.length > 4 ? 'repeat(3, 1fr)' : 'repeat(2, 1fr)' }}>
                    {options.map(opt => (
                        <button
                            key={opt.name}
                            className="option-btn"
                            onClick={() => handleAnswer(opt.name)}
                            style={{
                                fontSize: '1.2rem',
                                padding: '1rem',
                                width: 'auto',
                                height: 'auto',
                                borderRadius: '16px'
                            }}
                        >
                            {opt.name}
                        </button>
                    ))}
                </div>
            </div>

            {feedback && (
                <div className={`feedback-message ${feedback.type}`} style={{
                    marginTop: '2rem',
                    fontSize: '1.4rem',
                    color: feedback.type === 'success' ? '#10b981' : '#ef4444'
                }}>
                    {feedback.text}
                </div>
            )}
        </div>
    );
};

export default ShapeBuilders;

