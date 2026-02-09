import React, { useState } from 'react';
import './WellnessCheck.css';

// TOPIC: Function Component & Hooks (Wellness Check)
function WellnessCheck() {
    const [mood, setMood] = useState(null);
    const [feedback, setFeedback] = useState('');
    const [suggestion, setSuggestion] = useState(null);

    const moods = [
        { emoji: '😄', label: 'Happy', color: '#4ade80', suggestion: "That's wonderful! Keep spreading your joy! Maybe draw a picture of what made you happy? 🎨" },
        { emoji: '😐', label: 'Okay', color: '#facc15', suggestion: "It's okay to feel just okay. How about listening to your favorite song? 🎵" },
        { emoji: '😢', label: 'Sad', color: '#60a5fa', suggestion: "I'm sorry you're feeling sad. A hug from someone you love might help. 🤗" },
        { emoji: '😠', label: 'Angry', color: '#f87171', suggestion: "Take deep breaths. Count to 10 slowly. fast... slow... 🌬️" },
        { emoji: '😴', label: 'Tired', color: '#a78bfa', suggestion: "You might need some rest. A short nap or some quiet time could be great. 💤" }
    ];

    const handleMoodSelect = (selectedMood) => {
        setMood(selectedMood);
        setSuggestion(selectedMood.suggestion);
    };

    const handleFeedbackChange = (e) => {
        setFeedback(e.target.value);
    };

    return (
        <div className="wellness-container fade-in">
            <h1 className="wellness-title">How are you feeling today? 💖</h1>

            <div className="mood-grid">
                {moods.map((m) => (
                    <button
                        key={m.label}
                        className={`mood-button ${mood === m ? 'selected' : ''}`}
                        onClick={() => handleMoodSelect(m)}
                        style={{ backgroundColor: mood === m ? m.color : '#f3f4f6' }}
                        aria-label={m.label}
                    >
                        <span className="mood-emoji">{m.emoji}</span>
                        <span className="mood-label">{m.label}</span>
                    </button>
                ))}
            </div>

            {mood && (
                <div className="suggestion-box fade-in" style={{ borderColor: mood.color }}>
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
        </div>
    );
}

export default WellnessCheck;
