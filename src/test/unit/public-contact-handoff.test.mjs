import { describe, expect, it } from 'vitest'
import { readFileSync } from 'node:fs'
import { seoOptimizer } from '../../utils/seo'

const source = path => readFileSync('src/' + path, 'utf8')
const appointment = source('views/AppointmentsPage.vue')
const contact = source('views/ContactPage.vue')

describe('public contact and test-ride handoff', () => {
  it('does not request personal details or simulate appointment confirmation', () => {
    expect(appointment).toContain('Via E-bikes Vergelijker kun je nu geen afspraak aanvragen')
    expect(appointment).not.toMatch(/<form\b|<input\b|<textarea\b|<select\b|@submit|setTimeout|console\.log|handleSubmitAppointment/)
    expect(appointment).not.toContain('Afspraak succesvol aangevraagd!')
    expect(appointment).toContain('https://www.gazelle.nl/proefrit')
    expect(appointment).toContain('https://www.vanmoof.com/nl-NL/test-rides')
    expect(appointment).toContain('Controleer bij het merk welk model op jouw locatie')
    expect(appointment).toContain('to="/e-bikes"')
    expect(appointment).toContain('to="/vergelijk"')
  })

  it('does not offer an unconnected contact form, contact details or a showroom map', () => {
    expect(contact).toContain('geen contactformulier')
    expect(contact).not.toMatch(/<form\b|<input\b|<textarea\b|<select\b|@submit|setTimeout|submitForm|<iframe\b|mailto:|tel:|maps\.google|google\.com\/maps/)
    expect(contact).not.toContain('Bedankt voor je bericht!')
    expect(contact).not.toContain('EnhancedAIChatbot')
    expect(contact).toContain('to="/afspraak"')
    expect(contact).toContain('to="/e-bikes"')
    expect(contact).toContain('to="/vergelijk"')
  })

  it('keeps existing public routes discoverable with accurate link labels', () => {
    for (const path of ['components/common/Header.vue', 'components/common/Footer.vue', 'views/SimpleProfilePage.vue']) {
      const match = source(path).match(/<RouterLink\b[^>]*\bto="\/afspraak"[\s\S]*?<\/RouterLink>/)
      expect(match).not.toBeNull()
      expect(match[0]).toContain('Proefrit zoeken')
      expect(match[0]).not.toMatch(/Afspraak Maken|Plan een proefrit/)
    }
    const about = source('views/AboutPage.vue')
    const links = [...about.matchAll(/<RouterLink\b[^>]*\bto="\/contact"[\s\S]*?<\/RouterLink>/g)]
    expect(links).toHaveLength(2)
    expect(links.every(link => link[0].includes('Contactinformatie'))).toBe(true)
  })

  it('uses accurate page metadata without introducing new destinations', () => {
    const route = source('composables/useSEO.ts')
    expect(route).toContain("if (path === '/afspraak') return 'appointments'")
    expect(seoOptimizer.generatePageSEO('appointments').description).toContain('geen afspraakaanvragen')
    expect(seoOptimizer.generatePageSEO('contact').description).toContain('geen contactformulier')
    expect(seoOptimizer.generatePageSEO('appointments').url).toBeUndefined()
    expect(seoOptimizer.generatePageSEO('contact').url).toBeUndefined()
  })
})
