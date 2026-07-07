export const CATEGORIES = ['업무', '개인', '쇼핑', '건강', '기타']

export const PRIORITIES = [
  { value: 'high', label: '높음', weight: 3 },
  { value: 'medium', label: '보통', weight: 2 },
  { value: 'low', label: '낮음', weight: 1 },
]

export const PRIORITY_WEIGHT = Object.fromEntries(
  PRIORITIES.map((p) => [p.value, p.weight]),
)

export const PRIORITY_LABEL = Object.fromEntries(
  PRIORITIES.map((p) => [p.value, p.label]),
)

export const FILTERS = [
  { value: 'all', label: '전체' },
  { value: 'active', label: '미완료' },
  { value: 'completed', label: '완료' },
]
