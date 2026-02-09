import React, { Component } from 'react';

// TOPIC: Class Component & State Management (Class-based)
class HelpSection extends Component {
    constructor(props) {
        super(props);
        // Initialize state
        this.state = {
            isOpen: false
        };
    }

    // TOPIC: Event Handling
    toggleHelp = () => {
        this.setState((prevState) => ({
            isOpen: !prevState.isOpen
        }));
    };

    render() {
        const { isOpen } = this.state;

        return (
            <div style={{ marginTop: '20px', border: '1px solid #ddd', borderRadius: '8px', padding: '15px' }}>
                <div
                    onClick={this.toggleHelp}
                    style={{ cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontWeight: 'bold' }}
                >
                    <span>❓ Need Help? (Click to {isOpen ? 'collapse' : 'expand'})</span>
                    <span>{isOpen ? '▲' : '▼'}</span>
                </div>

                {isOpen && (
                    <div style={{ marginTop: '10px', fontSize: '0.9em', color: '#555' }}>
                        <p><strong>Tips for writing a great story:</strong></p>
                        <ul>
                            <li>Start with a catchy title.</li>
                            <li>Describe the setting and characters clearly.</li>
                            <li>Use your imagination! There are no wrong answers.</li>
                        </ul>
                    </div>
                )}
            </div>
        );
    }
}

export default HelpSection;
