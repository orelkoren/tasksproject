import React, { useState } from 'react';

// TaskItem component: Represents a single task
function TaskItem({ task, onToggleTask, onDeleteTask, onEditTask }) {
    const [isEditing, setIsEditing] = useState(false);
    const [editText, setEditText] = useState(task.text);

    const startEditing = () => {
        setEditText(task.text);
        setIsEditing(true);
    };

    const saveEdit = () => {
        const trimmed = editText.trim();
        if (trimmed.length === 0) {
            // If empty, don't save and revert
            setEditText(task.text);
            setIsEditing(false);
            return;
        }
        onEditTask(task.id, trimmed);
        setIsEditing(false);
    };

    return (
        <li>
            <input
                type="checkbox"
                checked={task.isCompleted}
                onChange={() => onToggleTask(task.id)}
            />

            {isEditing ? (
                <input
                    type="text"
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                    style={{ marginLeft: '8px' }}
                />
            ) : (
                <span style={{ textDecoration: task.isCompleted ? 'line-through' : 'none', marginLeft: '8px' }}>
                    {task.text}
                </span>
            )}

            <button onClick={() => onDeleteTask(task.id)} style={{ marginLeft: '10px' }}>Delete</button>

            {isEditing ? (
                <button onClick={saveEdit} style={{ marginLeft: '6px' }}>Save</button>
            ) : (
                <button onClick={startEditing} style={{ marginLeft: '6px' }}>Edit</button>
            )}
        </li>
    );
}

export default TaskItem;
