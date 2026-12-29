import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { topicalPages } from '../../../data/topicalPages'
import { resolveBikeDestination } from '../../../utils/bikeDestination'

const catalog = JSON.parse(readFileSync('public/ebikes-data.json', 'utf8'))
const budget = topicalPages.find(page => page.slug === '/beste-e-bikes/onder-1500-euro')
const byId = id => catalog.find(bike => bike.id === id)
const prefix = '550e8400-e29b-41d4-a716-446655440'

describe('bike destination presentation', () => {
  it('handles every budget-guide bike without an unverified best-deal claim', () => {
    expect(budget.ebikeIds).toHaveLength(7)
    const result = budget.ebikeIds.map(id => resolveBikeDestination(byId(id).affiliate_url))
    expect(result.map(item => item.kind)).toEqual([
      'unavailable', 'unavailable', 'unavailable', 'model', 'retired', 'unavailable', 'series',
    ])
    expect(result.every(item => !/beste deal/i.test(item.label ?? ''))).toBe(true)
  })

  it.each([
    ['001', 'https://lectricebikes.com/products/lectric-xp-3-0'],
    ['002', 'https://aventon.com/products/level-2'],
    ['003', 'https://radpowerbikes.com/products/radrunner-2'],
    ['116', 'https://www.aventon.com/products/soltera-2'],
  ])('does not render a known dead link for %s', (suffix, link) => {
    expect(byId(prefix + suffix).affiliate_url).toBe(link)
    expect(resolveBikeDestination(link)).toMatchObject({ kind: 'unavailable', url: null, label: null })
  })

  it('links to current official model information with an exact-trim caveat', () => {
    const result = resolveBikeDestination(byId('fiido-m1-pro-detailed').affiliate_url)
    expect(result).toMatchObject({ kind: 'model', url: 'https://nl.fiido.com/products/fiido-m1-pro-fat-tire-electric-bike' })
    expect(result.note).toContain('exacte catalogusuitvoering')
  })

  it('labels the discontinued ENGWE page as information, not an offer', () => {
    const result = resolveBikeDestination(byId('engwe-ep2-pro-detailed').affiliate_url)
    expect(result).toMatchObject({ kind: 'retired', url: 'https://engwe-bikes-eu.com/products/ep-2-pro-upgraded-version-250w-folding-electric-mountain-bike' })
    expect(result.note).toContain('niet meer verkrijgbaar')
    expect(result.note).toContain('geen actuele aanbieding')
  })

  it.each([
    ['https://super73.com/products/super73-zx', 'https://eu.super73.com/collections/zx'],
    ['https://koga.com/products/enova-evo', 'https://www.koga.com/nl/e-nova'],
    ['https://www.koga.com/en/bikes/e-bikes/e-nova-evo-pt.htm', 'https://www.koga.com/nl/e-nova'],
    ['https://gazelle.nl/products/ultimate-c8-hmb', 'https://www.gazelle.nl/modellen/ultimate'],
  ])('uses the verified model series for %s without claiming an exact offer', (source, target) => {
    const result = resolveBikeDestination(source)
    expect(result).toMatchObject({ kind: 'series', url: target })
    expect(result.label).toContain('modelreeks')
    expect(result.note).toMatch(/exacte.*uitvoering.*niet geverifieerd/)
  })

  it('hides the explicit US-market paths in the source catalog', () => {
    const rows = catalog.filter(bike => new URL(bike.affiliate_url).pathname.split('/').some(part => /^(us|en-us|en_us)$/i.test(part)))
    expect(rows.length).toBeGreaterThan(0)
    for (const bike of rows) {
      const result = resolveBikeDestination(bike.affiliate_url)
      expect(result).toMatchObject({ kind: 'unavailable', url: null })
      expect(result.note).toContain('Amerikaanse markt')
    }
  })

  it.each([undefined, null, '', 'not-a-url', 'javascript:alert(1)', 'http://example.test/', 'https://user:pass@example.test/', ' https://example.test/'])('does not expose malformed, missing or unsafe destinations', raw => {
    expect(resolveBikeDestination(raw)).toMatchObject({ kind: 'unavailable', url: null })
  })

  it('does not guess or overwrite a changed or legitimate tagged link', () => {
    const tagged = 'https://www.aventon.com/products/soltera-2?partner=fixture'
    expect(resolveBikeDestination(tagged)).toMatchObject({ kind: 'unverified', label: 'Bekijk externe website', url: tagged })
    const fresh = 'https://example.test/nl/model?ref=fixture#specs'
    expect(resolveBikeDestination(fresh)).toMatchObject({ kind: 'unverified', url: fresh })
  })

  it('preserves the original unreviewed catalog destinations with neutral disclosure', () => {
    for (const bike of catalog) {
      const result = resolveBikeDestination(bike.affiliate_url)
      if (result.kind === 'unverified') {
        expect(result.url).toBe(bike.affiliate_url)
        expect(result.note).toContain('geen geverifieerde actuele Nederlandse aanbieding')
      }
    }
  })
})
