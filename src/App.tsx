import { useState, useCallback } from 'react';
import type { Todo, FormData } from './Types';
import './index.css';

const App = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [formData, setFormData] = useState<FormData>({ text: '' });
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editText, setEditText] = useState<string>('');
  const [draggedId, setDraggedId] = useState<number | null>(null);

  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ text: e.target.value });
  }, []);

  const handleSubmit = useCallback(
    (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      if (formData.text.trim() === '') return;
      const newTodo: Todo = {
        id: Date.now(),
        text: formData.text,
        completed: false,
      };
      setTodos((prevTodos) => [...prevTodos, newTodo]);
      setFormData({ text: '' });
    },
    [formData.text]
  );

  const handleToggle = useCallback((id: number) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id && !todo.completed ? { ...todo, completed: !todo.completed } : todo
      )
    );
  }, []);

  const handleDelete = useCallback((id: number) => {
    setTodos((prevTodos) => prevTodos.filter((todo) => todo.id !== id));
  }, []);

  const handleEditStart = useCallback((id: number, currentText: string) => {
    setEditingId(id);
    setEditText(currentText);
  }, []);

  const handleEditChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setEditText(e.target.value);
  }, []);

  const handleEditSave = useCallback(() => {
    if (editingId === null || editText.trim() === '') return;
    setTodos((prevTodos) =>
      prevTodos.map((todo) =>
        todo.id === editingId ? { ...todo, text: editText } : todo
      )
    );
    setEditingId(null);
    setEditText('');
  }, [editingId, editText]);

  const handleEditCancel = useCallback(() => {
    setEditingId(null);
    setEditText('');
  }, []);

  const handleDragStart = useCallback((e: React.DragEvent<HTMLLIElement>, id: number) => {
    setDraggedId(id);
    e.dataTransfer.effectAllowed = 'move';
  }, []);

  const handleDragOver = useCallback((e: React.DragEvent<HTMLLIElement>) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  }, []);

  const handleDrop = useCallback((e: React.DragEvent<HTMLLIElement>, dropId: number) => {
    e.preventDefault();
    if (draggedId === null || draggedId === dropId) return;

    setTodos((prevTodos) => {
      const draggedTodo = prevTodos.find(todo => todo.id === draggedId);
      if (!draggedTodo) return prevTodos;

      const filteredTodos = prevTodos.filter(todo => todo.id !== draggedId);
      const dropIndex = filteredTodos.findIndex(todo => todo.id === dropId);
      
      if (dropIndex === -1) return prevTodos;

      const newTodos = [...filteredTodos];
      newTodos.splice(dropIndex, 0, draggedTodo);
      
      return newTodos;
    });

    setDraggedId(null);
  }, [draggedId]);

  const handleDragEnd = useCallback(() => {
    setDraggedId(null);
  }, []);

  return (
    <div className="app-container">
      <h1 className="app-title">To-Do List</h1>
      <form onSubmit={handleSubmit} className="todo-form">
        <input
          type="text"
          value={formData.text}
          onChange={handleChange}
          placeholder="Add a new todo"
          className="todo-input"
        />
        <button type="submit" className="button primary-button">Add Todo</button>
      </form>
      <ul className="todo-list">
        {todos.map((todo) => (
          <li 
            key={todo.id} 
            className={`todo-item ${draggedId === todo.id ? 'dragging' : ''}`}
            draggable={true}
            onDragStart={(e) => handleDragStart(e, todo.id)}
            onDragOver={handleDragOver}
            onDrop={(e) => handleDrop(e, todo.id)}
            onDragEnd={handleDragEnd}
          >
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => handleToggle(todo.id)}
              className="todo-checkbox"
            />
            {editingId === todo.id ? (
              <>
                <input
                  type="text"
                  value={editText}
                  onChange={handleEditChange}
                  className="todo-input edit-input"
                />
                <button onClick={handleEditSave} className="button primary-button">Save</button>
                <button onClick={handleEditCancel} className="button secondary-button">Cancel</button>
              </>
            ) : (
              <>
                <span className={`todo-text ${todo.completed ? 'completed' : ''}`}>
                  {todo.text}
                </span>
                {!todo.completed && (
                  <button
                    onClick={() => handleEditStart(todo.id, todo.text)}
                    className="button secondary-button"
                  >
                    Edit
                  </button>
                )}
                <button
                  onClick={() => handleDelete(todo.id)}
                  className="button delete-button"
                >
                  Delete
                </button>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default App;