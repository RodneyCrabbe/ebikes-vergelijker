import { readFileSync } from 'node:fs'
import { describe, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import { useComparisonStore } from '../../stores/comparison'
import { getBudgetRecordReview, budgetRecordReviews, reviewedMetricLabel } from '../../data/budgetGuideEvidence'
import ComparePage from '../../views/ComparePage.vue'

vi.mock('../../stores/auth', () => ({ useAuthStore: () => ({ user: null }) }))
vi.mock('vue-router', () => ({ useRouter: () => ({ push: vi.fn() }) }))
vi.mock('../../components/common/Header.vue', () => ({ default: { template: '<header />' } }))
vi.mock('../../components/common/Footer.vue', () => ({ default: { template: '<footer />' } }))
vi.mock('../../components/EnhancedAIChatbot.vue', () => ({ default: { template: '<div />' } }))

const rows = JSON.parse(readFileSync('public/ebikes-data.json', 'utf8'))
const byId = (id, brand) => rows.find(row => row.id === id && (!brand || row.brand === brand))
const sparta45 = byId('550e8400-e29b-41d4-a716-446655440016', 'Sparta')
const sparta25 = byId('550e8400-e29b-41d4-a716-446655440121', 'Sparta')
const fake = (id, top_speed_kmh, fields = {}) => ({ ...sparta25, ...fields, id, brand: 'Fixture', model_name: id, top_speed_kmh })

function render(bikes) {
  const pinia = createPinia()
  setActivePinia(pinia)
  const store = useComparisonStore(pinia)
  for (const bike of bikes) expect(store.addToComparison(bike)).toBe(true)
  return mount(ComparePage, {global: {plugins:[pinia], stubs:{RouterLink:true, EnhancedAIChatbot:true}}})
}
const row = (wrapper, label) => wrapper.findAll('tbody tr').find(r => r.find('td').text().startsWith(label))
function speedOnly(wrapper, expected) {
  const r = row(wrapper, 'Topsnelheid')
  expect(r.find('td').text()).toContain('Ter informatie')
  const cells = r.findAll('td').slice(1)
  expect(cells.map(cell => cell.text())).toEqual(expected)
  for (const cell of cells) {
    expect(cell.classes()).not.toContain('bg-green-50')
    expect(cell.classes()).not.toContain('bg-red-50')
    expect(cell.find('.font-bold').exists()).toBe(false)
    expect(cell.text()).not.toContain('Beste')
  }
}
describe('comparison speed is informational', () => {
  it('does not award the conflicting 45 km/h Sparta value over the 25 km/h entry', () => {
    expect(sparta45.model_name).toBe(sparta25.model_name)
    expect(sparta45.top_speed_kmh).toBe(45)
    expect(sparta25.top_speed_kmh).toBe(25)
    expect(sparta45.id).not.toBe(sparta25.id)
    expect(getBudgetRecordReview(sparta45)).toBeUndefined()
    const wrapper = render([sparta45, sparta25])
    try { speedOnly(wrapper, ['45 km/h','25 km/h']) } finally {wrapper.unmount()}
  })
  it('keeps mixed, missing, and tied values without best/worst indicators', () => {
    for (const [bikes, expected] of [
      [[fake('ordinary',25),fake('other',32),fake('fast',45),fake('unknown',null)],['25 km/h','32 km/h','45 km/h','-']],
      [[fake('tie-1',25),fake('tie-2',25)],['25 km/h','25 km/h']],
      [[fake('missing',undefined),fake('zero',0)],['-','-']]
    ]) {
      const wrapper = render(bikes)
      try {speedOnly(wrapper, expected)} finally {wrapper.unmount()}
    }
  })
  it('retains the qualified values and range labels of all seven reviewed records', () => {
    for (const review of budgetRecordReviews) {
      const bike = byId(review.id, review.brand)
      const wrapper = render([bike, sparta45])
      try {
        speedOnly(wrapper, [review.speedLabel,'45 km/h'])
        expect(row(wrapper,'Bereik').findAll('td')[1].text()).toBe(review.rangeLabel)
        expect(wrapper.text()).toContain(review.status)
      } finally {wrapper.unmount()}
    }
  })
  it('preserves rankings for unrelated comparable price, range and battery values', () => {
    const bikes = [
      fake('first',45,{price:1000,action_radius_km:30,battery_capacity:500}),
      fake('second',25,{price:2000,action_radius_km:70,battery_capacity:300}),
      fake('third',32,{price:3000,action_radius_km:50,battery_capacity:400})
    ]
    const wrapper=render(bikes)
    try{
      for (const [label,best,worst] of [['Prijs',0,2],['Bereik',1,0],['Batterij',0,1]]) {
        const cells=row(wrapper,label).findAll('td').slice(1)
        for(let i=0;i<cells.length;i++){
          expect(cells[i].classes().includes('bg-green-50')).toBe(i===best)
          expect(cells[i].classes().includes('bg-red-50')).toBe(i===worst)
          expect(cells[i].text().includes('Beste')).toBe(i===best)
        }
      }
      expect(row(wrapper,'Bouwjaar').findAll('td').slice(1).every(c=>!c.text().includes('Beste'))).toBe(true)
    }finally{wrapper.unmount()}
  })
})
