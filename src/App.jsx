import { useTodos } from './hooks/useTodos'
import TodoInput from './components/TodoInput'
import TodoList from './components/TodoList'

function App() {
  const { todos, completedCount, totalCount, addTodo, deleteTodo, toggleTodo } = useTodos()

  return (
    <div className="todo-app">
      <h1>Todo App</h1>
      <p className="app-intro">A calm place for your most important tasks.</p>
      <TodoInput onAdd={addTodo} />
      {totalCount > 0 && (
        <div className="progress-info">
          <span className="progress-text">{completedCount} of {totalCount} completed</span>
        </div>
      )}
      <TodoList todos={todos} onToggle={toggleTodo} onDelete={deleteTodo} />
    </div>
  )
}

export default App
