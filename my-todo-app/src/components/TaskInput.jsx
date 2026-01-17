import React, { useState } from 'react';

// TaskInput component: A component for adding new tasks
function TaskInput({ onAddTask }) {
    const [taskText, setTaskText] = useState('');

    const handleAddTask = () => {
        if (taskText.trim() !== '') {
            onAddTask(taskText);
            setTaskText('');
        }
    };

    return (
        <div>
            <input
                type="text"
                value={taskText}
                onChange={(e) => setTaskText(e.target.value)}
                placeholder="Enter a new task"
            />
            <button onClick={handleAddTask}>Add Task</button>
        </div>
    );
}

export default TaskInput;
