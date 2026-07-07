import { useMemo, useState } from 'react'
import { useLocalStorage } from './useLocalStorage'
import { PRIORITY_WEIGHT } from '../utils/constants'

export function useTodos() {
  const [todos, setTodos] = useLocalStorage('todo-items', [])
  const [filter, setFilter] = useState('all')
  const [query, setQuery] = useState('')

  const addTodo = ({ text, category, priority }) => {
    const trimmed = text.trim()
    if (!trimmed) return
    setTodos((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        text: trimmed,
        category,
        priority,
        completed: false,
        createdAt: Date.now(),
      },
    ])
  }

  const updateTodo = (id, changes) => {
    setTodos((prev) => prev.map((todo) => (todo.id === id ? { ...todo, ...changes } : todo)))
  }

  const toggleTodo = (id) => {
    setTodos((prev) =>
      prev.map((todo) => (todo.id === id ? { ...todo, completed: !todo.completed } : todo)),
    )
  }

  const deleteTodo = (id) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id))
  }

  const visibleTodos = useMemo(() => {
    const q = query.trim().toLowerCase()

    return todos
      .filter((todo) => {
        if (filter === 'active' && todo.completed) return false
        if (filter === 'completed' && !todo.completed) return false
        if (!q) return true
        return todo.text.toLowerCase().includes(q) || todo.category.toLowerCase().includes(q)
      })
      .sort((a, b) => {
        if (a.completed !== b.completed) return a.completed ? 1 : -1
        if (a.completed) return b.createdAt - a.createdAt
        const weightDiff = PRIORITY_WEIGHT[b.priority] - PRIORITY_WEIGHT[a.priority]
        if (weightDiff !== 0) return weightDiff
        return a.createdAt - b.createdAt
      })
  }, [todos, filter, query])

  const progress = useMemo(() => {
    const total = todos.length
    const done = todos.filter((todo) => todo.completed).length
    return { total, done, percent: total === 0 ? 0 : Math.round((done / total) * 100) }
  }, [todos])

  return {
    todos: visibleTodos,
    allCount: todos.length,
    progress,
    filter,
    setFilter,
    query,
    setQuery,
    addTodo,
    updateTodo,
    toggleTodo,
    deleteTodo,
  }
}
