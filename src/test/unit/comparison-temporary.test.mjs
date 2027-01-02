import { readFileSync } from 'node:fs'
import { describe, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import { useComparisonStore } from '../../stores/comparison'
import ComparePage from '../../views/ComparePage.vue'

const fixture = vi.hoisted(() => ({ user:null, push:vi.fn() }))
vi.mock('../../stores/auth', () => ({ useAuthStore: () => ({ user:fixture.user }) }))
vi.mock('vue-router', () => ({ useRouter: () => ({ push:fixture.push }) }))
vi.mock('../../components/common/Header.vue', () => ({ default: { template: '<header />' } }))
vi.mock('../../components/common/Footer.vue', () => ({ default: { template: '<footer />' } }))
vi.mock('../../components/EnhancedAIChatbot.vue', () => ({ default: { template: '<div />' } }))

const rows = JSON.parse(readFileSync('public/ebikes-data.json','utf8'))
const bikes = ['550e8400-e29b-41d4-a716-446655440016','550e8400-e29b-41d4-a716-446655440121'].map(id=>rows.find(r=>r.id===id&&r.brand==='Sparta'))
const notice = 'Je vergelijking is tijdelijk. Je selectie wordt niet opgeslagen en verdwijnt wanneer je de pagina vernieuwt.'
const action = (wrapper, text) => wrapper.findAll('button').find(b=>b.text().includes(text))
function render(confirmed, initial=bikes) {
  fixture.user = confirmed ? {id:'fixture-account-only'} : null
  fixture.push.mockClear()
  const pinia=createPinia()
  setActivePinia(pinia)
  const store=useComparisonStore(pinia)
  for(const bike of initial) expect(store.addToComparison(bike)).toBe(true)
  const wrapper=mount(ComparePage,{global:{plugins:[pinia],stubs:{RouterLink:true,EnhancedAIChatbot:true}}})
  return {wrapper,store}
}
describe('temporary comparison shortlist',()=>{
  it.each([false,true])('explains unsaved state without a fake action, signed-in fixture=%s',confirmed=>{
    const {wrapper,store}=render(confirmed)
    try {
      expect(wrapper.text()).toContain(notice)
      expect(action(wrapper,'Opslaan')).toBeUndefined()
      expect(wrapper.text()).not.toContain('Vergelijking succesvol opgeslagen!')
      expect(wrapper.text()).not.toContain('Vergelijking Opslaan')
      expect(store.saveComparison).toBeUndefined()
      expect(fixture.push).not.toHaveBeenCalled()
      expect(wrapper.findAll('thead th')).toHaveLength(3)
    }finally{wrapper.unmount()}
  })
  it('preserves add, remove, more, clear and empty navigation for either auth state',async()=>{
    for(const confirmed of [false,true]){
      const {wrapper,store}=render(confirmed)
      try{
        expect(store.addToComparison(bikes[0])).toBe(false)
        expect(store.comparisonCount).toBe(2)
        expect(wrapper.text()).toContain('2 van 4 e-bikes geselecteerd')
        await action(wrapper,'Meer Toevoegen').trigger('click')
        expect(fixture.push).toHaveBeenLastCalledWith('/e-bikes')
        expect(store.comparisonCount).toBe(2)
        await action(wrapper,'Verwijderen').trigger('click')
        expect(store.comparisonCount).toBe(1)
        expect(wrapper.text()).toContain(notice)
        await action(wrapper,'Alles Wissen').trigger('click')
        expect(store.comparisonCount).toBe(0)
        expect(wrapper.text()).toContain('Geen e-bikes geselecteerd')
        expect(wrapper.text()).not.toContain(notice)
        await action(wrapper,'Naar E-Bikes').trigger('click')
        expect(fixture.push.mock.calls).toEqual([['/e-bikes'],['/e-bikes']])
      }finally{wrapper.unmount()}
    }
  })
  it('fresh Pinia state does not persist the previous shortlist',()=>{
    const {wrapper,store}=render(true)
    try{
      expect(store.comparisonCount).toBe(2)
      const fresh=createPinia()
      expect(useComparisonStore(fresh).comparisonCount).toBe(0)
      expect(store.comparisonCount).toBe(2)
      expect(store.saveComparison).toBeUndefined()
    }finally{wrapper.unmount()}
  })
})
