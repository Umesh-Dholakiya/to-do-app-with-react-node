import React, { useState, useEffect } from 'react';
import './App.css';

const App = () => {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editingText, setEditingText] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // API base URL - change this when deploying
  const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api/todos';

  // Fetch todos from the backend
  const fetchTodos = async () => {
    try {
      setLoading(true);
      const response = await fetch(API_URL);
      const data = await response.json();
      
      if (data.success) {
        setTodos(data.data);
        setError('');
      } else {
        setError('Failed to fetch todos');
      }
    } catch (err) {
      console.error('Error fetching todos:', err);
      setError('Error connecting to server');
    } finally {
      setLoading(false);
    }
  };

  // Load todos when component mounts
  useEffect(() => {
    fetchTodos();
  }, []);

  // Create a new todo
  const addTodo = async (e) => {
    e.preventDefault();
    
    if (!title.trim()) {
      setError('Title cannot be empty');
      return;
    }

    try {
      setLoading(true);
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ title: title.trim() }),
      });

      const data = await response.json();

      if (data.success) {
        setTodos([data.data, ...todos]); // Add new todo to the beginning
        setTitle('');
        setError('');
      } else {
        setError(data.message || 'Failed to add todo');
      }
    } catch (err) {
      console.error('Error adding todo:', err);
      setError('Error connecting to server');
    } finally {
      setLoading(false);
    }
  };

  // Update a todo
  const updateTodo = async (id, updatedData) => {
    try {
      setLoading(true);
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(updatedData),
      });

      const data = await response.json();

      if (data.success) {
        setTodos(todos.map(todo => 
          todo._id === id ? { ...todo, ...updatedData } : todo
        ));
        setEditingId(null);
        setError('');
      } else {
        setError(data.message || 'Failed to update todo');
      }
    } catch (err) {
      console.error('Error updating todo:', err);
      setError('Error connecting to server');
    } finally {
      setLoading(false);
    }
  };

  // Delete a todo
  const deleteTodo = async (id) => {
    if (window.confirm('Are you sure you want to delete this todo?')) {
      try {
        setLoading(true);
        const response = await fetch(`${API_URL}/${id}`, {
          method: 'DELETE',
        });

        const data = await response.json();

        if (data.success) {
          setTodos(todos.filter(todo => todo._id !== id));
          setError('');
        } else {
          setError(data.message || 'Failed to delete todo');
        }
      } catch (err) {
        console.error('Error deleting todo:', err);
        setError('Error connecting to server');
      } finally {
        setLoading(false);
      }
    }
  };

  // Toggle todo completion status
  const toggleCompletion = async (id) => {
    const todo = todos.find(t => t._id === id);
    await updateTodo(id, { completed: !todo.completed });
  };

  // Start editing a todo
  const startEditing = (id, currentTitle) => {
    setEditingId(id);
    setEditingText(currentTitle);
  };

  // Save edited todo
  const saveEdit = (id) => {
    if (!editingText.trim()) {
      setError('Title cannot be empty');
      return;
    }
    updateTodo(id, { title: editingText.trim() });
  };

  return (
    <div className="app">
      <div className="container">
        <header className="header">
          <h1>To-Do List</h1>
          <p>Manage your tasks efficiently</p>
        </header>

        {error && <div className="error-message">{error}</div>}

        <form className="add-todo-form" onSubmit={addTodo}>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Add a new task..."
            disabled={loading}
          />
          <button type="submit" disabled={loading}>
            {loading ? 'Adding...' : 'Add'}
          </button>
        </form>

        {loading && <div className="loading">Loading...</div>}

        <div className="todos-container">
          {todos.length === 0 ? (
            <div className="empty-state">
              {loading ? 'Loading todos...' : 'No todos yet. Add one above!'}
            </div>
          ) : (
            <ul className="todos-list">
              {todos.map((todo) => (
                <li key={todo._id} className={`todo-item ${todo.completed ? 'completed' : ''}`}>
                  {editingId === todo._id ? (
                    <div className="edit-form">
                      <input
                        type="text"
                        value={editingText}
                        onChange={(e) => setEditingText(e.target.value)}
                        className="edit-input"
                        autoFocus
                      />
                      <button onClick={() => saveEdit(todo._id)} className="save-btn">
                        Save
                      </button>
                      <button 
                        onClick={() => setEditingId(null)} 
                        className="cancel-btn"
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <div className="todo-content">
                      <div className="todo-text" onClick={() => toggleCompletion(todo._id)}>
                        {todo.title}
                      </div>
                      <div className="todo-actions">
                        <button 
                          onClick={() => startEditing(todo._id, todo.title)}
                          className="edit-btn"
                        >
                          Edit
                        </button>
                        <button 
                          onClick={() => deleteTodo(todo._id)}
                          className="delete-btn"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};

export default App;