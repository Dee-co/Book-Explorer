import BookCard from './BookCard'
const GRID_CLASS = 'grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4'
export default function BookGrid({ books, isLoading }) {
  return (
    <ul
      className={`${GRID_CLASS} transition-opacity duration-200 ${isLoading ? 'opacity-50' : 'opacity-100'}`}
      aria-busy={isLoading}
    >
      {books.map((book) => (
        <li key={book.id} className="min-w-0">
          <BookCard book={book} />
        </li>
      ))}
    </ul>
  )
}

export function BookGridSkeleton() {
  return (
    <div role="status" aria-live="polite">
      <span className="sr-only">Loading books…</span>
      <ul className={GRID_CLASS} aria-hidden="true">
        {Array.from({ length: 8 }, (_, index) => (
          <li
            key={index}
            className="flex flex-col gap-3 rounded-xl bg-white p-3 ring-1 ring-slate-200 motion-safe:animate-pulse min-[320px]:flex-row sm:gap-4 md:flex-col"
          >
            <div className="aspect-2/3 w-full shrink-0 rounded-lg bg-slate-200 min-[320px]:w-20 sm:w-24 md:w-full" />
            <div className="flex-1 space-y-2 pt-1">
              <div className="h-4 w-4/5 rounded bg-slate-200" />
              <div className="h-3.5 w-1/2 rounded bg-slate-200" />
              <div className="mt-4 h-3 w-1/3 rounded bg-slate-200" />
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
