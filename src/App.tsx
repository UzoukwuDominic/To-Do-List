import { useState, useCallback } from 'react';
import type { Todo, FormData } from './Types';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import type { DragEndEvent } from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import {
  useSortable,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import './index.css';

const App = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [formData, setFormData] = useState<FormData>({ text: '' });
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editText, setEditText] = useState<string>('');

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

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

  const handleDragEnd = useCallback((event: DragEndEvent) => {
    const { active, over } = event;

    if (over && active.id !== over.id) {
      setTodos((items) => {
        const oldIndex = items.findIndex((item) => item.id === active.id);
        const newIndex = items.findIndex((item) => item.id === over.id);

        return arrayMove(items, oldIndex, newIndex);
      });
    }
  }, []);

  return (
    <div className="app-container">
      <h1 className="app-title">To-Do List</h1>
      <form onSubmit={handleSubmit} className="todo-form">
        <textarea
          value={formData.text}
          onChange={(e) => setFormData({ text: e.target.value })}
          placeholder="Add a new todo"
          className="todo-textarea form-textarea"
          rows={3}
        />
        <button type="submit" className="button primary-button">Add Todo</button>
      </form>
      
      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        <SortableContext items={todos} strategy={verticalListSortingStrategy}>
          <ul className="todo-list">
            {todos.map((todo) => (
              <SortableTodoItem
                key={todo.id}
                todo={todo}
                editingId={editingId}
                editText={editText}
                onToggle={handleToggle}
                onDelete={handleDelete}
                onEditStart={handleEditStart}
                onEditSave={handleEditSave}
                onEditCancel={handleEditCancel}
                setEditText={setEditText}
              />
            ))}
          </ul>
        </SortableContext>
      </DndContext>
    </div>
  );
};

// Separate component for sortable todo items
const SortableTodoItem = ({
  todo,
  editingId,
  editText,
  onToggle,
  onDelete,
  onEditStart,
  onEditSave,
  onEditCancel,
  setEditText,
}: {
  todo: Todo;
  editingId: number | null;
  editText: string;
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
  onEditStart: (id: number, text: string) => void;
  onEditSave: () => void;
  onEditCancel: () => void;
  setEditText: (text: string) => void;
}) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: todo.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <li
      ref={setNodeRef}
      style={style}
      className={`todo-item ${isDragging ? 'dragging' : ''}`}
      {...attributes}
      {...listeners}
    >
      <div className="todo-content">
        {editingId === todo.id ? (
          <textarea
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            className="todo-textarea edit-textarea"
            rows={4}
          />
        ) : (
          <div className={`todo-text ${todo.completed ? 'completed' : ''}`}>
            {todo.text}
          </div>
        )}
      </div>
      <div className="todo-actions">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
          className="todo-checkbox"
          aria-label="Toggle complete"
        />
        {editingId === todo.id ? (
          <>
            <button onClick={onEditSave} className="button primary-button">Save</button>
            <button onClick={onEditCancel} className="button secondary-button">Cancel</button>
          </>
        ) : (
          <>
            {!todo.completed && (
              <button
                onClick={() => onEditStart(todo.id, todo.text)}
                className="button secondary-button"
              >
                Edit
              </button>
            )}
            <button
              onClick={() => onDelete(todo.id)}
              className="button delete-button"
            >
              Delete
            </button>
          </>
        )}
      </div>
    </li>
  );
};

export default App;