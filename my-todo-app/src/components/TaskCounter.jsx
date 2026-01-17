import React from 'react';

// TaskCounter component: Displays the count of remaining active tasks
function TaskCounter({ activeCount }) {
    return (
        <div>
            <p>{activeCount} tasks remaining</p>
        </div>
    );
}

export default TaskCounter;
