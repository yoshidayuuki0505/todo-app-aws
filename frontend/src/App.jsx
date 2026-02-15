import { useState, useEffect } from 'react';
import AddTodo from './components/AddTodo';
import TodoList from './components/TodoList';
import { fetchTodos, createTodo, updateTodo, deleteTodo } from './api';
import './App.css';

function App() {
  const [todos, setTodos] = useState([]);
  const [error, setError] = useState(null);

  const loadTodos = async () => {
    try {
      const data = await fetchTodos();
      setTodos(data);
      setError(null);
    } catch (err) {
      setError('TODOの読み込みに失敗しました');
    }
  };

  useEffect(() => {
    loadTodos();
  }, []);

  const handleAdd = async (title) => {
    try {
      const newTodo = await createTodo(title);
      setTodos([newTodo, ...todos]);
      setError(null);
    } catch (err) {
      setError('TODOの追加に失敗しました');
    }
  };

  const handleToggle = async (id, completed) => {
    try {
      const updated = await updateTodo(id, { completed });
      setTodos(todos.map((t) => (t.id === id ? updated : t)));
      setError(null);
    } catch (err) {
      setError('TODOの更新に失敗しました');
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteTodo(id);
      setTodos(todos.filter((t) => t.id !== id));
      setError(null);
    } catch (err) {
      setError('TODOの削除に失敗しました');
    }
  };

  const completedCount = todos.filter((t) => t.completed).length;

  return (
    <div className="app-wrapper">
      <div className="app">
        <header className="app-header">
          <h1>TODO</h1>
          <p className="app-subtitle">タスクを管理して、生産性を高めよう</p>
        </header>

        {error && (
          <div className="error">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.5"/>
              <path d="M8 4.5v4M8 10.5v.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
            {error}
          </div>
        )}

        <AddTodo onAdd={handleAdd} />

        {todos.length > 0 && (
          <div className="stats">
            <span>{todos.length} 件のタスク</span>
            <span className="stats-divider" />
            <span>{completedCount} 件完了</span>
          </div>
        )}

        <TodoList todos={todos} onToggle={handleToggle} onDelete={handleDelete} />
      </div>
    </div>
  );
}

export default App;
