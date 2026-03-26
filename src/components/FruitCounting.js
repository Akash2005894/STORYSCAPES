import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import LevelSelector from './LevelSelector';
import './MathLearning.css';

const fruits = [
    { type: 'Apple', icon: '🍎' },
    { type: 'Banana', icon: '🍌' },
    { type: 'Grape', icon: '🍇' },
    { type: 'Orange', icon: '🍊' },
    { type: 'Strawberry', icon: '🍓' },
    { type: 'Pear', icon: '🍐' },
    { type: 'Mango', icon: '🥭' },
    { type: 'Pineapple', icon: '🍍' }
];

const FruitCounting = () => {
    const navigate = useNavigate();
    const [difficulty, setDifficulty] = useState(null);
    const [problem, setProblem] = useState(null);
    const [score, setScore] = useState(0);
    const [feedback, setFeedback] = useState(null);
    const [pool, setPool] = useState([]);

    const generateProblem = useCallback(() => {
        let maxCount = 5;
        let fruitCount = 1;
        let optionsCount = 3;

        if (difficulty === 'medium') {
            maxCount = 10;
            fruitCount = 2;
            optionsCount = 4;
        } else if (difficulty === 'high') {
            maxCount = 15;
            fruitCount = 3;
            optionsCount = 6;
        }

        const count = Math.floor(Math.random() * maxCount) + 1;
        const selectedFruits = [];
        for (let i = 0; i < fruitCount; i++) {
            selectedFruits.push(fruits[Math.floor(Math.random() * fruits.length)]);
        }

        const items = [];
        for (let i = 0; i < count; i++) {
            const fruit = selectedFruits[Math.floor(Math.random() * selectedFruits.length)];
            items.push({
                ...fruit,
                id: i,
                style: {
                    transform: `rotate(${Math.random() * 20 - 10}deg)`,
                    margin: '5px'
                }
            });
        }

        const correct = count;
        const opts = new Set([correct]);
        while (opts.size < optionsCount) {
            let randomOpt = Math.floor(Math.random() * (maxCount + 3)) + 1;
            if (randomOpt !== correct) opts.add(randomOpt);
        }

        const finalOptions = Array.from(opts).sort((a, b) => a - b);

        setProblem({ items, correct, options: finalOptions });
        setFeedback(null);
    }, [difficulty]);

    useEffect(() => {
        if (difficulty) {
            generateProblem();
        }
    }, [difficulty, generateProblem]);

    const handleAnswer = (selected) => {
        if (selected === problem.correct) {
            setScore(s => s + 10);
            setFeedback({ text: `Great counting! There are ${problem.correct} fruits! 🌟`, type: 'success' });
            setTimeout(generateProblem, 1500);
        } else {
            setFeedback({ text: 'Count them one by one. You can do it! 💪', type: 'error' });
        }
    };

    if (!difficulty) {
        return (
            <div className="math-container fade-in">
                <button className="back-button thin" onClick={() => navigate('/math')}>← Hub</button>
                <LevelSelector
                    onSelect={setDifficulty}
                    gameTitle="Fruit Counting Adventure"
                    gameIcon="🧺"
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
            <h1 className="math-title">Fruit Counting Adventure 🧺</h1>

            <div className="score-board">
                <span>Score: {score}</span>
                <span>Level: {difficulty.charAt(0).toUpperCase() + difficulty.slice(1)}</span>
                <span>Task: Count the fruits!</span>
            </div>

            <div className="game-area card" style={{ padding: '2rem' }}>
                <div className="question-section">
                    <h2>How many fruits do you see in the basket?</h2>

                    <div className="counting-display" style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        justifyContent: 'center',
                        alignItems: 'center',
                        minHeight: '200px',
                        background: 'rgba(255,255,255,0.05)',
                        borderRadius: '24px',
                        padding: '2rem',
                        margin: '2rem 0'
                    }}>
                        {problem.items.map((item) => (
                            <span
                                key={item.id}
                                className="bounce-item"
                                style={{
                                    fontSize: difficulty === 'high' ? '3rem' : '4rem',
                                    ...item.style
                                }}
                            >
                                {item.icon}
                            </span>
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
                                fontSize: '2rem',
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

export default FruitCounting;
