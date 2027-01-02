/** Dated editorial review of the exact former budget-guide records.
 * These records are references, not verified Dutch-market purchase picks.
 * Do not derive eligibility from a name, a price, or a speed field alone.
 */
export const budgetGuideSlug = '/beste-e-bikes/onder-1500-euro'
export const dutchEBikeRulesUrl = 'https://www.rijksoverheid.nl/themas/verkeer-en-vervoer/voertuigen-op-de-weg/vraag-en-antwoord/fiets/welke-regels-gelden-voor-mijn-elektrische-fiets-e-bike'
export const budgetReviewDate = '1 januari 2027'

interface Source { label: string; url: string }
interface BudgetRecordReview {
  id: string
  brand: string
  model: string
  status: string
  reason: string
  speedLabel: string
  rangeLabel: string
  sources: Source[]
}

export const budgetRecordReviews: readonly BudgetRecordReview[] = [
  {
    id: '550e8400-e29b-41d4-a716-446655440001',
    brand: 'Lectric',
    model: 'XP 3.0',
    status: 'NL-uitvoering niet geverifieerd',
    reason: 'De fabrikant beschrijft een XP 3.0 met 500 W. Dat botst met de 250 W in de catalogus; een overeenkomende Nederlandse uitvoering is niet bevestigd.',
    speedLabel: 'Niet geverifieerd',
    rangeLabel: 'Afhankelijk van accuvariant (fabrikantsopgave)',
    sources: [{ label: 'Lectric: XP 3.0-specificaties', url: 'https://lectricebikes.com/en-ca/blogs/blog/xp4-feature-upgrades' }]
  },
  {
    id: '550e8400-e29b-41d4-a716-446655440002',
    brand: 'Aventon',
    model: 'Level.2',
    status: 'NL-uitvoering niet geverifieerd',
    reason: 'De fabrikant vermeldt de Amerikaanse Class 2-versie met 500 W; de cataloguswaarde van 250 W bevestigt geen Nederlandse uitvoering.',
    speedLabel: 'Niet geverifieerd',
    rangeLabel: 'Niet vergelijkbaar bevestigd',
    sources: [{ label: 'Aventon: Level 2-specificaties (VS)', url: 'https://www.aventon.com/collections/fastest-ebikes-under-3000' }]
  },
  {
    id: '550e8400-e29b-41d4-a716-446655440003',
    brand: 'Rad Power Bikes',
    model: 'RadRunner 2',
    status: 'Actuele nieuwprijs niet bevestigd',
    reason: 'De Europese specificaties noemen 250 W en 25 km/u, maar een actuele nieuwe Nederlandse aanbieding voor maximaal € 1.500 is niet bevestigd.',
    speedLabel: '25 km/u (EU-opgave)',
    rangeLabel: 'Niet opgegeven',
    sources: [{ label: 'Rad: Europese specificaties', url: 'https://radpowerbikes.eu/pages/ebike-technical-specifications' }]
  },
  {
    id: 'fiido-m1-pro-detailed',
    brand: 'Fiido',
    model: 'M1 Pro',
    status: 'NL-uitvoering niet geverifieerd',
    reason: 'De Nederlandse productpagina noemt 250 W. De internationale versie kan volgens Fiido zonder trappen tot 25 km/u rijden; of dat ook voor de exacte Nederlandse uitvoering geldt, is niet bevestigd.',
    speedLabel: '25 km/u (opgave; NL-uitvoering niet bevestigd)',
    rangeLabel: 'Tot 88,79 km (Fiido, Eco)',
    sources: [
      { label: 'Fiido: Nederlandse productgegevens', url: 'https://nl.fiido.com/products/fiido-m1-pro-fat-tire-electric-bike' },
      { label: 'Fiido: internationale uitvoering', url: 'https://fiido.com/products/fiido-m1-pro-fat-tire-electric-bike' }
    ]
  },
  {
    id: 'engwe-ep2-pro-detailed',
    brand: 'ENGWE',
    model: 'EP-2 Pro',
    status: 'Uitvoering en beschikbaarheid niet bevestigd',
    reason: 'ENGWE verkoopt de Pro niet meer via deze eigen productpagina. De variantentabel noemt 120 km voor de Boost, niet als vergelijkbare Pro-opgave. Voorraad elders en het gedrag van de exacte Nederlandse uitvoering zijn niet bevestigd.',
    speedLabel: '25 km/u (opgave; NL-uitvoering niet bevestigd)',
    rangeLabel: 'Pro-bereik niet geverifieerd',
    sources: [{ label: 'ENGWE: Pro en Boost', url: 'https://engwe.com/nl/products/engwe-ep-2-pro' }]
  },
  {
    id: '550e8400-e29b-41d4-a716-446655440116',
    brand: 'Aventon',
    model: 'Soltera 2',
    status: 'Amerikaanse uitvoering',
    reason: 'De opgeslagen versie vermeldt 350 W en ondersteuning tot 32 km/u; Aventon documenteert de Class II-versie met gashendel. Dit is geen bevestigde gewone Nederlandse e-bike.',
    speedLabel: '32 km/u (VS-opgave)',
    rangeLabel: 'Catalogusopgave; niet praktijkgetest',
    sources: [{ label: 'Aventon: Soltera.2 (VS)', url: 'https://www.aventon.com/blogs/aventon_bikes/introducing-soltera-2' }]
  },
  {
    id: '550e8400-e29b-41d4-a716-446655440124',
    brand: 'SUPER73',
    model: 'ZX',
    status: 'Amerikaanse uitvoering',
    reason: 'Deze catalogusversie vermeldt 350 W en 32 km/u. SUPER73 beschrijft ook een afzonderlijke Europese configuratie; die bewijst niet dat de opgeslagen Amerikaanse versie aan de Nederlandse e-bikeregels voldoet.',
    speedLabel: '32 km/u (VS-opgave)',
    rangeLabel: 'Catalogusopgave; niet praktijkgetest',
    sources: [{ label: 'SUPER73: aparte EU-configuratie', url: 'https://eu.super73.com/en-de/blogs/guides/pedal-assist-and-gearing' }]
  }
]

