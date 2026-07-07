import { useState } from 'react'
import { CATEGORIES, PRIORITIES } from '../utils/constants'
import './TodoForm.css'

export default function TodoForm({ onAdd }) {
  const [text, setText] = useState('')
  const [category, setCategory] = useState(CATEGORIES[0])
  const [priority, setPriority] = useState('medium')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!text.trim()) return
    onAdd({ text, category, priority })
    setText('')
  }

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <input
        type="text"
        className="todo-form__input"
        placeholder="할 일을 입력하세요"
        value={text}
        onChange={(e) => setText(e.target.value)}
        aria-label="할 일 입력"
      />
      <div className="todo-form__row">
        <select
          className="todo-form__select"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          aria-label="카테고리 선택"
        >
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
        <select
          className="todo-form__select"
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
          aria-label="우선순위 선택"
        >
          {PRIORITIES.map((p) => (
            <option key={p.value} value={p.value}>
              {p.label}
            </option>
          ))}
        </select>
        <button type="submit" className="todo-form__submit">
          추가
        </button>
      </div>
    </form>
  )
}
