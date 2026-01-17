import React, { useState } from 'react';
import TaskItem from './TaskItem';

// TaskList component: Displays the list of tasks
function TaskList({ tasks, onToggleTask, onDeleteTask, onReorderTasks, onEditTask }) {
    const [draggedTaskId, setDraggedTaskId] = useState(null);

    const handleDragStart = (e, taskId) => {
        setDraggedTaskId(taskId);
    };

    const handleDragOver = (e) => {
        e.preventDefault();
    };

    const handleDrop = (e, targetTaskId) => {
        e.preventDefault();
        if (draggedTaskId !== null) {
            onReorderTasks(draggedTaskId, targetTaskId);
            setDraggedTaskId(null);
        }
    };

    return (
        <ul>
            {tasks.map((task) => (
                <li
                    key={task.id}
                    draggable
                    onDragStart={(e) => handleDragStart(e, task.id)}
                    onDragOver={handleDragOver}
                    onDrop={(e) => handleDrop(e, task.id)}
                >
                    <TaskItem
                        task={task}
                        onToggleTask={onToggleTask}
                        onDeleteTask={onDeleteTask}
                        onEditTask={onEditTask}
                    />
                </li>
            ))}
        </ul>
    );
}

export default TaskList;