export function getBudgetRecordReview(bike: { id?: string; brand?: string; model_name?: string } | null | undefined) {
  return budgetRecordReviews.find(review =>
    review.id === bike?.id && review.brand === bike?.brand && review.model === bike?.model_name
  )
}

// Only the two reviewed long descriptions contain explicit unsupported legal/range copy.
// Keep the original data and presentation of every other record unchanged.
export function reviewedBikeDescription(bike: { id?: string; brand?: string; model_name?: string; description?: string } | null | undefined): string {
  const description = bike?.description || ''
  const review = getBudgetRecordReview(bike)
  if (review?.id === 'fiido-m1-pro-detailed') {
    return description
      .replace('EU-topsnelheid 25 km/u;', 'Opgegeven EU-ondersteuning tot 25 km/u; de exacte Nederlandse uitvoering is niet geverifieerd;')
      .replace('**EU-legaal & soepel:** 250 W achternaafmotor met ondersteuning tot 25 km/u (pedelec).', '**Uitvoering controleren:** opgegeven 250 W en ondersteuning tot 25 km/u; de gashendelfunctie van de exacte Nederlandse variant is niet bevestigd.')
  }
  if (review?.id === 'engwe-ep2-pro-detailed') {
    return description
      .replace('Opgave: tot 120 km (PAS 1) of ca. 40 km in vol-elektrisch;', 'De fabrikant noemt 40 km in elektrische modus voor de Pro; de 120 km in de variantentabel betreft de Boost. Praktijkbereik van de Pro is niet bevestigd;')
      .replace('**EU-legaal & zeker:** 250 W naafmotor (pedelec) met 25 km/u begrenzing; 7-speed Shimano.', '**Uitvoering controleren:** opgegeven 250 W en 25 km/u; de exacte Nederlandse uitvoering is niet bevestigd. Shimano 7-speed.')
      .replace('~120 km (PAS 1) / ~40 km (vol-elektrisch)', 'Pro-bereik niet geverifieerd')
      .replace('~120 km (PAS 1) · ~40 km (vol-elektrisch)', 'Pro-bereik niet geverifieerd')
  }
  return description
}

// These two metrics must not award a "best" badge to a disputed or differently
// configured vehicle or a non-comparable manufacturer range claim.
export function reviewedMetricLabel(bike: Parameters<typeof getBudgetRecordReview>[0], key: string): string | undefined {
  const review = getBudgetRecordReview(bike)
  if (key === 'top_speed_kmh') return review?.speedLabel
  if (key === 'action_radius_km') return review?.rangeLabel
  return undefined
}
