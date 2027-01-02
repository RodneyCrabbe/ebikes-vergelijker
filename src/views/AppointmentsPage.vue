<script setup lang="ts">
import Header from '../components/common/Header.vue'
import Footer from '../components/common/Footer.vue'
</script>

<template>
  <div class="min-h-screen bg-gray-50 flex flex-col">
    <Header />

    <main class="flex-1 pt-24 pb-12">
      <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-10">
          <h1 class="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Proefrit zoeken</h1>
          <p class="text-lg text-gray-600 max-w-3xl mx-auto">
            Vergelijk eerst de e-bikes die bij je passen en zoek daarna een proefrit bij het merk of een fietsenwinkel.
          </p>
        </div>

        <section class="bg-blue-50 border border-blue-100 rounded-lg p-5 sm:p-6 mb-8" aria-labelledby="appointment-notice">
          <h2 id="appointment-notice" class="text-xl font-semibold text-gray-900 mb-2">
            Via E-bikes Vergelijker kun je nu geen afspraak aanvragen
          </h2>
          <p class="text-gray-700">
            We vragen op deze pagina geen contactgegevens. Regel een proefrit rechtstreeks bij het merk of een fietsenwinkel.
            Er wordt hier geen afspraak gemaakt of bevestigd.
          </p>
        </section>

        <section aria-labelledby="brand-ride-title">
          <h2 id="brand-ride-title" class="text-2xl font-bold text-gray-900 mb-3">Proefrit bij het merk zoeken</h2>
          <p class="text-gray-600 mb-6">
            Hieronder staan twee voorbeelden van officiële merkpagina's. Controleer bij het merk welk model op jouw locatie
            beschikbaar is. Er is geen reservering of beschikbaarheid bevestigd door E-bikes Vergelijker.
          </p>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <article class="bg-white rounded-lg shadow-sm border border-gray-200 p-6 flex flex-col">
              <h3 class="text-xl font-bold text-gray-900 mb-2">Gazelle</h3>
              <p class="text-gray-600 mb-5 flex-1">Bekijk de proefritmogelijkheden bij een Gazelle fietsenwinkel of testcenter.</p>
              <a
                href="https://www.gazelle.nl/proefrit"
                rel="noopener noreferrer"
                class="inline-flex justify-center rounded-md bg-blue-600 px-4 py-3 font-medium text-white hover:bg-blue-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
              >Naar de proefritpagina van Gazelle</a>
            </article>
            <article class="bg-white rounded-lg shadow-sm border border-gray-200 p-6 flex flex-col">
              <h3 class="text-xl font-bold text-gray-900 mb-2">VanMoof</h3>
              <p class="text-gray-600 mb-5 flex-1">Bekijk de testritmogelijkheden via de eigen partnerkaart van VanMoof.</p>
              <a
                href="https://www.vanmoof.com/nl-NL/test-rides"
                rel="noopener noreferrer"
                class="inline-flex justify-center rounded-md bg-blue-600 px-4 py-3 font-medium text-white hover:bg-blue-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
              >Naar de testritpagina van VanMoof</a>
            </article>
          </div>
          <p class="text-sm text-gray-600 mt-4">
            Je gaat naar de website van het merk zelf. Eventuele afspraken en gegevens worden daar geregeld, niet via dit platform.
            Staat jouw merk er niet tussen? Bekijk dan de officiële website van dat merk of vraag een fietsenwinkel naar proefritten.
          </p>
        </section>

        <div class="mt-10 flex flex-wrap gap-3 justify-center">
          <RouterLink to="/e-bikes" class="bg-white border border-gray-300 rounded-md px-5 py-3 font-medium text-gray-800 hover:border-blue-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600">
            Alle e-bikes bekijken
          </RouterLink>
          <RouterLink to="/vergelijk" class="bg-white border border-gray-300 rounded-md px-5 py-3 font-medium text-gray-800 hover:border-blue-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600">
            E-bikes vergelijken
          </RouterLink>
        </div>
      </div>
    </main>

    <Footer />
  </div>
</template>
