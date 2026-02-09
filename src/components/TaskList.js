import React from 'react';
import TaskCard from './TaskCard';
import './TaskList.css';

function TaskList({ tasks, onTaskSelect, completedTasks }) {
  return (
    <div className="task-list-container fade-in">
      <h2 className="task-list-title">Choose Your Daily Task!  🎯</h2>
      <div className="task-grid">
        {tasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            onClick={() => onTaskSelect(task)}
            isCompleted={completedTasks.includes(task.id)}
          />
        ))}
      </div>
    </div>
  );
}

export default TaskList;