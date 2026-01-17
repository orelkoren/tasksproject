import React, { useState, useEffect } from 'react';
import TaskInput from './components/TaskInput';
import TaskList from './components/TaskList';
import FilterControls from './components/FilterControls';
import TaskCounter from './components/TaskCounter';

// App component: The root component that manages the overall state and renders child components
function App() {
    // Start with an empty array; we'll load saved tasks on mount
    const [tasks, setTasks] = useState([]); // Each task: { id, text, isCompleted }
    const [filter, setFilter] = useState('All'); // State for managing the current filter
    const [isDarkMode, setIsDarkMode] = useState(false); // State for managing dark mode

    // Load tasks from localStorage when the app first mounts
    useEffect(() => {
        try {
            const saved = localStorage.getItem('tasks');
            if (saved) {
                const parsed = JSON.parse(saved);
                // Validate parsed data is an array
                if (Array.isArray(parsed)) {
                    setTasks(parsed);
                } else {
                    setTasks([]);
                }
            } else {
                setTasks([]);
            }
        } catch (e) {
            // If parsing fails, start with an empty list to avoid crashes
            console.error('Failed to load tasks from localStorage', e);
            setTasks([]);
        }
    }, []);

    // Save tasks to localStorage whenever they change
    useEffect(() => {
        try {
            localStorage.setItem('tasks', JSON.stringify(tasks));
        } catch (e) {
            console.error('Failed to save tasks to localStorage', e);
        }
    }, [tasks]);

    const addTask = (text) => {
        setTasks(prev => [...prev, { id: Date.now(), text, isCompleted: false }]);
    };

    const deleteTask = (id) => {
        setTasks(prev => prev.filter(task => task.id !== id));
    };

    const toggleTask = (id) => {
        setTasks(prev => prev.map(task =>
            task.id === id ? { ...task, isCompleted: !task.isCompleted } : task
        ));
    };

    const reorderTasks = (draggedTaskId, targetTaskId) => {
        setTasks(prev => {
            const draggedIndex = prev.findIndex(t => t.id === draggedTaskId);
            const targetIndex = prev.findIndex(t => t.id === targetTaskId);
            if (draggedIndex === -1 || targetIndex === -1) return prev;
            const copy = [...prev];
            const [moved] = copy.splice(draggedIndex, 1);
            copy.splice(targetIndex, 0, moved);
            return copy;
        });
    };

    const filteredTasks = tasks.filter(task => {
        if (filter === 'Active') return !task.isCompleted;
        if (filter === 'Completed') return task.isCompleted;
        return true;
    });

    const activeTaskCount = tasks.filter(task => !task.isCompleted).length;

    useEffect(() => {
        if (isDarkMode) {
            document.body.classList.add('dark-mode');
        } else {
            document.body.classList.remove('dark-mode');
        }
    }, [isDarkMode]);

    const toggleDarkMode = () => {
        setIsDarkMode(prev => !prev);
    };

    // New: edit task text
    const editTask = (id, newText) => {
        setTasks(prev => prev.map(t => t.id === id ? { ...t, text: newText } : t));
    };

    return (
        <div style={{ padding: '40px', fontFamily: 'Arial', maxWidth: '500px', margin: '0 auto' }}>
            <h1>My Task Manager</h1>
            <button onClick={toggleDarkMode} style={{ marginBottom: '20px' }}>
                Toggle Dark Mode
            </button>
            <TaskInput onAddTask={addTask} />

            <FilterControls currentFilter={filter} onChangeFilter={setFilter} />

            <TaskCounter activeCount={activeTaskCount} />

            <TaskList
                tasks={filteredTasks}
                onDeleteTask={deleteTask}
                onToggleTask={toggleTask}
                onReorderTasks={reorderTasks}
                onEditTask={editTask}
            />
        </div>
    );
}

export default App;