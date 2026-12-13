import { useEffect } from 'react'
import BookGrid, { BookGridSkeleton } from './components/BookGrid'
import FilterBar from './components/FilterBar'
import Pagination from './components/Pagination'
import SearchBar from './components/SearchBar'
import StatusBanner from './components/StatusBanner'
import { useBookFilters } from './hooks/useBookFilters'
import { useBooks } from './hooks/useBooks'
import { PAGE_SIZE, buildApiUrl } from './lib/filters'
import { formatNumber } from './lib/format'

export default function App() {
  const { filters, updateFilters, resetFilters, hasActiveFilters } = useBookFilters()
  const apiUrl = buildApiUrl(filters)
  const { data, error, isLoading, retry } = useBooks(apiUrl)
  const books = data?.results ?? []
  const isReady = !isLoading && !error && Boolean(data)
  const isMissingPage = error?.status === 404 && filters.page > 1
  const totalPages = isReady ? Math.ceil(data.count / PAGE_SIZE) : null
  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [apiUrl])
  return (
    <div className="min-h-screen bg-page">
      <header className="sticky top-0 z-20 bg-cloth text-white shadow-md">
        <div className="mx-auto max-w-6xl px-4 py-3 sm:px-6 sm:py-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h1 className="font-serif text-xl font-bold sm:text-3xl">Book Explorer</h1>
              <p className="hidden text-xs text-emerald-100 sm:block sm:text-sm">
                Browse free books from Project Gutenberg
              </p>
            </div>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="cursor-pointer text-xs font-semibold text-brass underline hover:text-white sm:text-sm"
              >
                Clear filters
              </button>
            )}
          </div>

          <div className="mt-3 grid gap-2 sm:mt-4 sm:gap-3 lg:grid-cols-[1.2fr_2fr]">
            <SearchBar
              value={filters.search}
              onSearch={(search) => updateFilters({ search }, { replace: true })}
            />
            <FilterBar filters={filters} onChange={updateFilters} />
          </div>
        </div>
        <div className="h-1 w-full overflow-hidden bg-transparent">
          {isLoading && <div className="h-full w-full bg-brass motion-safe:animate-pulse" />}
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
        <div className="mb-4 flex min-h-6 items-center justify-between text-sm text-slate-600">
          <p aria-live="polite">
            {isLoading && books.length > 0 && 'Updating results…'}
            {isLoading && books.length === 0 && 'Loading books…'}
            {isReady && `${formatNumber(data.count)} ${data.count === 1 ? 'book' : 'books'} found`}
          </p>
        </div>

        {isMissingPage ? (
          <StatusBanner
            title="Page not found"
            message={`There are fewer results than page ${filters.page} requires.`}
            actionLabel="Go to page 1"
            onAction={() => updateFilters({ page: 1 })}
          />
        ) : (
          <>
            {error && (
              <StatusBanner
                title="Unable to load books"
                message={
                  books.length > 0
                    ? `${error.message} Showing your previous results below.`
                    : error.message
                }
                actionLabel="Try again"
                onAction={retry}
              />
            )}

            {isLoading && !data && <BookGridSkeleton />}
            {isReady && books.length === 0 && (
              <StatusBanner
                title="No books found"
                message="Try a different search term or clear your filters."
                actionLabel="Clear filters"
                onAction={resetFilters}
              />
            )}
            {books.length > 0 && <BookGrid books={books} isLoading={isLoading} />}
            {data && (
              <Pagination
                page={filters.page}
                totalPages={totalPages}
                hasPrevious={!isLoading && !error && Boolean(data.previous)}
                hasNext={!isLoading && !error && Boolean(data.next)}
                onPageChange={(page) => updateFilters({ page })}
              />
            )}
          </>
        )}
      </main>
    </div>
  )
}
