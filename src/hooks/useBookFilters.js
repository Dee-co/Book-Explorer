import { useCallback, useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { DEFAULT_FILTERS, parseFilters, toSearchParams } from '../lib/filters'
export function useBookFilters() {
  const [searchParams, setSearchParams] = useSearchParams()
  const filters = useMemo(() => parseFilters(searchParams), [searchParams])
  const updateFilters = useCallback(
    (changes, options) => {
      setSearchParams(
        (prev) => toSearchParams({ ...parseFilters(prev), page: 1, ...changes }),
        options,
      )
    },
    [setSearchParams],
  )
  const resetFilters = useCallback(() => {
    setSearchParams(toSearchParams(DEFAULT_FILTERS))
  }, [setSearchParams])
  const hasActiveFilters =
    filters.search !== DEFAULT_FILTERS.search ||
    filters.languages !== DEFAULT_FILTERS.languages ||
    filters.topic !== DEFAULT_FILTERS.topic ||
    filters.sort !== DEFAULT_FILTERS.sort
  return { filters, updateFilters, resetFilters, hasActiveFilters }
}
