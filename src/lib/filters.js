export const LANGUAGE_OPTIONS = [
  { value: '', label: 'All languages' },
  { value: 'en', label: 'English' },
  { value: 'fr', label: 'French' },
  { value: 'fi', label: 'Finnish' },
  { value: 'de', label: 'German' },
]
export const TOPIC_OPTIONS = [
  { value: '', label: 'All topics' },
  { value: 'fiction', label: 'Fiction' },
  { value: 'children', label: 'Children' },
  { value: 'science fiction', label: 'Science Fiction' },
  { value: 'poetry', label: 'Poetry' },
]
export const SORT_OPTIONS = [
  { value: 'popular', label: 'Popular' },
  { value: 'ascending', label: 'ID ascending' },
  { value: 'descending', label: 'ID descending' },
]
export const DEFAULT_FILTERS = {
  search: '',
  languages: '',
  topic: '',
  sort: 'popular',
  page: 1,
}
export const PAGE_SIZE = 32
const API_BASE = `${import.meta.env.VITE_API_BASE_URL || '/api/'}books/`
function pickAllowed(options, value, fallback) {
  return options.some((opt) => opt.value === value) ? value : fallback
}
export function parseFilters(params) {
  const rawPage = Number(params.get('page'))
  return {
    search: (params.get('search') ?? '').trim(),
    languages: pickAllowed(LANGUAGE_OPTIONS, params.get('languages'), DEFAULT_FILTERS.languages),
    topic: pickAllowed(TOPIC_OPTIONS, params.get('topic'), DEFAULT_FILTERS.topic),
    sort: pickAllowed(SORT_OPTIONS, params.get('sort'), DEFAULT_FILTERS.sort),
    page: Number.isInteger(rawPage) && rawPage > 0 ? rawPage : DEFAULT_FILTERS.page,
  }
}
export function toSearchParams(filters) {
  const params = new URLSearchParams()
  for (const [key, value] of Object.entries(filters)) {
    if (value !== DEFAULT_FILTERS[key]) {
      params.set(key, String(value))
    }
  }
  return params
}
export function buildApiUrl(filters) {
  const params = toSearchParams(filters)
  const query = params.toString()
  return query ? `${API_BASE}?${query}` : API_BASE
}
