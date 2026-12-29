import { readFileSync } from 'node:fs'
import { describe, expect, it, vi } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'
import { useEBikesStore } from '../../../stores/ebikes-simple'
import { useComparisonStore } from '../../../stores/comparison'
import { useFavoritesStore } from '../../../stores/favorites'
import { useAuthStore } from '../../../stores/auth'
import { topicalPages } from '../../../data/topicalPages'
import { seoOptimizer } from '../../../utils/seo'

const catalog = JSON.parse(readFileSync('public/ebikes-data.json', 'utf8'))
const sourceCatalog = JSON.parse(readFileSync('src/data/ebikes.json', 'utf8'))
const previousId = suffix => `550e8400-e29b-41d4-a716-446655440${suffix}`
const pairs = [
  ['120', 'Batavus', 'Diva E-go', 'tern-vektron-s10-detailed', 'Tern', 'Vektron S10'],
  ['121', 'Sparta', 'e-Speed D11S', 'tern-gsd-s00-detailed', 'Tern', 'GSD S00'],
  ['122', 'Koga', 'E-Nova Evo', 'cube-longtail-sport-hybrid-725-detailed', 'CUBE', 'Longtail Sport Hybrid 725'],
  ['123', 'SUPER73', 'S2', 'cowboy-4-st-detailed', 'Cowboy', '4 ST'],
]

// The fixture enforces known IDs and mimics favorite rows, not production Supabase.
const favoriteFixture = vi.hoisted(() => ({ ids: new Set(), rows: new Map(), writes: [] }))
vi.mock('../../../lib/supabase', () => ({
  supabase: {
    from(table) {
      if (table !== 'favorites') throw new Error('Unexpected fixture table')
      return {
        select: () => ({ eq: () => ({ order: async () => ({ data: [...favoriteFixture.ids].map(id => ({ ebikes: favoriteFixture.rows.get(id) })), error: null }) }) }),
        insert: async ({ ebike_id }) => {
          favoriteFixture.writes.push(['insert', ebike_id])
          if (!favoriteFixture.rows.has(ebike_id)) return { error: new Error('Unknown fixture ID') }
          favoriteFixture.ids.add(ebike_id)
          return { error: null }
        },
        delete: () => ({ eq: () => ({ eq: async (_, id) => {
          favoriteFixture.writes.push(['delete', id]); favoriteFixture.ids.delete(id); return { error: null }
        } }) }),
      }
    },
  },
}))

