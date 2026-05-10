import { useState } from 'react';

const TodoItem = ({ todo, toggleComplete, deleteTodo, editTodo }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleSave = () => {
    if (editText.trim() === '') return;
    editTodo(todo.id, editText);
    setIsEditing(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleSave();
    }
  };

  return (
    <div className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      <div className="todo-content">
        <input
          type="checkbox"
          className="checkbox"
          checked={todo.completed}
          onChange={() => toggleComplete(todo.id)}
        />
        {isEditing ? (
          <input
            type="text"
            className="edit-input"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            onKeyDown={handleKeyDown}
            autoFocus
          />
        ) : (
          <span className="todo-text">{todo.text}</span>
        )}
      </div>

      <div className="todo-actions">
        {isEditing ? (
          <button className="action-btn save-btn" onClick={handleSave} title="Save">
            ✓
          </button>
        ) : (
          <>
            <button className="action-btn edit-btn" onClick={handleEdit} title="Edit">
              ✎
            </button>
            <button className="action-btn delete-btn" onClick={() => deleteTodo(todo.id)} title="Delete">
              🗑️
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default TodoItem;
