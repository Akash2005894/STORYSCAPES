import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import LevelSelector from './LevelSelector';
import './MathLearning.css';

// SVG components for proper geometric representation
const ShapeSVG = ({ type, color }) => {
    const size = 160;
    const center = size / 2;
    const strokeWidth = 8;
    const fill = "transparent";
    const stroke = color;

    const getPoints = (sides, radius, rotation = 0) => {
        const points = [];
        for (let i = 0; i < sides; i++) {
            const angle = (i * 2 * Math.PI) / sides + (rotation * Math.PI) / 180;
            const x = center + radius * Math.cos(angle);
            const y = center + radius * Math.sin(angle);
            points.push(`${x},${y}`);
        }
        return points.join(' ');
    };

    switch (type) {
        case 'Circle':
            return <circle cx={center} cy={center} r={size / 2 - 10} stroke={stroke} strokeWidth={strokeWidth} fill={fill} />;
        case 'Square':
            return <rect x={20} y={20} width={size - 40} height={size - 40} stroke={stroke} strokeWidth={strokeWidth} fill={fill} />;
        case 'Triangle':
            return <polygon points={getPoints(3, size / 2 - 10, -90)} stroke={stroke} strokeWidth={strokeWidth} fill={fill} />;
        case 'Rectangle':
            return <rect x={10} y={40} width={size - 20} height={size - 80} stroke={stroke} strokeWidth={strokeWidth} fill={fill} />;
        case 'Parallelogram':
            return <polygon points={`40,40 ${size - 10},40 ${size - 40},120 10,120`} stroke={stroke} strokeWidth={strokeWidth} fill={fill} />;
        case 'Rhombus':
            return <polygon points={`${center},10 ${size - 10},${center} ${center},${size - 10} 10,${center}`} stroke={stroke} strokeWidth={strokeWidth} fill={fill} />;
        case 'Pentagon':
            return <polygon points={getPoints(5, size / 2 - 10, -90)} stroke={stroke} strokeWidth={strokeWidth} fill={fill} />;
        case 'Hexagon':
            return <polygon points={getPoints(6, size / 2 - 10, -90)} stroke={stroke} strokeWidth={strokeWidth} fill={fill} />;
        case 'Heptagon':
            return <polygon points={getPoints(7, size / 2 - 10, -90)} stroke={stroke} strokeWidth={strokeWidth} fill={fill} />;
        case 'Right Triangle':
            return <polygon points={`20,20 20,${size - 20} ${size - 20},${size - 20}`} stroke={stroke} strokeWidth={strokeWidth} fill={fill} />;
        case 'Trapezium':
            return <polygon points={`40,40 ${size - 40},40 ${size - 10},120 10,120`} stroke={stroke} strokeWidth={strokeWidth} fill={fill} />;
        case 'Star':
            const outerRadius = size / 2 - 5;
            const innerRadius = outerRadius / 2.5;
            const starPoints = [];
            for (let i = 0; i < 10; i++) {
                const radius = i % 2 === 0 ? outerRadius : innerRadius;
                const angle = (i * Math.PI) / 5 - Math.PI / 2;
                starPoints.push(`${center + radius * Math.cos(angle)},${center + radius * Math.sin(angle)}`);
            }
            return <polygon points={starPoints.join(' ')} stroke={stroke} strokeWidth={strokeWidth} fill={fill} />;
        case 'Heart':
            return (
                <path
                    d="M80,140 L70,130 C30,90 10,70 10,45 A35,35 0 0,1 80,45 A35,35 0 0,1 150,45 C150,70 130,90 90,130 Z"
                    stroke={stroke} strokeWidth={strokeWidth} fill={fill}
                />
            );
        default:
            return null;
    }
};

const allShapes = [
    { name: 'Circle', color: '#ef4444' },
    { name: 'Square', color: '#3b82f6' },
    { name: 'Triangle', color: '#10b981' },
    { name: 'Rectangle', color: '#60a5fa' },
    { name: 'Parallelogram', color: '#a78bfa' },
    { name: 'Rhombus', color: '#f472b6' },
    { name: 'Pentagon', color: '#fbbf24' },
    { name: 'Hexagon', color: '#34d399' },
    { name: 'Heptagon', color: '#818cf8' },
    { name: 'Right Triangle', color: '#fb923c' },
    { name: 'Trapezium', color: '#94a3b8' },
    { name: 'Star', color: '#f59e0b' },
    { name: 'Heart', color: '#ec4899' }
];

