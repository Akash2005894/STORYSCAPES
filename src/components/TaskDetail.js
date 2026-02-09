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
      <button className="back-button" onClick={onBack}>
        ← Back to Tasks
      </button>

      <div className="task-detail-header">
        <div className="task-detail-icon">{task.icon}</div>
        <h2 className="task-detail-title">{task.title}</h2>
        <p className="task-detail-description">{task.fullDescription}</p>
      </div>

      {/* Video Section Removed */}

      {/* Steps Section */}
      <div className="steps-container">
        <h3 className="steps-title">Step {currentStep + 1} of {task.steps.length}</h3>
        <div className="step-content">
          <div className="step-icon">{task.steps[currentStep].icon}</div>
          <h4 className="step-title">{task.steps[currentStep].title}</h4>
          <p className="step-description">{task.steps[currentStep].description}</p>
        </div>

        <div className="step-navigation">
          <button
            className="nav-button"
            onClick={handlePrevStep}
            disabled={currentStep === 0}
          >
            ← Previous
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
            className="nav-button primary"
            onClick={handleNextStep}
          >
            {currentStep === task.steps.length - 1 ? 'Complete!  ✓' : 'Next →'}
          </button>
        </div>
      </div>

      {/* Celebration Modal */}
      {showCelebration && (
        <div className="celebration-modal">
          <div className="celebration-content">
            <div className="celebration-icon">🎉</div>
            <h2>Great Job!</h2>
            <p>You completed:  {task.title}</p>
            <div className="stars">⭐⭐⭐</div>
          </div>
        </div>
      )}
    </div>
  );
}

export default TaskDetail;