function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <li className={`todo-item${todo.completed ? ' todo-item--done' : ''}`}>
      <span
        className={`todo-text${todo.completed ? ' completed' : ''}`}
        onClick={() => onToggle(todo.id)}
      >
        {todo.text}
      </span>
      <button className="btn btn-danger" onClick={() => onDelete(todo.id)}>Delete</button>
    </li>
  )
}

export default TodoItem