const ShapeAdventure = () => {
    const navigate = useNavigate();
    const [difficulty, setDifficulty] = useState(null);
    const [currentShape, setCurrentShape] = useState(null);
    const [options, setOptions] = useState([]);
    const [score, setScore] = useState(0);
    const [feedback, setFeedback] = useState(null);
    const [pool, setPool] = useState([]);
    const [activeShapes, setActiveShapes] = useState([]);

    const generateProblem = useCallback((currentPool, shapesToUse) => {
        let activePool = [...currentPool];

        // If pool is empty, refill it with active shapes and shuffle
        if (activePool.length === 0) {
            activePool = [...shapesToUse].sort(() => Math.random() - 0.5);
        }

        // Take the first shape from the pool
        const shape = activePool.shift();

        setCurrentShape(shape);
        setPool(activePool);

        // Options count based on difficulty
        let optionsCount = 3;
        if (difficulty === 'medium') optionsCount = 4;
        if (difficulty === 'high') optionsCount = 6;

        // Generate options (correct + random others)
        const otherOptions = shapesToUse
            .filter(s => s.name !== shape.name)
            .sort(() => Math.random() - 0.5)
            .slice(0, optionsCount - 1);

        const allOptions = [shape, ...otherOptions].sort(() => Math.random() - 0.5);
        setOptions(allOptions);
        setFeedback(null);
    }, [difficulty]);

    useEffect(() => {
        if (difficulty) {
            let filtered = [];
            if (difficulty === 'low') {
                filtered = allShapes.filter(s => ['Circle', 'Square', 'Triangle', 'Rectangle'].includes(s.name));
            } else if (difficulty === 'medium') {
                filtered = allShapes.filter(s => ['Circle', 'Square', 'Triangle', 'Rectangle', 'Parallelogram', 'Rhombus', 'Pentagon', 'Hexagon'].includes(s.name));
            } else {
                filtered = allShapes;
            }
            setActiveShapes(filtered);
            generateProblem([], filtered);
        }
    }, [difficulty, generateProblem]);

    const handleAnswer = (selectedName) => {
        if (selectedName === currentShape.name) {
            setScore(s => s + 10);
            setFeedback({ text: 'Wonderful! This is a ' + currentShape.name + '! 🌟', type: 'success' });
            setTimeout(() => generateProblem(pool, activeShapes), 1500);
        } else {
            setFeedback({ text: 'Try again! Look closely at the shape. 💪', type: 'error' });
        }
    };

    if (!difficulty) {
        return (
            <div className="math-container fade-in">
                <button className="back-button thin" onClick={() => navigate('/math')}>← Hub</button>
                <LevelSelector
                    onSelect={setDifficulty}
                    gameTitle="Shape Adventure Island"
                    gameIcon="🏝️"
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
            <h1 className="math-title">Shape Adventure Island 🏝️</h1>

            <div className="score-board">
                <span>Score: {score}</span>
                <span>Level: {difficulty.charAt(0).toUpperCase() + difficulty.slice(1)}</span>
                <span>Progress: {activeShapes.length - pool.length}/{activeShapes.length}</span>
            </div>

            <div className="game-area card">
                <div className="question-section">
                    <h2>What name belongs to this shape?</h2>
                    <div className="shape-display-main" style={{
                        margin: '2rem 0',
                        display: 'flex',
                        justifyContent: 'center'
                    }}>
                        <svg width="160" height="160" viewBox="0 0 160 160">
                            <filter id="glow">
                                <feGaussianBlur stdDeviation="3.5" result="coloredBlur" />
                                <feMerge>
                                    <feMergeNode in="coloredBlur" />
                                    <feMergeNode in="SourceGraphic" />
                                </feMerge>
                            </filter>
                            <g filter="url(#glow)">
                                <ShapeSVG type={currentShape.name} color={currentShape.color} />
                            </g>
                        </svg>
                    </div>
                </div>

                <div className="options-grid">
                    {options.map(opt => (
                        <button
                            key={opt.name}
                            className="option-btn"
                            onClick={() => handleAnswer(opt.name)}
                            style={{
                                fontSize: '1.2rem',
                                padding: '1rem',
                                width: 'auto',
                                minWidth: '150px',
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

export default ShapeAdventure;