describe('catalog identity and guide membership', () => {
  it('keeps public and source catalog identities in sync and each ID unique', () => {
    const identity = bike => [bike.id, bike.brand, bike.model_name, bike.version, bike.price]
    expect(catalog.map(identity)).toEqual(sourceCatalog.map(identity))
    expect(catalog.length).toBeGreaterThan(0)
    expect(new Set(catalog.map(bike => bike.id)).size).toBe(catalog.length)
  })

  it.each(pairs)('preserves the existing %s bookmark and assigns the detailed row its own ID', (suffix, brand, model, detailedId, detailedBrand, detailedModel) => {
    const original = catalog.filter(bike => bike.id === previousId(suffix))
    expect(original).toHaveLength(1)
    expect(original[0]).toMatchObject({ brand, model_name: model })
    const detailed = catalog.filter(bike => bike.id === detailedId)
    expect(detailed).toHaveLength(1)
    expect(detailed[0]).toMatchObject({ brand: detailedBrand, model_name: detailedModel })
  })

  it.each(topicalPages.map(page => [page.slug, page.ebikeIds]))('has exactly one matching catalog row per guide ID: %s', (_, ids) => {
    expect(new Set(ids).size).toBe(ids.length)
    const matching = catalog.filter(bike => ids.includes(bike.id))
    expect(matching).toHaveLength(ids.length)
    expect(new Set(matching.map(bike => bike.id))).toEqual(new Set(ids))
  })

  it('keeps the Gazelle versus Koga guide restricted to those two brands', () => {
    const guide = topicalPages.find(page => page.slug === '/vergelijk/gazelle-vs-koga')
    expect(new Set(catalog.filter(bike => guide.ebikeIds.includes(bike.id)).map(bike => bike.brand))).toEqual(new Set(['Gazelle', 'Koga']))
  })

  it('keeps the intended existing Bosch, folding, cargo and belt variants reachable', () => {
    const guideIds = slug => topicalPages.find(page => page.slug === slug).ebikeIds
    for (const [slug, suffix, brand, model] of [
      ['/motor/midden/bosch', '128', 'Cube', 'Longtail Sport Hybrid 725'],
      ['/gewicht/lichtgewicht/camper', '110', 'Tern', 'Vektron S10'],
      ['/bakfietsen/2-kinderen', '117', 'Tern', 'GSD S00'],
      ['/bakfietsen/2-kinderen', '128', 'Cube', 'Longtail Sport Hybrid 725'],
      ['/aandrijving/riemaandrijving', '103', 'Cowboy', '4 ST'],
    ]) {
      expect(guideIds(slug)).toContain(previousId(suffix))
      expect(catalog.find(bike => bike.id === previousId(suffix))).toMatchObject({ brand, model_name: model })
    }
  })

  it('never promotes missing prices to a zero euro offer', () => {
    const priced = catalog.find(bike => bike.id === previousId('120'))
    const known = seoOptimizer.generateEBikeStructuredData(priced)
    expect(known.offers).toMatchObject({ price: priced.price, priceCurrency: 'EUR' })
    for (const bike of catalog.filter(bike => bike.price === null)) {
      expect(seoOptimizer.generateEBikeStructuredData(bike)).not.toHaveProperty('offers')
    }
    for (const price of [0, -1, undefined, NaN, Infinity]) {
      expect(seoOptimizer.generateEBikeStructuredData({ ...priced, price })).not.toHaveProperty('offers')
    }
  })

  it('resolves every card to the same model and keeps comparisons and fixture favorites independent', async () => {
    vi.stubGlobal('fetch', vi.fn(async url => {
      if (url !== '/ebikes-data.json') throw new Error('Unexpected fetch: ' + url)
      return { ok: true, json: async () => structuredClone(catalog) }
    }))
    try {
      setActivePinia(createPinia())
      const bikes = useEBikesStore()
      await bikes.fetchEBikes()
      expect(bikes.ebikes).toHaveLength(catalog.length)
      for (const bike of catalog) {
        expect(await bikes.getEBikeById(bike.id)).toMatchObject({ brand: bike.brand, model_name: bike.model_name, version: bike.version, price: bike.price })
      }
      const comparison = useComparisonStore()
      const favorites = useFavoritesStore()
      const auth = useAuthStore()
      auth.user = { id: 'fixture-only', email: 'fixture@example.invalid', name: 'Fixture', newsletter_subscribed: false, created_at: '2026-01-01' }
      favoriteFixture.rows = new Map(bikes.ebikes.map(bike => [bike.id, bike]))
      for (const [suffix, , , detailedId] of pairs) {
        const first = await bikes.getEBikeById(previousId(suffix))
        const second = await bikes.getEBikeById(detailedId)
        expect(first).not.toBeNull()
        expect(second).not.toBeNull()
        comparison.clearComparison()
        expect(comparison.addToComparison(first)).toBe(true)
        expect(comparison.addToComparison(second)).toBe(true)
        expect(comparison.comparisonCount).toBe(2)
        comparison.removeFromComparison(first.id)
        expect(comparison.isInComparison(second.id)).toBe(true)
        favoriteFixture.ids.clear()
        favoriteFixture.ids.add(first.id) // an existing saved ID remains the same
        await favorites.fetchFavorites()
        expect(favorites.isFavorite(first.id)).toBe(true)
        expect(favorites.isFavorite(second.id)).toBe(false)
        await favorites.addToFavorites(second)
        expect(favorites.favoritesCount).toBe(2)
        await favorites.removeFromFavorites(first.id)
        expect(favorites.isFavorite(second.id)).toBe(true)
        await favorites.fetchFavorites()
        expect(favorites.favoriteIds).toEqual([second.id])
      }
      expect(favoriteFixture.writes).toHaveLength(8)
    } finally {
      vi.unstubAllGlobals()
    }
  })
})
