export default function StatusBanner({ title, message, actionLabel, onAction }) {
  return (
    <div
      role="alert"
      className="mb-6 rounded-xl bg-white p-6 text-center shadow-xs ring-1 ring-slate-200"
    >
      <h2 className="font-serif text-lg font-bold text-ink">{title}</h2>
      <p className="mt-1 text-sm text-slate-600">{message}</p>
      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="mt-4 h-10 cursor-pointer rounded-lg bg-cloth px-5 text-sm font-semibold text-white hover:bg-cloth/90"
        >
          {actionLabel}
        </button>
      )}
    </div>
  )
}
