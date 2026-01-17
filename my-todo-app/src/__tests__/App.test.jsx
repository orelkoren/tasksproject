import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import App from '../App';

describe('App Component', () => {
    test('renders Task Manager Application title', () => {
        render(<App />);
        const titleElement = screen.getByText(/My Task Manager/i);
        expect(titleElement).toBeInTheDocument();
    });

    test('can add a new task', () => {
        render(<App />);
        const inputElement = screen.getByPlaceholderText(/Enter a new task/i);
        const addButton = screen.getByText(/Add Task/i);

        fireEvent.change(inputElement, { target: { value: 'New Task' } });
        fireEvent.click(addButton);

        const taskElement = screen.getByText(/New Task/i);
        expect(taskElement).toBeInTheDocument();
    });

    test('can toggle task completion', () => {
        render(<App />);
        const inputElement = screen.getByPlaceholderText(/Enter a new task/i);
        const addButton = screen.getByText(/Add Task/i);

        fireEvent.change(inputElement, { target: { value: 'New Task' } });
        fireEvent.click(addButton);

        const checkbox = screen.getByRole('checkbox');
        fireEvent.click(checkbox);

        expect(checkbox).toBeChecked();
    });

    test('can delete a task', () => {
        render(<App />);
        const inputElement = screen.getByPlaceholderText(/Enter a new task/i);
        const addButton = screen.getByText(/Add Task/i);

        fireEvent.change(inputElement, { target: { value: 'New Task' } });
        fireEvent.click(addButton);

        const deleteButton = screen.getByText(/Delete/i);
        fireEvent.click(deleteButton);

        const taskElement = screen.queryByText(/New Task/i);
        expect(taskElement).not.toBeInTheDocument();
    });
});
