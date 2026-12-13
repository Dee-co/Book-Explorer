import { useState } from 'react'
import { formatAuthor, formatLanguages, formatNumber } from '../lib/format'
export default function BookCard({ book }) {
  const [imageError, setImageError] = useState(false)
  const coverUrl = book.formats?.['image/jpeg']
  return (
    <article className="flex h-full flex-col gap-3 rounded-xl bg-white p-3 shadow-xs ring-1 ring-slate-200 transition-shadow hover:shadow-md min-[320px]:flex-row sm:gap-4 md:flex-col">
      <div className="aspect-2/3 w-full shrink-0 self-start overflow-hidden rounded-lg bg-slate-100 min-[320px]:w-20 sm:w-24 md:w-full">
        {coverUrl && !imageError ? (
          <img
            src={coverUrl}
            alt={`Cover of ${book.title}`}
            loading="lazy"
            onError={() => setImageError(true)}
            className="size-full object-cover"
          />
        ) : (
          <div className="grid size-full place-items-center bg-cloth/90 p-2 text-center text-xs font-medium text-emerald-50">
            No cover
          </div>
        )}
      </div>

      <div className="flex min-w-0 flex-1 flex-col">
        <h2
          className="line-clamp-2 font-serif text-base leading-snug font-bold wrap-break-word text-ink"
          title={book.title}
        >
          {book.title}
        </h2>
        <p className="mt-1 truncate text-sm text-slate-700" title={formatAuthor(book.authors)}>
          {formatAuthor(book.authors)}
        </p>
        <dl className="mt-auto space-y-1 pt-3 text-xs text-slate-500">
          <div className="flex items-center justify-between gap-2">
            <dt className="sr-only">Languages</dt>
            <dd className="truncate font-medium text-cloth">
              {formatLanguages(book.languages)}
            </dd>
          </div>
          <div className="flex items-center justify-between gap-2">
            <dt className="sr-only">Downloads</dt>
            <dd>{formatNumber(book.download_count)} downloads</dd>
          </div>
        </dl>
      </div>
    </article>
  )
}
