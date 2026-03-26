import React, { useState } from 'react';
import './TaskDetail.css';

function TaskDetail({ task, onBack, onComplete, isCompleted }) {
  const [currentStep, setCurrentStep] = useState(0);
  const [showCelebration, setShowCelebration] = useState(false);

  const handleNextStep = () => {
    if (currentStep < task.steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      handleComplete();
    }
  };

  const handlePrevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleComplete = () => {
    onComplete(task.id);
    setShowCelebration(true);
    setTimeout(() => {
      setShowCelebration(false);
    }, 3000);
  };

  return (
    <div className="task-detail fade-in">
      <button className="back-button thin" onClick={onBack}>
        ← Back to Tasks
      </button>

      <div className="task-detail-stack">
        {/* Task Step Card (Medium Size) */}
        <div className="task-todo-container">
          <div className="task-detail-header-compact">
            <div className="task-detail-icon-small">{task.icon}</div>
            <h2 className="task-detail-title-small">{task.title}</h2>
          </div>

          <div className="steps-container-compact">
            <h3 className="steps-title-small">Step {currentStep + 1} of {task.steps.length}</h3>

            <div className="step-content-stack">
              <div className="step-icon-main">{task.steps[currentStep].icon}</div>
              <p className="step-instruction-bubble">
                <strong>What to do:</strong> {task.steps[currentStep].description}
              </p>

              <div className="step-text-summary">
                <h4 className="step-title-medium">{task.steps[currentStep].title}</h4>
              </div>
            </div>

            <div className="step-navigation">
              <button
                className="nav-button-small"
                onClick={handlePrevStep}
                disabled={currentStep === 0}
              >
                ←
              </button>

              <div className="step-indicators">
                {task.steps.map((_, index) => (
                  <div
                    key={index}
                    className={`step-indicator ${index === currentStep ? 'active' : ''} ${index < currentStep ? 'completed' : ''}`}
                  />
                ))}
              </div>

              <button
                className="nav-button-small primary"
                onClick={handleNextStep}
              >
                {currentStep === task.steps.length - 1 ? '✓' : '→'}
              </button>
            </div>
          </div>
        </div>

        {/* Importance/Disadvantage Card (Small Size - Below) */}
        <div className="task-importance-container">
          <div className="importance-card-small">
            <div className="importance-header-small">
              <span className="importance-icon-small">💡</span>
              <h3 className="importance-title-small">Why does it matter?</h3>
            </div>
            <div className="importance-content-small">
              <p className="importance-text-small">{task.whyItMatters}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Celebration Modal */}
      {showCelebration && (
        <div className="celebration-modal">
          <div className="celebration-content">
            <div className="celebration-icon">🎉</div>
            <h2>Great Job!</h2>
            <p>You completed: {task.title}</p>
            <div className="stars">⭐⭐⭐</div>
          </div>
        </div>
      )}
    </div>
  );
}

export default TaskDetail;