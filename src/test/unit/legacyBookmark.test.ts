import { describe, expect, it, vi } from 'vitest'
import { legacyBookmarkTarget, replaceLegacyBookmark } from '../../router/legacyBookmark'
import { topicalPages } from '../../data/topicalPages'

const paths = topicalPages.map(page => page.slug)
const origin = 'https://ebikesvergelijker.nl'
const target = (path: string) => legacyBookmarkTarget(new URL(origin + path), paths)

describe('legacy root catalog bookmarks', () => {
  it.each(['/e-bikes', ...paths])('normalizes %s', path => {
    expect(target('/#' + path)).toBe(path)
  })

  it('preserves bounded search and campaign params from both query positions', () => {
    expect(target('/?utm_source=pinterest#/e-bikes?search=Gazelle+Ultimate&topical=%2Fbeste-e-bikes%2Fonder-1500-euro'))
      .toBe('/e-bikes?utm_source=pinterest&search=Gazelle+Ultimate&topical=%2Fbeste-e-bikes%2Fonder-1500-euro')
  })

  it.each([
    '/', '/#catalogus', '/e-bikes#catalogus', '/e-bikes#/e-bikes',
    '/#/login', '/#/profiel', '/#/afspraak', '/#/e-bikes/123', '/#/unknown',
    '/#//other.example/e-bikes', '/#/%2Fe-bikes', '/#/e-bikes/../login', '/#/e-bikes\\login',
    '/#/e-bikes#catalogus', '/#/e-bikes?token=secret',
    '/?utm_source=a#/e-bikes?utm_source=b', '/#/e-bikes?search=%ZZ',
    '/#/e-bikes?search=%00', '/#/e-bikes?search=https%3A%2F%2Fexample.com',
    '/#/e-bikes?topical=%2Flogin', '/#/motor/midden/bosch?topical=%2Fbeste-e-bikes%2Fonder-1500-euro',
    '/#/e-bikes?search=' + 'a'.repeat(201)
  ])('does not rewrite %s', url => expect(target(url)).toBeNull())

  it('uses a single history replacement preserving state, not a navigation push', () => {
    const history = { state: { existing: true }, replaceState: vi.fn() }
    expect(replaceLegacyBookmark(new URL(origin + '/#/e-bikes'), history, paths)).toBe(true)
    expect(history.replaceState).toHaveBeenCalledExactlyOnceWith(history.state, '', '/e-bikes')
    expect(replaceLegacyBookmark(new URL(origin + '/e-bikes'), history, paths)).toBe(false)
    expect(history.replaceState).toHaveBeenCalledTimes(1)
  })
})
