// Compatibility for root hash bookmarks created before the history-mode migration.
// Keep this limited to existing public catalog/guide routes.
const campaignKeys = new Set(['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'utm_id'])

type BookmarkLocation = Pick<Location, 'pathname' | 'search' | 'hash'>
type BookmarkHistory = Pick<History, 'state' | 'replaceState'>

export function legacyBookmarkTarget(location: BookmarkLocation, guidePaths: readonly string[]): string | null {
  if (location.pathname !== '/' || !location.hash.startsWith('#/')) return null

  const fragment = location.hash.slice(1)
  if (fragment.includes('#') || fragment.includes('\\')) return null
  const separator = fragment.indexOf('?')
  const path = separator === -1 ? fragment : fragment.slice(0, separator)
  if (path !== '/e-bikes' && !guidePaths.includes(path)) return null

  // Keep only recognized, bounded catalog/campaign parameters, never auth
  // tokens or ambiguous duplicates. Leave malformed bookmarks alone.
  const result = new URLSearchParams()
  for (const raw of [location.search.slice(1), separator === -1 ? '' : fragment.slice(separator + 1)]) {
    if (!raw) continue
    for (const pair of raw.split('&')) {
      const equals = pair.indexOf('=')
      if (equals < 1) return null
      let key: string
      let value: string
      try {
        key = decodeURIComponent(pair.slice(0, equals).replace(/\+/g, ' '))
        value = decodeURIComponent(pair.slice(equals + 1).replace(/\+/g, ' '))
      } catch {
        return null
      }
      if (result.has(key) || !value || value.length > 200 || /[\u0000-\u001f\u007f]/.test(value)) return null
      if (key === 'topical') {
        if (!guidePaths.includes(value) || (path !== '/e-bikes' && path !== value)) return null
      } else if (key === 'search') {
        if (!/^[\p{L}\p{N} .,'&()+_-]+$/u.test(value)) return null
      } else if (!campaignKeys.has(key) || !/^[\p{L}\p{N} .,_+~-]+$/u.test(value)) {
        return null
      }
      result.set(key, value)
    }
  }
  const query = result.toString()
  return path + (query ? '?' + query : '')
}

export function replaceLegacyBookmark(location: BookmarkLocation, history: BookmarkHistory, guidePaths: readonly string[]): boolean {
  const target = legacyBookmarkTarget(location, guidePaths)
  if (target === null) return false
  history.replaceState(history.state, '', target)
  return true
}
