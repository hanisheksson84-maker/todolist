import { useState, useEffect } from 'react'

const STORAGE_KEY = 'todos'

const initialTodos = [
  { id: 19, text: 'Enjoy your favourite beverage', completed: false },
  { id: 3, text: 'Learn even more react', completed: false },
  { id: 13, text: 'Go to the movies', completed: false },
  { id: 8, text: 'Awake and start the day', completed: false },
  { id: 12, text: 'Lift heavy stuff', completed: false },
]

export function useTodos() {
  const [todos, setTodos] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      return saved ? JSON.parse(saved) : initialTodos
    } catch {
      return initialTodos
    }
  })

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos))
  }, [todos])

  function addTodo(text) {
    const trimmedText = text.trim()
    if (!trimmedText) return

    const newTodo = {
      id: Date.now(),
      text: trimmedText,
      completed: false,
    }

    setTodos((prevTodos) => [newTodo, ...prevTodos])
  }

  function deleteTodo(id) {
    setTodos((prevTodos) => prevTodos.filter((todo) => todo.id !== id))
  }

  function toggleTodo(id) {
    setTodos((prevTodos) =>
      prevTodos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    )
  }

  const completedCount = todos.filter((todo) => todo.completed).length
  const totalCount = todos.length

  return {
    todos,
    completedCount,
    totalCount,
    addTodo,
    deleteTodo,
    toggleTodo,
  }
}
