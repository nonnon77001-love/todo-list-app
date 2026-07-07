import Header from './components/Header'
import ProgressBar from './components/ProgressBar'
import TodoForm from './components/TodoForm'
import FilterBar from './components/FilterBar'
import TodoList from './components/TodoList'
import { useTodos } from './hooks/useTodos'
import { useTheme } from './hooks/useTheme'
import './App.css'

function App() {
  const { theme, toggleTheme } = useTheme()
  const {
    todos,
    allCount,
    progress,
    filter,
    setFilter,
    query,
    setQuery,
    addTodo,
    updateTodo,
    toggleTodo,
    deleteTodo,
  } = useTodos()

  return (
    <div className="page">
      <main className="card">
        <Header theme={theme} onToggleTheme={toggleTheme} />
        <ProgressBar done={progress.done} total={progress.total} percent={progress.percent} />
        <TodoForm onAdd={addTodo} />
        <FilterBar query={query} onQueryChange={setQuery} filter={filter} onFilterChange={setFilter} />
        <TodoList
          todos={todos}
          onToggle={toggleTodo}
          onUpdate={updateTodo}
          onDelete={deleteTodo}
          hasAny={allCount > 0}
        />
      </main>
    </div>
  )
}

export default App
