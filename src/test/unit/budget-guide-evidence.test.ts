import { describe, expect, it } from 'vitest'
import { readFileSync } from 'node:fs'
import { getTopicalPageBySlug, topicalPages } from '../../data/topicalPages'
import { budgetGuideSlug, budgetRecordReviews, getBudgetRecordReview, reviewedBikeDescription, reviewedMetricLabel } from '../../data/budgetGuideEvidence'

const rows = JSON.parse(readFileSync('public/ebikes-data.json', 'utf8'))
const byId = (id: string) => rows.find((row: any) => row.id === id)
const review = (index: number) => byId(budgetRecordReviews[index]!.id)

describe('Dutch budget guide evidence', () => {
  it('does not present a price-only or unverified shortlist', () => {
    const guide = getTopicalPageBySlug(budgetGuideSlug)!
    expect(guide.ebikeIds).toEqual([])
    expect(guide.description).toContain('hercontrole')
    expect(guide.description).not.toContain('NL-legale')
    expect(guide.criteria.join(' ')).not.toContain('60 km')
    expect(topicalPages.length).toBe(10)
    expect(topicalPages.filter(page => page.slug !== budgetGuideSlug).every(page => page.ebikeIds.length > 0)).toBe(true)
  })
  it('covers exactly seven distinct matching reference records, and not other variants', () => {
    expect(budgetRecordReviews).toHaveLength(7)
    expect(new Set(budgetRecordReviews.map(r => r.id)).size).toBe(7)
    expect(rows.filter((row: any) => getBudgetRecordReview(row))).toHaveLength(7)
    for (const r of budgetRecordReviews) {
      expect(getBudgetRecordReview(byId(r.id))).toBe(r)
      expect(getBudgetRecordReview({ id: r.id, brand: r.brand, model_name: 'Other variant' })).toBeUndefined()
      expect(r.sources.every(s => new URL(s.url).protocol === 'https:')).toBe(true)
    }
    expect(getBudgetRecordReview({ id: '__proto__', brand: 'Aventon', model_name: 'Level.2' })).toBeUndefined()
    expect(getBudgetRecordReview(undefined)).toBeUndefined()
  })
  it('does not treat contradicted 25 km/h values or 32 km/h US versions as Dutch proof', () => {
    for (const row of [review(0), review(1)]) {
      expect(row.top_speed_text).toContain('NL-legaal')
      expect(row.motor_power_w).toBe(250)
      expect(reviewedMetricLabel(row, 'top_speed_kmh')).toBe('Niet geverifieerd')
    }
    for (const row of [review(5), review(6)]) {
      expect(row.motor_power_w).toBe(350)
      expect(row.top_speed_kmh).toBe(32)
      expect(reviewedMetricLabel(row, 'top_speed_kmh')).toBe('32 km/u (VS-opgave)')
    }
    expect(getBudgetRecordReview(review(2))?.status).toContain('nieuwprijs')
    expect(getBudgetRecordReview(review(3))?.reason).toContain('zonder trappen')
    expect(getBudgetRecordReview(review(4))?.reason).toContain('Boost')
  })
  it('does not present a non-comparable manufacturer claim as a practical minimum', () => {
    for (const r of budgetRecordReviews) {
      expect(reviewedMetricLabel(byId(r.id), 'action_radius_km')).toBeTruthy()
      expect(reviewedMetricLabel(byId(r.id), 'price')).toBeUndefined()
    }
    expect(reviewedMetricLabel(review(4), 'action_radius_km')).toBe('Pro-bereik niet geverifieerd')
    const unrelated = rows.find((row: any) => !getBudgetRecordReview(row))
    expect(reviewedMetricLabel(unrelated, 'action_radius_km')).toBeUndefined()
    expect(reviewedMetricLabel(unrelated, 'top_speed_kmh')).toBeUndefined()
  })
  it('qualifies the two misleading long descriptions without rewriting other records', () => {
    const fiido = reviewedBikeDescription(review(3))
    const engwe = reviewedBikeDescription(review(4))
    expect(fiido).not.toContain('EU-legaal & soepel')
    expect(fiido).toContain('gashendelfunctie')
    expect(engwe).not.toContain('EU-legaal & zeker')
    expect(engwe).not.toContain('~120 km (PAS 1)')
    expect(engwe).toContain('120 km in de variantentabel betreft de Boost')
    expect(rows.filter((row: any) => reviewedBikeDescription(row) !== (row.description || ''))).toHaveLength(2)
    expect(reviewedBikeDescription(null)).toBe('')
  })
})
