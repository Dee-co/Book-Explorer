import { LANGUAGE_OPTIONS, SORT_OPTIONS, TOPIC_OPTIONS } from '../lib/filters'

function SelectField({ label, value, options, onChange, className = '' }) {
  return (
    <label className={`block min-w-0 ${className}`}>
      <span className="mb-1 block text-xs font-medium text-emerald-100">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-9 w-full rounded-lg bg-white px-2.5 text-sm text-ink shadow-xs sm:h-11 sm:px-3"
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  )
}

export default function FilterBar({ filters, onChange }) {
  return (
    <div className="grid grid-cols-1 gap-2 min-[320px]:grid-cols-2 sm:grid-cols-3 sm:gap-3">
      <SelectField
        label="Language"
        value={filters.languages}
        options={LANGUAGE_OPTIONS}
        onChange={(languages) => onChange({ languages })}
      />
      <SelectField
        label="Topic"
        value={filters.topic}
        options={TOPIC_OPTIONS}
        onChange={(topic) => onChange({ topic })}
      />
      <SelectField
        label="Sort"
        value={filters.sort}
        options={SORT_OPTIONS}
        onChange={(sort) => onChange({ sort })}
        className="min-[320px]:col-span-2 sm:col-span-1"
      />
    </div>
  )
}
