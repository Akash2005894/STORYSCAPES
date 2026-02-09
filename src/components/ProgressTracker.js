import React from 'react';
import './ProgressTracker.css';

function ProgressTracker({ total, completed }) {
  const percentage = Math.round((completed / total) * 100);

  return (
    <div className="progress-tracker">
      <div className="progress-info">
        <span className="progress-text">Your Progress:  {completed} / {total} tasks</span>
        <span className="progress-percentage">{percentage}%</span>
      </div>
      <div className="progress-bar">
        <div 
          className="progress-fill" 
          style={{ width: `${percentage}%` }}
        >
          {percentage > 10 && <span className="progress-emoji">🌟</span>}
        </div>
      </div>
    </div>
  );
}

export default ProgressTracker;