const WEEKDAYS = ['일', '월', '화', '수', '목', '금', '토']

export function formatToday(date = new Date()) {
  const year = date.getFullYear()
  const month = date.getMonth() + 1
  const day = date.getDate()
  const weekday = WEEKDAYS[date.getDay()]
  return `${year}년 ${month}월 ${day}일 (${weekday})`
}
