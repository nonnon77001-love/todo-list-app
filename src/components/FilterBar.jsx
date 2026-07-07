import { FILTERS } from '../utils/constants'
import './FilterBar.css'

export default function FilterBar({ query, onQueryChange, filter, onFilterChange }) {
  return (
    <div className="filter-bar">
      <div className="filter-bar__search">
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="11" cy="11" r="7" />
          <line x1="21" y1="21" x2="16.5" y2="16.5" />
        </svg>
        <input
          type="text"
          placeholder="할 일 검색"
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          aria-label="할 일 검색"
        />
      </div>
      <div className="filter-bar__tabs" role="tablist" aria-label="필터">
        {FILTERS.map((f) => (
          <button
            key={f.value}
            type="button"
            role="tab"
            aria-selected={filter === f.value}
            className={`filter-bar__tab ${filter === f.value ? 'is-active' : ''}`}
            onClick={() => onFilterChange(f.value)}
          >
            {f.label}
          </button>
        ))}
      </div>
    </div>
  )
}
