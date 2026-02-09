import React from 'react';
import './TaskCard.css';

function TaskCard({ task, onClick, isCompleted }) {
  return (
    <div 
      className={`task-card ${isCompleted ? 'completed' : ''}`}
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyPress={(e) => e.key === 'Enter' && onClick()}
    >
      <div className="task-icon">{task.icon}</div>
      <h3 className="task-title">{task.title}</h3>
      <p className="task-description">{task.shortDescription}</p>
      {isCompleted && (
        <div className="completion-badge">
          <span className="checkmark">✓</span> Completed! 
        </div>
      )}
    </div>
  );
}

export default TaskCard;