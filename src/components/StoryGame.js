import React, { useState } from 'react';
import './StoryGame.css';
import SimpleMessage from './SimpleMessage';

function StoryGame({ stories, onDelete }) {
    const [selectedStory, setSelectedStory] = useState(null);
    const [finishedReading, setFinishedReading] = useState(false);

    const handleReadClick = (story) => {
        setSelectedStory(story);
        setFinishedReading(false);
    };

    const handleBack = () => {
        setSelectedStory(null);
        setFinishedReading(false);
    };

    const handleFinish = () => {
        setFinishedReading(true);
    };

    const handleDeleteClick = (e, index) => {
        e.stopPropagation(); // Prevent card click
        if (window.confirm('Do you really want to remove this story?')) {
            onDelete(index);
        }
    };

    if (selectedStory) {
        return (
            <div className="story-reader-container fade-in">
                <button onClick={handleBack} className="back-btn">← Back to Library</button>

                <article className="story-content-card">
                    <h1 className="story-title-display">{selectedStory.title}</h1>
                    <span className={`genre-tag ${selectedStory.genre}`}>{selectedStory.genre}</span>

                    <div className="story-body">
                        {selectedStory.content.split('\n').map((para, index) => (
                            <p key={index}>{para}</p>
                        ))}
                    </div>

                    {!finishedReading ? (
                        <button onClick={handleFinish} className="finish-btn">
                            I Finished Reading! 🏆
                        </button>
                    ) : (
                        <div className="celebration-area">
                            <SimpleMessage message="Great reading! You earned a star! ⭐" type="success" />
                            <div className="confetti">🎉🎈✨</div>
                        </div>
                    )}
                </article>
            </div>
        );
    }

    return (
        <div className="story-game-container fade-in">
            <header className="story-game-header">
                <h2>My Story Library 📚</h2>
                <p>Read the amazing stories you've created!</p>
            </header>

            {stories.length === 0 ? (
                <div className="empty-state">
                    <p>No stories found yet!</p>
                    <p>Go to "Create Story" to write your first adventure!</p>
                </div>
            ) : (
                <div className="stories-grid">
                    {stories.map((story, index) => (
                        <div key={index} className="story-card" onClick={() => handleReadClick(story)}>
                            <button
                                className="delete-story-btn"
                                onClick={(e) => handleDeleteClick(e, index)}
                                title="Delete Story"
                            >
                                🗑️
                            </button>
                            <div className="story-icon">
                                {story.genre === 'fantasy' ? '🐉' :
                                    story.genre === 'sci-fi' ? '🚀' :
                                        story.genre === 'mystery' ? '🕵️‍♀️' : '⛺'}
                            </div>
                            <h3>{story.title}</h3>
                            <span className="read-link">Read Now →</span>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default StoryGame;
