import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import './App.css';
import Header from './components/Header';
import TaskList from './components/TaskList';
import TaskDetail from './components/TaskDetail';
import ProgressTracker from './components/ProgressTracker';
import StoryCreator from './components/StoryCreator';
import WellnessCheck from './components/WellnessCheck';
import MathLearning from './components/MathLearning';
import { tasks } from './data/tasks';

function App() {
  const [selectedTask, setSelectedTask] = useState(null);
  const [completedTasks, setCompletedTasks] = useState([]);

  const handleTaskSelect = (task) => {
    setSelectedTask(task);
  };

  const handleBackToList = () => {
    setSelectedTask(null);
  };

  const handleTaskComplete = (taskId) => {
    if (!completedTasks.includes(taskId)) {
      setCompletedTasks([...completedTasks, taskId]);
    }
  };

  return (
    <div className="App">
      <Header />
      <Routes>
        <Route path="/" element={
          <>
            <ProgressTracker
              total={tasks.length}
              completed={completedTasks.length}
            />
            {selectedTask ? (
              <TaskDetail
                task={selectedTask}
                onBack={handleBackToList}
                onComplete={handleTaskComplete}
                isCompleted={completedTasks.includes(selectedTask.id)}
              />
            ) : (
              <TaskList
                tasks={tasks}
                onTaskSelect={handleTaskSelect}
                completedTasks={completedTasks}
              />
            )}
          </>
        } />
        <Route path="/create" element={<StoryCreator />} />
        <Route path="/wellness" element={<WellnessCheck />} />
        <Route path="/math-game" element={<MathLearning />} />
      </Routes>
    </div>
  );
}


export default App;