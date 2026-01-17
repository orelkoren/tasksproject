# Product Requirements Document (PRD): Task Manager Application

## Overview
The Task Manager Application is a simple, user-friendly tool designed to help users manage their daily tasks efficiently. The application will be built using React 19 and Vite, adhering to modern web development standards and best practices. The project will be developed incrementally to ensure a thorough understanding of the code and its functionality.

## Objectives
- Develop a fully functional Task Manager Application.
- Ensure the application is built using React 19 and Vite.
- Provide a learning experience by building the application step-by-step with clear explanations.

## Technical Constraints
1. **Components**: Use functional components only (no class components).
2. **State Management**: Utilize only built-in React Hooks (`useState`, `useEffect`). No external libraries like Redux or Zustand.
3. **Routing**: Avoid external routing libraries.
4. **Persistence**: Use `localStorage` to save and load tasks.
5. **Architecture**: The application must be divided into at least 4 meaningful components to ensure separation of concerns.

## Functional Requirements
1. **Task Operations**:
   - Add tasks.
   - Toggle completion status of tasks.
   - Edit task text.
   - Delete tasks.
2. **Filtering**:
   - Support "All", "Active", and "Completed" views.
   - Highlight the active filter button.
3. **Persistence**:
   - Automatically save tasks to `localStorage` on changes.
   - Load tasks from `localStorage` on initial render.
4. **Task Counter**:
   - Display the count of remaining active tasks.

## Component Architecture
The application will be divided into the following components:

1. **App**:
   - The root component that manages the overall state and renders child components.
   - Handles the main logic for task management and filtering.

2. **TaskInput**:
   - A component for adding new tasks.
   - Includes an input field and a button to submit tasks.

3. **TaskList**:
   - Displays the list of tasks.
   - Passes individual task data to the `TaskItem` component.

4. **TaskItem**:
   - Represents a single task.
   - Includes functionality to toggle completion, edit, and delete the task.

5. **FilterControls**:
   - Provides buttons to filter tasks by "All", "Active", and "Completed".
   - Highlights the active filter.

6. **TaskCounter**:
   - Displays the count of remaining active tasks.

## State Object for a Single Task
Each task will be represented as an object with the following structure:
```javascript
{
  id: string, // Unique identifier for the task (e.g., generated using crypto.randomUUID() or Date.now())
  text: string, // The text description of the task
  isCompleted: boolean // Indicates whether the task is completed
}
```

## Development Plan
The application will be developed in the following steps:

1. **Step 1**: Define the component architecture and the state object for a single task.
2. **Step 2**: Create the basic `App` component and the `TaskInput` component to add tasks.
3. **Step 3**: Implement the `TaskList` and `TaskItem` components to display tasks and add delete/toggle functionality.
4. **Step 4**: Add filtering logic and the `TaskCounter` component.
5. **Step 5**: Implement `useEffect` hooks for `localStorage` persistence.

## Success Criteria
- The application meets all functional requirements.
- The code is clean, readable, and adheres to React 19 standards.
- The application is built incrementally with clear explanations for each step.
- The user is able to explain the code and its functionality.

## Future Enhancements
- Add drag-and-drop functionality for reordering tasks.
- Implement a dark mode toggle.
- Add due dates and reminders for tasks.
- Enable task sharing via a unique link.

## Conclusion
The Task Manager Application is a practical and educational project that will help users manage their tasks effectively while providing a hands-on learning experience in modern React development.
