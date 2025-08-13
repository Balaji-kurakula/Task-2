import React, { useState } from 'react';
import { Plus } from 'lucide-react';

const AddTodo = ({ onAdd }) => {
  const [text, setText] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (text.trim() === '') return;

    setIsLoading(true);
    try {
      await onAdd({ text: text.trim() });
      setText('');
    } catch (error) {
      console.error('Error adding todo:', error);
    }
    setIsLoading(false);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="add-todo-form">
      <div className="add-todo-input-group">
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="What needs to be done?"
          className="add-todo-input"
          disabled={isLoading}
          maxLength={500}
        />
        <button
          type="submit"
          className={`add-todo-btn ${isLoading ? 'loading' : ''}`}
          disabled={isLoading || text.trim() === ''}
          aria-label="Add todo"
        >
          <Plus size={20} />
        </button>
      </div>
    </form>
  );
};

export default AddTodo;