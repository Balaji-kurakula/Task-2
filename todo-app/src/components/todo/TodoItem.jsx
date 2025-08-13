import React, { useState } from 'react';
import { Check, X, Edit3, Trash2, Save } from 'lucide-react';

const TodoItem = ({ todo, onUpdate, onDelete }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);
  const [isLoading, setIsLoading] = useState(false);

  const handleToggleComplete = async () => {
    setIsLoading(true);
    try {
      await onUpdate(todo.id, { completed: !todo.completed });
    } catch (error) {
      console.error('Error updating todo:', error);
    }
    setIsLoading(false);
  };

  const handleEdit = () => {
    setIsEditing(true);
    setEditText(todo.text);
  };

  const handleSave = async () => {
    if (editText.trim() === '') {
      setEditText(todo.text);
      setIsEditing(false);
      return;
    }

    if (editText.trim() === todo.text) {
      setIsEditing(false);
      return;
    }

    setIsLoading(true);
    try {
      await onUpdate(todo.id, { text: editText.trim() });
      setIsEditing(false);
    } catch (error) {
      console.error('Error updating todo:', error);
      setEditText(todo.text);
    }
    setIsLoading(false);
  };

  const handleCancel = () => {
    setEditText(todo.text);
    setIsEditing(false);
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this todo?')) {
      setIsLoading(true);
      try {
        await onDelete(todo.id);
      } catch (error) {
        console.error('Error deleting todo:', error);
      }
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSave();
    } else if (e.key === 'Escape') {
      handleCancel();
    }
  };

  return (
    <div className={`todo-item ${todo.completed ? 'completed' : ''} ${isLoading ? 'loading' : ''}`}>
      <div className="todo-content">
        <button
          className={`todo-checkbox ${todo.completed ? 'checked' : ''}`}
          onClick={handleToggleComplete}
          disabled={isLoading || isEditing}
          aria-label={todo.completed ? 'Mark as incomplete' : 'Mark as complete'}
        >
          {todo.completed && <Check size={16} />}
        </button>

        {isEditing ? (
          <input
            type="text"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            onKeyDown={handleKeyPress}
            className="todo-edit-input"
            disabled={isLoading}
            autoFocus
          />
        ) : (
          <span className={`todo-text ${todo.completed ? 'completed-text' : ''}`}>
            {todo.text}
          </span>
        )}
      </div>

      <div className="todo-actions">
        {isEditing ? (
          <>
            <button
              onClick={handleSave}
              className="todo-action-btn save-btn"
              disabled={isLoading}
              aria-label="Save changes"
            >
              <Save size={16} />
            </button>
            <button
              onClick={handleCancel}
              className="todo-action-btn cancel-btn"
              disabled={isLoading}
              aria-label="Cancel editing"
            >
              <X size={16} />
            </button>
          </>
        ) : (
          <>
            <button
              onClick={handleEdit}
              className="todo-action-btn edit-btn"
              disabled={isLoading}
              aria-label="Edit todo"
            >
              <Edit3 size={16} />
            </button>
            <button
              onClick={handleDelete}
              className="todo-action-btn delete-btn"
              disabled={isLoading}
              aria-label="Delete todo"
            >
              <Trash2 size={16} />
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default TodoItem;