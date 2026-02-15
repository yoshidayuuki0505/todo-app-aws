export default function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <li className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      <label>
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id, !todo.completed)}
        />
        <span className="todo-title">{todo.title}</span>
      </label>
      <button className="delete-btn" onClick={() => onDelete(todo.id)}>
        削除
      </button>
    </li>
  );
}
