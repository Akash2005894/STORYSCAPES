import React, { useState, useEffect, useRef } from 'react';
import html2canvas from 'html2canvas';

const MathInteraction = () => {
    const [targetNumber, setTargetNumber] = useState(0);
    const [gameItems, setGameItems] = useState([]);
    const [userAnswer, setUserAnswer] = useState('');
    const [feedback, setFeedback] = useState('');
    const [score, setScore] = useState(0);
    const gameAreaRef = useRef(null);

    // Initial setup
    useEffect(() => {
        generateNewProblem();
    }, []);

    const generateNewProblem = () => {
        const num = Math.floor(Math.random() * 9) + 1; // 1-9 objects
        setTargetNumber(num);
        const newItems = Array(num).fill().map((_, i) => ({
            id: i,
            clicked: false
        }));
        setGameItems(newItems);
        setUserAnswer('');
        setFeedback('');
    };

    // Keystroke Interaction
    useEffect(() => {
        const handleKeyDown = (e) => {
            // Number input
            if (e.key >= '0' && e.key <= '9') {
                setUserAnswer(prev => {
                    const newVal = prev + e.key;
                    return newVal.length > 2 ? newVal.slice(0, 2) : newVal;
                });
            }
            // Backspace
            else if (e.key === 'Backspace') {
                setUserAnswer(prev => prev.slice(0, -1));
            }
            // Enter key to submit
            else if (e.key === 'Enter') {
                checkAnswer();
            }
            // 'C' key for Capture
            else if (e.key.toLowerCase() === 'c') {
                handleScreenCapture();
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [userAnswer, targetNumber]); // Dependencies essential for closure

    // Mouse Interaction
    const handleItemClick = (id) => {
        setGameItems(prev => prev.map(item =>
            item.id === id ? { ...item, clicked: !item.clicked } : item
        ));
    };

    const checkAnswer = () => {
        if (parseInt(userAnswer) === targetNumber) {
            setFeedback('Correct! Great job! 🎉');
            setScore(prev => prev + 10);
            setTimeout(generateNewProblem, 2000);
        } else {
            setFeedback('Try again. Count the stars carefully. ⭐');
        }
    };

    const handleScreenCapture = async () => {
        if (gameAreaRef.current) {
            try {
                const canvas = await html2canvas(gameAreaRef.current);
                const image = canvas.toDataURL("image/png");

                // Trigger download
                const link = document.createElement('a');
                link.href = image;
                link.download = `math-progress-score-${score}.png`;
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);

                setFeedback('Screen captured! 📸');
                setTimeout(() => setFeedback(''), 2000);
            } catch (error) {
                console.error('Capture failed:', error);
                setFeedback('Screen capture failed.');
            }
        }
    };

    return (
        <div className="math-interaction-container" ref={gameAreaRef} style={{ padding: '20px', textAlign: 'center' }}>
            <h2>Count the Stars!</h2>
            <p>Click stars to mark them as counted. Type the number and press Enter.</p>

            <div className="game-area" style={{ margin: '20px 0', minHeight: '200px' }}>
                {gameItems.map((item) => (
                    <span
                        key={item.id}
                        onClick={() => handleItemClick(item.id)}
                        style={{
                            fontSize: '3rem',
                            cursor: 'pointer',
                            color: item.clicked ? '#ffd700' : '#ccc',
                            margin: '10px',
                            transition: 'all 0.3s ease'
                        }}
                    >
                        ★
                    </span>
                ))}
            </div>

            <div className="controls">
                <input
                    type="number"
                    value={userAnswer}
                    readOnly
                    placeholder="?"
                    style={{ fontSize: '2rem', width: '80px', textAlign: 'center', margin: '10px' }}
                />
                <button onClick={checkAnswer} style={{ padding: '10px 20px', fontSize: '1.2rem', cursor: 'pointer' }}>
                    Check Answer
                </button>
            </div>

            <div className="feedback-message" style={{ margin: '20px', fontSize: '1.5rem', minHeight: '30px' }}>
                {feedback}
            </div>

            <div className="score-display">
                <h3>Score: {score}</h3>
                <p><small>Press 'C' to capture screen</small></p>
                <button onClick={handleScreenCapture} style={{ marginTop: '10px' }}>
                    Capture Stats
                </button>
            </div>
        </div>
    );
};

export default MathInteraction;
