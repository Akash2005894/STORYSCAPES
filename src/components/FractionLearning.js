import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import LevelSelector from './LevelSelector';
import './MathLearning.css';

const FractionLearning = () => {
    const navigate = useNavigate();
    const [difficulty, setDifficulty] = useState(null);
    const [problem, setProblem] = useState(null);
    const [lastProblemKey, setLastProblemKey] = useState('');
    const [score, setScore] = useState(0);
    const [feedback, setFeedback] = useState(null);

    const generateProblem = useCallback(() => {
        let total, parts, key;

        // Define fraction sets based on difficulty
        const lowFractions = ['1/2', '1/3', '1/4', '2/4'];
        const mediumFractions = ['1/2', '1/3', '2/3', '1/4', '2/4', '3/4', '1/5', '2/5', '3/5', '4/5'];
        const highFractions = ['1/2', '1/3', '2/3', '1/4', '2/4', '3/4', '1/5', '2/5', '3/5', '4/5', '1/6', '5/6', '1/8', '3/8', '5/8', '7/8'];

        let activeFractions = highFractions;
        if (difficulty === 'low') activeFractions = lowFractions;
        if (difficulty === 'medium') activeFractions = mediumFractions;

        // Ensure the new problem is different from the last one
        do {
            const randomFraction = activeFractions[Math.floor(Math.random() * activeFractions.length)];
            [parts, total] = randomFraction.split('/').map(Number);
            key = randomFraction;
        } while (key === lastProblemKey);

        setLastProblemKey(key);

        const correctOption = key;
        const optionPool = new Set([correctOption]);

        // Options count based on difficulty
        let optionsCount = 3;
        if (difficulty === 'medium') optionsCount = 4;
        if (difficulty === 'high') optionsCount = 6;

        // Fill pool until we have required unique options
        const shuffledPool = [...activeFractions].sort(() => Math.random() - 0.5);
        for (const f of shuffledPool) {
            if (optionPool.size < optionsCount) {
                optionPool.add(f);
            } else {
                break;
            }
        }

        const finalOptions = Array.from(optionPool).sort(() => Math.random() - 0.5);

        setProblem({ parts, total, options: finalOptions });
        setFeedback(null);
    }, [difficulty, lastProblemKey]);

    useEffect(() => {
        if (difficulty) {
            generateProblem();
        }
    }, [difficulty, generateProblem]);

    const handleAnswer = (selected) => {
        if (selected === `${problem.parts}/${problem.total}`) {
            setScore(s => s + 10);
            setFeedback({ text: 'Perfect! ' + problem.parts + ' out of ' + problem.total + ' parts are colored! 🍕', type: 'success' });
            setTimeout(generateProblem, 1500);
        } else {
            setFeedback({ text: 'Count the colored parts again. 🧩', type: 'error' });
        }
    };

    if (!difficulty) {
        return (
            <div className="math-container fade-in">
                <button className="back-button thin" onClick={() => navigate('/math')}>← Hub</button>
                <LevelSelector
                    onSelect={setDifficulty}
                    gameTitle="Fraction Fun"
                    gameIcon="🍕"
                />
            </div>
        );
    }

    if (!problem) return null;

    return (
        <div className="math-container fade-in">
            <button className="back-button thin" onClick={() => {
                setDifficulty(null);
                setScore(0);
            }}>← Levels</button>
            <h1 className="math-title">Fraction Fun 🍕</h1>

            <div className="score-board">
                <span>Score: {score}</span>
                <span>Level: {difficulty.charAt(0).toUpperCase() + difficulty.slice(1)}</span>
                <span>Topic: Fractions</span>
            </div>

            <div className="game-area card" style={{ padding: '3rem' }}>
                <div className="question-section">
                    <h2>What fraction of the circle is colored?</h2>

                    <div className="fraction-visual" style={{
                        margin: '2rem auto',
                        width: '200px',
                        height: '200px',
                        borderRadius: '50%',
                        border: '4px solid #475569',
                        position: 'relative',
                        overflow: 'hidden',
                        background: '#1e293b'
                    }}>
                        <div style={{
                            position: 'absolute',
                            top: 0, left: 0, width: '100%', height: '100%',
                            background: `conic-gradient(#ec4899 ${(problem.parts / problem.total) * 360}deg, transparent 0)`
                        }}></div>

                        {Array(problem.total).fill().map((_, i) => (
                            <div key={i} style={{
                                position: 'absolute',
                                top: '50%', left: '50%',
                                width: '100%', height: '2px',
                                background: 'rgba(255,255,255,0.2)',
                                transform: `translate(-50%, -50%) rotate(${(i * 360) / problem.total}deg)`
                            }}></div>
                        ))}
                    </div>
                </div>

                <div className="options-grid" style={{ gridTemplateColumns: problem.options.length > 4 ? 'repeat(3, 1fr)' : 'repeat(2, 1fr)' }}>
                    {problem.options.map(opt => (
                        <button
                            key={opt}
                            className="option-btn"
                            onClick={() => handleAnswer(opt)}
                            style={{
                                fontSize: '1.8rem',
                                padding: '1rem',
                                borderRadius: '16px'
                            }}
                        >
                            {opt}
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

export default FractionLearning;

