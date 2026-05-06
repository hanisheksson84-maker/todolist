import { useState, useEffect } from 'react'

const STORAGE_KEY = 'todos'

export function useTodos() {
  const [todos, setTodos] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      return saved ? JSON.parse(saved) : []
    } catch {
      return []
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
