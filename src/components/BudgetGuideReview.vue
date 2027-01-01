<script setup lang="ts">
import { budgetRecordReviews, budgetReviewDate, dutchEBikeRulesUrl } from '../data/budgetGuideEvidence'
</script>

<template>
  <div class="mx-6 lg:mx-8 mb-8 space-y-6" aria-label="Budgetgids: controle van uitvoeringen">
    <section class="rounded-2xl bg-white border border-gray-200 shadow-sm p-5 sm:p-7 space-y-3">
      <p class="text-sm font-semibold text-amber-800">Selectie in hercontrole · {{ budgetReviewDate }}</p>
      <h2 class="text-xl sm:text-2xl font-bold text-gray-900">Nog geen geverifieerde catalogusaanbevelingen</h2>
      <p class="text-gray-700 leading-relaxed">
        We hebben de zeven eerdere modellen opnieuw bekeken. Voor geen daarvan is op dit moment zowel de exacte
        Nederlandse uitvoering als een actuele nieuwprijs tot € 1.500 voldoende bevestigd.
        Ze blijven in de algemene catalogus als referentie, niet als koopadvies voor de Nederlandse openbare weg.
      </p>
      <p class="text-gray-700 leading-relaxed">
        Een gewone Nederlandse e-bike ondersteunt tijdens het trappen tot 25 km/u, heeft maximaal 250 W continu
        motorvermogen en mag zonder trappen niet harder ondersteunen dan 6 km/u. Voor andere voertuigcategorieën
        gelden andere eisen. Vraag de verkoper naar de exacte uitvoering en bijbehorende conformiteitsdocumentatie.
        <a :href="dutchEBikeRulesUrl" class="text-blue-700 underline break-words">Lees de regels van de Rijksoverheid</a>.
      </p>
    </section>

    <section class="rounded-2xl bg-white border border-gray-200 shadow-sm p-5 sm:p-7 space-y-3">
      <h2 class="text-xl font-bold text-gray-900">Een Nederlands prijsvoorbeeld om te onderzoeken</h2>
      <h3 class="font-semibold text-lg text-gray-900">Rockrider E-ACTV 100 – laag frame, parelgrijs</h3>
      <p class="text-gray-700">Decathlon-referentie 8893262. Op {{ budgetReviewDate }} stond deze uitvoering voor
        <strong>€ 999,99</strong> op de Nederlandse productpagina.
        De winkel vermeldt 356 Wh en maximaal 70 km in Eco, 50 km in Normaal en 30 km in Boost,
        onder vrij vlakke testomstandigheden zonder extra belading.</p>
      <p class="text-gray-700">Dit is een oriëntatievoorbeeld, geen geteste of gerangschikte catalogusaanbeveling.
        Beschikbaarheid per maat, actuele prijs en de conformiteit van de exacte geleverde uitvoering verdienen controle.</p>
      <div class="flex flex-wrap gap-x-4 gap-y-2 text-sm">
        <a href="https://www.decathlon.nl/p/elektrische-hybridefiets-e-actv-100-laag-frame-parelgrijs/356245/c200m8893262" class="text-blue-700 underline break-words">Productgegevens (Decathlon)</a>
        <a href="https://support.decathlon.nl/rockrider-e-actv-100" class="text-blue-700 underline break-words">Handleiding en ondersteuning</a>
      </div>
    </section>

    <section class="rounded-2xl bg-white border border-gray-200 shadow-sm p-5 sm:p-7 space-y-4">
      <h2 class="text-xl font-bold text-gray-900">Waarom de eerdere modellen niet in de koopselectie staan</h2>
      <ul class="grid gap-3 md:grid-cols-2" aria-label="Niet aanbevolen referentiemodellen">
        <li v-for="review in budgetRecordReviews" :key="review.id" class="rounded-xl border border-gray-200 bg-gray-50 p-4 space-y-2">
          <h3 class="font-semibold text-gray-900">{{ review.brand }} {{ review.model }}</h3>
          <p class="text-sm font-semibold text-amber-800">{{ review.status }}</p>
          <p class="text-sm text-gray-700 leading-relaxed">{{ review.reason }}</p>
          <div class="flex flex-wrap gap-x-3 gap-y-1">
            <a v-for="source in review.sources" :key="source.url" :href="source.url" class="text-sm text-blue-700 underline break-words">{{ source.label }}</a>
          </div>
        </li>
      </ul>
      <RouterLink to="/e-bikes" class="inline-flex text-blue-700 underline font-medium">Bekijk de algemene catalogus (niet gevalideerd als koopselectie)</RouterLink>
    </section>
  </div>
</template>
