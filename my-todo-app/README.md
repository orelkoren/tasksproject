# Task Manager Application

This is a simple Task Manager Application built using React 19 and Vite. The application allows users to manage their tasks efficiently with features like adding, editing, deleting, and filtering tasks. The application also supports localStorage persistence to save tasks.

## Features
- Add new tasks
- Toggle task completion status
- Edit task text
- Delete tasks
- Filter tasks by "All", "Active", and "Completed"
- Highlight the active filter button
- Display the count of remaining active tasks
- Automatically save tasks to localStorage

## Components
1. **App**: The main component that manages the overall state and renders other components.
2. **TaskInput**: Handles the input field and button for adding new tasks.
3. **TaskList**: Displays the list of tasks and passes individual task data to the TaskItem component.
4. **TaskItem**: Displays individual task details and provides options to toggle completion and delete tasks.
5. **FilterControls**: Provides buttons to filter tasks by their completion status and highlights the active filter.
6. **TaskCounter**: Displays the count of remaining active tasks.

## How to Run the Project
1. Clone the repository.
2. Navigate to the project directory.
3. Install dependencies:
   ```
   npm install
   ```
4. Start the development server:
   ```
   npm run dev
   ```
5. Open your browser and go to `http://localhost:5173` to view the application.

## Notes
- This project uses only built-in React Hooks (useState, useEffect) for state management.
- No external libraries are used for routing or state management.
- The application is built following React 19 standards and best practices.
