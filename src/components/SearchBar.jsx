import { useEffect, useRef, useState } from 'react'
import { useDebounce } from '../hooks/useDebounce'

export default function SearchBar({ value, onSearch }) {
  const [text, setText] = useState(value)
  const debouncedText = useDebounce(text, 400)
  const committedRef = useRef(value)
  const onSearchRef = useRef(onSearch)
  useEffect(() => {
    onSearchRef.current = onSearch
  })
  useEffect(() => {
    if (value !== committedRef.current) {
      committedRef.current = value
      setText(value)
    }
  }, [value])
  useEffect(() => {
    const trimmed = debouncedText.trim()
    if (trimmed === committedRef.current) return

    committedRef.current = trimmed
    onSearchRef.current(trimmed)
  }, [debouncedText])

  return (
    <label className="block min-w-0">
      <span className="mb-1 block text-xs font-medium text-emerald-100">
        Search title or author
      </span>
      <input
        type="search"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="e.g. Sherlock Holmes, Austen…"
        className="h-9 w-full rounded-lg bg-white px-3 text-sm text-ink placeholder:text-slate-400 shadow-xs sm:h-11 sm:px-4"
      />
    </label>
  )
}
