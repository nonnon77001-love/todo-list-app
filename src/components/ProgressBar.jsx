import './ProgressBar.css'

export default function ProgressBar({ done, total, percent }) {
  return (
    <div className="progress">
      <div className="progress__meta">
        <span className="progress__label">진행률</span>
        <span className="progress__count">
          {done}/{total} 완료 · {percent}%
        </span>
      </div>
      <div
        className="progress__track"
        role="progressbar"
        aria-valuenow={percent}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div className="progress__fill" style={{ width: `${percent}%` }} />
      </div>
    </div>
  )
}
