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
import MathHub from './components/MathHub';
import ShapeAdventure from './components/ShapeAdventure';
import ShapeBuilders from './components/ShapeBuilders';
import FractionLearning from './components/FractionLearning';
import FruitCounting from './components/FruitCounting';
import StoryGame from './components/StoryGame';
import TaskCalendar from './components/TaskCalendar';
import { tasks } from './data/tasks';

// Helper: returns today's date as "YYYY-MM-DD"
const getTodayKey = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};

// Save completed count for today to localStorage
const saveTodayCalendar = (completedCount) => {
  const saved = JSON.parse(localStorage.getItem('taskCalendar') || '{}');
  saved[getTodayKey()] = { completed: completedCount };
  localStorage.setItem('taskCalendar', JSON.stringify(saved));
};

function App() {
  const [selectedTask, setSelectedTask] = useState(null);
  const [completedTasks, setCompletedTasks] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('completedTasks') || '[]');
    } catch { return []; }
  });
  const [stories, setStories] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('publishedStories') || '[]');
    } catch { return []; }
  });

  // Daily Reset Logic: Check if the date has changed since last visit
  React.useEffect(() => {
    const today = getTodayKey();
    const lastDate = localStorage.getItem('lastResetDate');

    if (lastDate !== today) {
      // It's a new day! Reset tasks
      setCompletedTasks([]);
      localStorage.setItem('completedTasks', JSON.stringify([]));
      localStorage.setItem('lastResetDate', today);
    }
  }, []);


  const handleTaskSelect = (task) => {
    setSelectedTask(task);
  };

  const handleBackToList = () => {
    setSelectedTask(null);
  };

  const handleTaskComplete = (taskId) => {
    if (!completedTasks.includes(taskId)) {
      const updated = [...completedTasks, taskId];
      setCompletedTasks(updated);
      localStorage.setItem('completedTasks', JSON.stringify(updated));
      // Update calendar entry for today
      saveTodayCalendar(updated.length);
    }
  };

  const handleSaveStory = (newStory) => {
    const updated = [...stories, { ...newStory, publishedAt: new Date().toLocaleString() }];
    setStories(updated);
    localStorage.setItem('publishedStories', JSON.stringify(updated));
  };

  const handleDeleteStory = (indexToDelete) => {
    const updated = stories.filter((_, i) => i !== indexToDelete);
    setStories(updated);
    localStorage.setItem('publishedStories', JSON.stringify(updated));
  };


  return (
    <div className="App">
      <Header onHomeClick={handleBackToList} />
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
              <>
                <TaskList
                  tasks={tasks}
                  onTaskSelect={handleTaskSelect}
                  completedTasks={completedTasks}
                />
                <TaskCalendar totalTasks={tasks.length} />
              </>
            )}
          </>
        } />
        <Route path="/create" element={<StoryCreator onSave={handleSaveStory} />} />
        <Route path="/wellness" element={<WellnessCheck />} />
        <Route path="/math" element={<MathHub />} />
        <Route path="/math/shapes-2d" element={<ShapeAdventure />} />
        <Route path="/math/shapes-3d" element={<ShapeBuilders />} />
        <Route path="/math/fractions" element={<FractionLearning />} />
        <Route path="/math/counting" element={<FruitCounting />} />
        <Route path="/math-game" element={<MathLearning />} />
        <Route path="/story-game" element={<StoryGame stories={stories} onDelete={handleDeleteStory} />} />

      </Routes>
    </div>
  );
}

export default App;