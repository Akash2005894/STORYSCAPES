import React from 'react';

// TOPIC: Stateless Component
// This component has no internal state and simply receives props to display content.
const SimpleMessage = ({ message, type }) => {
    const styles = {
        padding: '10px',
        margin: '10px 0',
        borderRadius: '4px',
        backgroundColor: type === 'success' ? '#d4edda' : '#f8d7da',
        color: type === 'success' ? '#155724' : '#721c24',
        border: `1px solid ${type === 'success' ? '#c3e6cb' : '#f5c6cb'}`
    };

    if (!message) return null;

    return (
        <div style={styles}>
            {message}
        </div>
    );
};

export default SimpleMessage;
