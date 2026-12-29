export type BikeDestination = {
  kind: 'model' | 'series' | 'retired' | 'unverified' | 'unavailable'
  url: string | null
  label: string | null
  note: string
}

const noVerifiedPage = 'Voor dit model is nog geen actuele Nederlandse verkooppagina geverifieerd.'
const unknownOffer = 'De getoonde catalogusgegevens zijn geen geverifieerde actuele Nederlandse aanbieding.'

const unavailable = (note = noVerifiedPage): BikeDestination => ({
  kind: 'unavailable',
  url: null,
  label: null,
  note,
})

// Reviewed plain manufacturer destinations, 29 December 2026.
// The original catalog data and partner URLs are deliberately not rewritten.
// These exact source URLs returned 404 or a different regional/model page.
// Replacement pages are information sources, not verified offers for the catalog variant.
const reviewedDestinations = new Map<string, BikeDestination>([
  ['https://lectricebikes.com/products/lectric-xp-3-0', unavailable()],
  ['https://aventon.com/products/level-2', unavailable()],
  ['https://radpowerbikes.com/products/radrunner-2', unavailable()],
  ['https://www.aventon.com/products/soltera-2', unavailable()],
  ['https://fiido.com/products/m1-pro', {
    kind: 'model',
    url: 'https://nl.fiido.com/products/fiido-m1-pro-fat-tire-electric-bike',
    label: 'Bekijk model bij Fiido',
    note: 'De fabrikant toont de actuele M1 Pro-uitvoeringen. De prijs, voorraad en exacte catalogusuitvoering zijn niet geverifieerd.',
  }],
  ['https://engwe-bikes.eu/products/ep-2-pro', {
    kind: 'retired',
    url: 'https://engwe-bikes-eu.com/products/ep-2-pro-upgraded-version-250w-folding-electric-mountain-bike',
    label: 'Bekijk modelinformatie',
    note: 'ENGWE meldt dat de EP-2 Pro niet meer verkrijgbaar is op deze productpagina. Dit is modelinformatie, geen actuele aanbieding.',
  }],
  ['https://super73.com/products/super73-zx', {
    kind: 'series',
    url: 'https://eu.super73.com/collections/zx',
    label: 'Bekijk de ZX-modelreeks',
    note: 'De Europese fabrikant toont verschillende ZX-uitvoeringen. Een aanbieding voor deze exacte catalogusuitvoering is niet geverifieerd.',
  }],
  ['https://koga.com/products/enova-evo', {
    kind: 'series',
    url: 'https://www.koga.com/nl/e-nova',
    label: 'Bekijk de E-Nova-modelreeks',
    note: 'KOGA toont de E-Nova-modelreeks. Een aanbieding voor deze exacte EVO-uitvoering is niet geverifieerd.',
  }],
  ['https://www.koga.com/en/bikes/e-bikes/e-nova-evo-pt.htm', {
    kind: 'series',
    url: 'https://www.koga.com/nl/e-nova',
    label: 'Bekijk de E-Nova-modelreeks',
    note: 'KOGA toont de E-Nova-modelreeks. Een aanbieding voor deze exacte EVO-uitvoering is niet geverifieerd.',
  }],
  ['https://gazelle.nl/products/ultimate-c8-hmb', {
    kind: 'series',
    url: 'https://www.gazelle.nl/modellen/ultimate',
    label: 'Bekijk de Ultimate-modelreeks',
    note: 'Gazelle toont de Ultimate-modelreeks. Een aanbieding voor deze exacte C8+ HMB-uitvoering is niet geverifieerd.',
  }],
])

export function resolveBikeDestination(rawUrl: unknown): BikeDestination {
  if (typeof rawUrl !== 'string' || !rawUrl || rawUrl.trim() !== rawUrl) {
    return unavailable()
  }

  let parsed: URL
  try {
    parsed = new URL(rawUrl)
  } catch {
    return unavailable()
  }
  if (parsed.protocol !== 'https:' || !parsed.hostname || parsed.username || parsed.password) {
    return unavailable()
  }

  // Match exact reviewed source URLs; never overwrite a newly supplied or tagged partner URL.
  const reviewed = reviewedDestinations.get(rawUrl)
  if (reviewed) {
    return reviewed
  }

  // Do not present explicit US-market paths as Dutch purchase destinations.
  if (parsed.pathname.split('/').some(segment => /^(us|en-us|en_us)$/i.test(segment))) {
    return unavailable('Deze link verwijst naar de Amerikaanse markt. Een Nederlandse verkooppagina is nog niet geverifieerd.')
  }

  // Other destinations have not been independently reviewed. Retain the original URL
  // (including any legitimate attribution query) without claiming a price comparison.
  return {
    kind: 'unverified',
    url: rawUrl,
    label: 'Bekijk externe website',
    note: unknownOffer,
  }
}
