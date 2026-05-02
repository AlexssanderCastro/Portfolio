export function localize(value, language) {
  if (!value || typeof value !== 'object') {
    return value ?? ''
  }

  return value[language] ?? value.pt ?? value.en ?? ''
}
