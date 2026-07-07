import { useState } from 'react'
import { CATEGORIES, PRIORITIES, PRIORITY_LABEL } from '../utils/constants'
import './TodoItem.css'

export default function TodoItem({ todo, onToggle, onUpdate, onDelete }) {
  const [isEditing, setIsEditing] = useState(false)
  const [draft, setDraft] = useState(todo.text)
  const [draftCategory, setDraftCategory] = useState(todo.category)
  const [draftPriority, setDraftPriority] = useState(todo.priority)

  const startEdit = () => {
    setDraft(todo.text)
    setDraftCategory(todo.category)
    setDraftPriority(todo.priority)
    setIsEditing(true)
  }

  const saveEdit = (e) => {
    e.preventDefault()
    if (!draft.trim()) return
    onUpdate(todo.id, { text: draft.trim(), category: draftCategory, priority: draftPriority })
    setIsEditing(false)
  }

  if (isEditing) {
    return (
      <form className="todo-item todo-item--editing" onSubmit={saveEdit}>
        <input
          type="text"
          className="todo-item__edit-input"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          autoFocus
        />
        <div className="todo-item__edit-row">
          <select value={draftCategory} onChange={(e) => setDraftCategory(e.target.value)}>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          <select value={draftPriority} onChange={(e) => setDraftPriority(e.target.value)}>
            {PRIORITIES.map((p) => (
              <option key={p.value} value={p.value}>
                {p.label}
              </option>
            ))}
          </select>
          <button type="submit" className="todo-item__save">
            저장
          </button>
          <button type="button" className="todo-item__cancel" onClick={() => setIsEditing(false)}>
            취소
          </button>
        </div>
      </form>
    )
  }

  return (
    <li className={`todo-item ${todo.completed ? 'is-completed' : ''}`}>
      <button
        type="button"
        className="todo-item__check"
        onClick={() => onToggle(todo.id)}
        aria-pressed={todo.completed}
        aria-label={todo.completed ? '완료 취소' : '완료 처리'}
      >
        {todo.completed && (
          <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="3">
            <polyline points="4,13 9,18 20,6" />
          </svg>
        )}
      </button>

      <div className="todo-item__body">
        <p className="todo-item__text">{todo.text}</p>
        <div className="todo-item__meta">
          <span className="badge badge--category">{todo.category}</span>
          <span className={`badge badge--priority badge--priority-${todo.priority}`}>
            {PRIORITY_LABEL[todo.priority]}
          </span>
        </div>
      </div>

      <div className="todo-item__actions">
        <button type="button" className="icon-button" onClick={startEdit} aria-label="수정">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 20h9" />
            <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" />
          </svg>
        </button>
        <button
          type="button"
          className="icon-button icon-button--danger"
          onClick={() => onDelete(todo.id)}
          aria-label="삭제"
        >
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="4" y1="7" x2="20" y2="7" />
            <path d="M6 7l1 13a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1l1-13" />
            <path d="M9 7V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v3" />
          </svg>
        </button>
      </div>
    </li>
  )
}
