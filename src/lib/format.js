const languageNames = new Intl.DisplayNames(['en'], { type: 'language' })
const numberFormatter = new Intl.NumberFormat('en-US')
export function formatNumber(value = 0) {
  return numberFormatter.format(value)
}
export function formatLanguages(codes = []) {
  if (!codes.length) return 'Unknown'
  return codes
    .map((code) => {
      try {
        return languageNames.of(code)
      } catch {
        return code.toUpperCase()
      }
    })
    .join(', ')
}
export function formatAuthor(authors = []) {
  const name = authors[0]?.name
  if (!name) return 'Unknown author'
  const parts = name.split(', ')
  return parts.length === 2 ? `${parts[1]} ${parts[0]}` : name
}
