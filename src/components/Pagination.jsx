import { formatNumber } from "../lib/format";

const BUTTON_CLASS =
  "h-10 min-w-0 flex-1 cursor-pointer rounded-lg bg-cloth px-3 text-xs font-semibold text-white transition-colors hover:bg-cloth/90 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-500 sm:min-w-28 sm:flex-none sm:px-4 sm:text-sm";
export default function Pagination({
  page,
  totalPages,
  hasPrevious,
  hasNext,
  onPageChange,
}) {
  return (
    <nav
      aria-label="Pagination"
      className="mt-8 flex flex-wrap items-center justify-center gap-2 sm:gap-6"
    >
      <button
        type="button"
        className={BUTTON_CLASS}
        disabled={!hasPrevious}
        onClick={() => onPageChange(page - 1)}
      >
        Previous
      </button>

      <span className="order-first w-full text-center text-xs font-medium text-slate-700 sm:order-0 sm:w-auto sm:text-sm">
        Page {formatNumber(page)}
        {totalPages ? ` of ${formatNumber(totalPages)}` : ""}
      </span>

      <button
        type="button"
        className={BUTTON_CLASS}
        disabled={!hasNext}
        onClick={() => onPageChange(page + 1)}
      >
        Next
      </button>
    </nav>
  );
}
