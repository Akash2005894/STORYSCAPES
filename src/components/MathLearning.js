import React, { useState, useEffect, useCallback } from 'react';
import './MathLearning.css';
import SimpleMessage from './SimpleMessage';

// Math Game with Levels and Fruit Themes
function MathLearning() {
    const [level, setLevel] = useState(1);
    const [score, setScore] = useState(0);
    const [message, setMessage] = useState(null);
    const [showConfetti, setShowConfetti] = useState(false);
    const [question, setQuestion] = useState(null);

    // Define levels configuration
    const levels = React.useMemo(() => ({
        1: { type: 'add', fruit: '🍎', name: 'Addition', nextScore: 50 },
        2: { type: 'sub', fruit: '🥭', name: 'Subtraction', nextScore: 100 },
        3: { type: 'mul', fruit: '🍌', name: 'Multiplication', nextScore: 150 },
        4: { type: 'div', fruit: '🍇', name: 'Division', nextScore: 200 },
        5: { type: 'mix', fruit: '🍊', name: 'Advanced', nextScore: 1000 } // Endless mode
    }), []);

    const generateQuestion = useCallback((currentLevel) => {
        let type = levels[currentLevel]?.type || 'add';
        const fruit = levels[currentLevel]?.fruit || '🍎';

        // For level 5, randomize operation
        if (currentLevel >= 5) {
            const types = ['add', 'sub', 'mul', 'div'];
            type = types[Math.floor(Math.random() * types.length)];
        }

        let num1, num2, answer, operator;

        switch (type) {
            case 'add':
                num1 = Math.floor(Math.random() * 5) + 1;
                num2 = Math.floor(Math.random() * 5) + 1;
                answer = num1 + num2;
                operator = '+';
                break;
            case 'sub':
                num1 = Math.floor(Math.random() * 9) + 2; // 2 to 10
                num2 = Math.floor(Math.random() * (num1 - 1)) + 1; // Ensure positive result
                answer = num1 - num2;
                operator = '-';
                break;
            case 'mul':
                num1 = Math.floor(Math.random() * 4) + 1; // 1 to 4
                num2 = Math.floor(Math.random() * 4) + 1;
                answer = num1 * num2;
                operator = '×';
                break;
            case 'div':
                num2 = Math.floor(Math.random() * 3) + 1; // 1 to 3
                answer = Math.floor(Math.random() * 3) + 1; // Answer 1 to 3
                num1 = num2 * answer; // Ensure clean division
                operator = '÷';
                break;
            default:
                num1 = 1; num2 = 1; answer = 2; operator = '+';
        }

        // Prepare visual items (Limit to reasonable display count e.g. 20)
        const items1 = Array(Math.min(num1, 20)).fill(fruit);
        const items2 = Array(Math.min(num2, 20)).fill(fruit);

        return {
            num1,
            num2,
            answer,
            operator,
            fruit,
            items1,
            items2
        };
    }, [levels]);

    // Generate question based on current level
    useEffect(() => {
        if (!question) {
            setQuestion(generateQuestion(level));
        }
    }, [level, question, generateQuestion]);


    const handleOptionClick = (selectedAnswer) => {
        if (selectedAnswer === question.answer) {
            // Correct!
            const newScore = score + 10;
            setScore(newScore);
            setMessage({ text: "Super! Correct! 🌟", type: "success" });
            setShowConfetti(true);

            // Check for level up
            if (level < 5 && newScore >= levels[level].nextScore) {
                setTimeout(() => {
                    setLevel(level + 1);
                    setMessage({ text: `Level Up! Welcome to ${levels[level + 1].name}! 🎉`, type: "success" });
                }, 1000);
            }

            // Next question after delay
            setTimeout(() => {
                setMessage(null);
                setShowConfetti(false);
                setQuestion(generateQuestion(level < 5 && newScore >= levels[level].nextScore ? level + 1 : level));
            }, 2000);
        } else {
            // Incorrect
            setMessage({ text: "Oops! Try again! 💪", type: "error" });
        }
    };

    // Generate options including the correct answer
    const options = React.useMemo(() => {
        if (!question) return [];

        const correct = question.answer;
        const opts = new Set([correct]);

        while (opts.size < 3) {
            let randomOpt;
            if (correct < 5) {
                randomOpt = Math.floor(Math.random() * 10);
            } else {
                randomOpt = Math.floor(Math.random() * (correct + 5)) + Math.max(0, correct - 5);
            }
            if (randomOpt !== correct && randomOpt >= 0) {
                opts.add(randomOpt);
            }
        }
        return Array.from(opts).sort(() => Math.random() - 0.5);
    }, [question]);

    if (!question) return <div>Loading...</div>;

    return (
        <div className={`math-container ${showConfetti ? 'celebrate' : ''}`}>
            <h1 className="math-title">Math Fun! 🧮</h1>

            <div className="score-board">
                <span>Score: {score}</span>
                <span>Level {level}: {levels[level]?.name} {levels[level]?.fruit}</span>
            </div>

            <div className="game-area card">
                <div className="question-section">
                    <h2>{question.operator === '+' ? 'Add' :
                        question.operator === '-' ? 'Subtract' :
                            question.operator === '×' ? 'Multiply' : 'Divide'} the {levels[level]?.fruit === '🍎' ? 'Apples' :
                                levels[level]?.fruit === '🥭' ? 'Mangoes' :
                                    levels[level]?.fruit === '🍌' ? 'Bananas' :
                                        levels[level]?.fruit === '🍇' ? 'Grapes' : 'Oranges'}!</h2>

                    <div className="addition-display">
                        <div className="group">
                            {/* Visuals enabled for ALL operations */}
                            <div className="visual-items">
                                {question.items1.map((item, i) => <span key={i} className="bounce-item">{item}</span>)}
                            </div>
                            <span className="number-label large">{question.num1}</span>
                        </div>

                        <span className="plus">{question.operator}</span>

                        <div className="group">
                            <div className="visual-items">
                                {question.items2.map((item, i) => <span key={i} className="bounce-item">{item}</span>)}
                            </div>
                            <span className="number-label large">{question.num2}</span>
                        </div>

                        <span className="plus">=</span>
                        <span className="question-mark">?</span>
                    </div>
                </div>

                <div className="options-grid">
                    {options.map((opt) => (
                        <button
                            key={opt}
                            className="option-btn"
                            onClick={() => handleOptionClick(opt)}
                        >
                            {opt}
                        </button>
                    ))}
                </div>
            </div>

            {message && (
                <div className="feedback-area">
                    <SimpleMessage message={message.text} type={message.type} />
                </div>
            )}
        </div>
    );
}

export default MathLearning;
