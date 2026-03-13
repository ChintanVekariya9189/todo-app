import { useState, useEffect } from 'react';
import { Todo, Status, Priority } from '../types';

export const useTodos = () => {
  const [todos, setTodos] = useState<Todo[]>(() => {
    const saved = localStorage.getItem('todos');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  const addTodo = (todo: Omit<Todo, 'id' | 'createdAt' | 'status'>) => {
    const newTodo: Todo = {
      ...todo,
      id: crypto.randomUUID(),
      status: 'List',
      createdAt: Date.now(),
    };
    setTodos((prev) => [...prev, newTodo]);
  };

  const updateTodo = (id: string, updatedFields: Partial<Omit<Todo, 'id' | 'createdAt'>>) => {
    setTodos((prev) =>
      prev.map((todo) => (todo.id === id ? { ...todo, ...updatedFields } : todo))
    );
  };

  const deleteTodo = (id: string) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };

  const moveTodo = (id: string, newStatus: Status) => {
    setTodos((prev) =>
      prev.map((todo) => {
        if (todo.id !== id) return todo;
        
        // Direct movement from List -> Done is NOT allowed
        if (todo.status === 'List' && newStatus === 'Done') {
          return todo;
        }
        
        return { ...todo, status: newStatus };
      })
    );
  };

  return { todos, addTodo, updateTodo, deleteTodo, moveTodo };
};
