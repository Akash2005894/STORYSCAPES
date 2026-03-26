import React, { useState } from 'react';
import SimpleMessage from './SimpleMessage';
import HelpSection from './HelpSection';

// TOPIC: Function Component & State Management (Hooks)
function StoryCreator({ onSave }) {
    // TOPIC: Hooks (useState)
    const [formData, setFormData] = useState({
        title: '',
        genre: 'fantasy',
        content: ''
    });

    const [submissionStatus, setSubmissionStatus] = useState(null);

    // TOPIC: Event Handling (Form Input)
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prevData => ({
            ...prevData,
            [name]: value
        }));
    };

    // TOPIC: Forms (Submit)
    const handleSubmit = (e) => {
        e.preventDefault(); // Prevent default form submission behavior

        // Simulate saving data
        console.log('Story Submitted:', formData);

        // Call the onSave prop if provided
        if (onSave) {
            onSave(formData);
        }

        // Show success message
        setSubmissionStatus('success');

        // Clear form after delay
        setTimeout(() => {
            setSubmissionStatus(null);
            setFormData({ title: '', genre: 'fantasy', content: '' });
        }, 3000);
    };

    return (
        <div className="story-creator-container" style={{ maxWidth: '600px', margin: '0 auto', padding: '20px' }}>
            <h1>Create Your Own Story</h1>

            {/* TOPIC: Forms */}
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>

                <div className="form-group">
                    <label htmlFor="title" style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Story Title:</label>
                    <input
                        type="text"
                        id="title"
                        name="title"
                        value={formData.title}
                        onChange={handleChange}
                        required
                        style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }}
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="genre" style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Genre:</label>
                    <select
                        id="genre"
                        name="genre"
                        value={formData.genre}
                        onChange={handleChange}
                        style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }}
                    >
                        <option value="fantasy">Fantasy</option>
                        <option value="sci-fi">Sci-Fi</option>
                        <option value="adventure">Adventure</option>
                        <option value="mystery">Mystery</option>
                    </select>
                </div>

                <div className="form-group">
                    <label htmlFor="content" style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Story Content:</label>
                    <textarea
                        id="content"
                        name="content"
                        value={formData.content}
                        onChange={handleChange}
                        rows="6"
                        required
                        style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ccc', resize: 'vertical' }}
                    />
                </div>

                <button
                    type="submit"
                    style={{
                        padding: '10px 20px',
                        backgroundColor: '#4f46e5',
                        color: 'white',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: 'pointer',
                        fontSize: '16px'
                    }}
                >
                    Publish Story
                </button>
            </form>

            {/* TOPIC: Conditional Rendering & Props */}
            {submissionStatus && (
                <div style={{ marginTop: '20px' }}>
                    <SimpleMessage message="Story published successfully!" type="success" />
                </div>
            )}

            {/* Usage of Class Component */}
            <HelpSection />
        </div>
    );
}

export default StoryCreator;
