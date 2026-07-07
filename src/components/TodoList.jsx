import TodoItem from './TodoItem'
import './TodoList.css'

export default function TodoList({ todos, onToggle, onUpdate, onDelete, hasAny }) {
  if (todos.length === 0) {
    return (
      <div className="todo-empty">
        <p>{hasAny ? '조건에 맞는 할 일이 없습니다.' : '아직 할 일이 없습니다. 추가해보세요!'}</p>
      </div>
    )
  }

  return (
    <ul className="todo-list">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onUpdate={onUpdate}
          onDelete={onDelete}
        />
      ))}
    </ul>
  )
}
