import React from 'react';

// FilterControls component: Provides buttons to filter tasks
function FilterControls({ currentFilter, onChangeFilter }) {
    const filters = ['All', 'Active', 'Completed'];

    return (
        <div>
            {filters.map((filter) => (
                <button
                    key={filter}
                    onClick={() => onChangeFilter(filter)}
                    style={{ fontWeight: currentFilter === filter ? 'bold' : 'normal' }}
                >
                    {filter}
                </button>
            ))}
        </div>
    );
}

export default FilterControls;
