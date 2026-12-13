import axios from 'axios'
import { useCallback, useEffect, useState } from 'react'
const MAX_CACHE_SIZE = 50
const cache = new Map()
const api = axios.create({ timeout: 30_000 })
export function useBooks(url) {
  const [retryCount, setRetryCount] = useState(0)
  const [state, setState] = useState({
    key: null,
    data: null,
    error: null,
  })
  const requestKey = `${retryCount}:${url}`
  useEffect(() => {
    const controller = new AbortController()
    async function load() {
      const cached = cache.get(url)
      if (cached) {
        setState({ key: requestKey, data: cached, error: null })
        return
      }
      try {
        const { data } = await api.get(url, { signal: controller.signal })
        if (controller.signal.aborted) return
        if (cache.size >= MAX_CACHE_SIZE) {
          cache.delete(cache.keys().next().value)
        }
        cache.set(url, data)
        setState({ key: requestKey, data, error: null })
      } catch (err) {
        if (controller.signal.aborted) return

        setState((prev) => ({
          key: requestKey,
          data: prev.data,
          error: {
            status: err.response?.status,
            message: err.response?.status === 503
              ? 'Gutendex server is temporarily unavailable (503). Please try again.'
              : 'Could not load books. Check your connection and try again.',
          },
        }))
      }
    }
    load()
    return () => controller.abort()
  }, [url, requestKey])
  const isLoading = state.key !== requestKey
  const retry = useCallback(() => setRetryCount((n) => n + 1), [])
  return {
    data: state.data,
    error: isLoading ? null : state.error,
    isLoading,
    retry,
  }
}
