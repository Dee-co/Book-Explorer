import { describe, expect, it } from 'vitest'
import { buildApiUrl, parseFilters, toSearchParams } from './filters'

const parse = (query) => parseFilters(new URLSearchParams(query))

describe('filters', () => {
  it('parses all supported query params', () => {
    expect(parse('search=holmes&languages=en&topic=fiction&sort=popular&page=2')).toEqual({
      search: 'holmes',
      languages: 'en',
      topic: 'fiction',
      sort: 'popular',
      page: 2,
    })
  })

  it('falls back to defaults for invalid values', () => {
    expect(parse('languages=xx&topic=unknown&sort=random&page=-5')).toEqual({
      search: '',
      languages: '',
      topic: '',
      sort: 'popular',
      page: 1,
    })
  })

  it('omits default values from the URL query string', () => {
    expect(toSearchParams(parse('')).toString()).toBe('')
    expect(toSearchParams(parse('sort=popular&page=1')).toString()).toBe('')
  })

  it('builds clean Gutendex API URLs for server-side filtering and sorting', () => {
    expect(buildApiUrl(parse(''))).toBe('/api/books/')
    expect(buildApiUrl(parse('search=sherlock+holmes&languages=en&topic=fiction&page=2'))).toBe(
      '/api/books/?search=sherlock+holmes&languages=en&topic=fiction&page=2',
    )
    expect(buildApiUrl(parse('sort=ascending'))).toBe('/api/books/?sort=ascending')
    expect(buildApiUrl(parse('sort=descending'))).toBe('/api/books/?sort=descending')
  })
})
