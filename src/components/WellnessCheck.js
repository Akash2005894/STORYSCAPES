import React, { useState } from 'react';
import './WellnessCheck.css';

function WellnessCheck() {
    const [mood, setMood] = useState(null);
    const [feedback, setFeedback] = useState('');
    const [suggestion, setSuggestion] = useState(null);
    const [submitted, setSubmitted] = useState(false);
    const [history, setHistory] = useState(() => {
        try {
            return JSON.parse(localStorage.getItem('wellnessHistory') || '[]');
        } catch { return []; }
    });

    const moods = [
        { emoji: '😄', label: 'Happy', color: '#4ade80', suggestion: "That's wonderful! Keep spreading your joy! Maybe draw a picture of what made you happy? 🎨" },
        { emoji: '🤩', label: 'Excited', color: '#fcd34d', suggestion: "Yay! High energy is great! What are you most excited about? 🚀" },
        { emoji: '🥳', label: 'Party', color: '#fb7185', suggestion: "Wooo! Celebrate the good times! Maybe dance to your favorite song? 💃" },
        { emoji: '🥰', label: 'Loved', color: '#f472b6', suggestion: "It feels so good to be loved! Give someone a big hug back! ❤️" },
        { emoji: '🤪', label: 'Silly', color: '#fbbf24', suggestion: "Silly time! Make a funny face in the mirror! 🤡" },
        { emoji: '🤠', label: 'Brave', color: '#d97706', suggestion: "You're so strong! Being brave is like having a superpower! 🦸" },
        { emoji: '🧘', label: 'Calm', color: '#2dd4bf', suggestion: "Peace and quiet... take a deep breath and enjoy the moment. 🍃" },
        { emoji: '😐', label: 'Okay', color: '#94a3b8', suggestion: "It's okay to feel just okay. How about listening to your favorite song? 🎵" },
        { emoji: '😴', label: 'Tired', color: '#a78bfa', suggestion: "You might need some rest. A short nap or some quiet time could be great. 💤" },
        { emoji: '🥱', label: 'Bored', color: '#64748b', suggestion: "Boredom can lead to creativity! Can you build something with blocks or paper? 📦" },
        { emoji: '🎭', label: 'Shy', color: '#818cf8', suggestion: "It's okay to be quiet. Maybe read a book or draw in your notebook? 📔" },
        { emoji: '😢', label: 'Sad', color: '#60a5fa', suggestion: "I'm sorry you're feeling sad. A hug from someone you love might help. 🤗" },
        { emoji: '😰', label: 'Nervous', color: '#fb923c', suggestion: "It's natural to be nervous. Wiggle your fingers and toes to let the jitter out! ✨" },
        { emoji: '😠', label: 'Angry', color: '#f87171', suggestion: "Take deep breaths. Count to 10 slowly. fast... slow... 🌬️" },
        { emoji: '🤕', label: 'Hurt', color: '#9ca3af', suggestion: "Ouch! Be extra kind to yourself while you're healing. 🩹" }
    ];

    const handleMoodSelect = (selectedMood) => {
        setMood(selectedMood);
        setSuggestion(selectedMood.suggestion);
        setSubmitted(false);
    };

    const handleFeedbackChange = (e) => {
        setFeedback(e.target.value);
    };

    const handleSubmit = () => {
        if (!mood) return;
        // Save to localStorage
        const entry = {
            id: Date.now(),
            date: new Date().toLocaleDateString(),
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            mood: mood.label,
            moodEmoji: mood.emoji,
            feedback: feedback.trim()
        };
        const updatedHistory = [entry, ...history];
        setHistory(updatedHistory);
        localStorage.setItem('wellnessHistory', JSON.stringify(updatedHistory));
        setSubmitted(true);
        // Note: We don't clear mood/feedback here so the success summary is visible.
        // They get cleared in handleReset.
    };

    const handleReset = () => {
        setMood(null);
        setFeedback('');
        setSuggestion(null);
        setSubmitted(false);
    };


    return (
        <div className="wellness-container fade-in">
            {submitted ? (
                <div className="wellness-success">
                    <div className="success-icon">🌈</div>
                    <h2 className="success-title">Thank you for sharing! 💖</h2>
                    <p className="success-msg">
                        You said you felt <strong>{mood.emoji} {mood.label}</strong> today.
                        {feedback && <span> You wrote: "<em>{feedback}</em>"</span>}
                    </p>
                    <p className="success-reminder">Remember: every feeling is valid. You're doing amazing! ⭐</p>
                    <button className="wellness-btn" onClick={handleReset}>Share Again</button>
                </div>
            ) : (
                <>
                    <h1 className="wellness-title">How are you feeling today? 💖</h1>

                    <div className="mood-grid">
                        {moods.map((m) => (
                            <button
                                key={m.label}
                                className={`mood-button ${mood === m ? 'selected' : ''}`}
                                onClick={() => handleMoodSelect(m)}
                                style={{ backgroundColor: mood === m ? m.color + '33' : 'rgba(255,255,255,0.06)' }}
                                aria-label={m.label}
                            >
                                <span className="mood-emoji">{m.emoji}</span>
                                <span className="mood-label">{m.label}</span>
                            </button>
                        ))}
                    </div>

                    {mood && (
                        <div className="suggestion-box fade-in">
                            <h3>Here's a thought for you:</h3>
                            <p className="suggestion-text">{suggestion}</p>
                        </div>
                    )}

                    <div className="feedback-section">
                        <label htmlFor="day-feedback">Tell us more about your day (optional):</label>
                        <textarea
                            id="day-feedback"
                            value={feedback}
                            onChange={handleFeedbackChange}
                            placeholder="Today I played with..."
                            rows="4"
                        />
                    </div>

                    <button
                        className={`wellness-btn ${!mood ? 'disabled' : ''}`}
                        onClick={handleSubmit}
                        disabled={!mood}
                    >
                        ✅ Submit My Feelings
                    </button>
                </>
            )}

            {/* Wellness History Section */}
            {history.length > 0 && (
                <div className="history-section fade-in">
                    <h2 className="history-title">Your Wellness Journey 🌟</h2>
                    <div className="history-list">
                        {history.map((item) => (
                            <div key={item.id} className="history-item">
                                <div className="history-header">
                                    <span className="history-date">{item.date} at {item.time}</span>
                                    <span className="history-mood">{item.moodEmoji} {item.mood}</span>
                                </div>
                                {item.feedback && (
                                    <p className="history-feedback">"{item.feedback}"</p>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}

export default WellnessCheck;
