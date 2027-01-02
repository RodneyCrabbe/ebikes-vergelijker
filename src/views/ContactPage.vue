<script setup lang="ts">
import Header from '../components/common/Header.vue'
import Footer from '../components/common/Footer.vue'
</script>

<template>
  <div class="min-h-screen bg-white flex flex-col">
    <Header />

    <main class="pt-20 flex-1">
      <section class="relative py-16 overflow-hidden">
        <div class="absolute inset-0 bg-gradient-to-br from-primary-50 via-secondary-50 to-accent-50"></div>
        <div class="container mx-auto px-6 relative z-10">
          <div class="text-center max-w-3xl mx-auto">
            <h1 class="text-3xl md:text-5xl font-display font-bold text-gray-900 mb-6">Contactinformatie</h1>
            <p class="text-lg text-gray-700 mb-8 leading-relaxed">
              We hebben hier momenteel geen contactformulier of bevestigd telefoonnummer of e-mailadres beschikbaar.
              Je kunt op deze pagina geen bericht naar E-bikes Vergelijker sturen.
            </p>
          </div>
        </div>
      </section>

      <section class="py-12" aria-labelledby="next-steps-title">
        <div class="container mx-auto px-4 sm:px-6 max-w-5xl">
          <h2 id="next-steps-title" class="text-2xl md:text-3xl font-display font-bold text-gray-900 mb-6 text-center">
            Wat kun je wel doen?
          </h2>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <article class="glass-card p-6 flex flex-col">
              <h3 class="text-xl font-bold text-gray-900 mb-3">Een geschikte e-bike zoeken</h3>
              <p class="text-gray-600 mb-6 flex-1">
                Bekijk modellen in de catalogus en vergelijk hun vermelde specificaties. Controleer actuele prijzen en
                beschikbaarheid bij de aanbieder zelf.
              </p>
              <div class="flex flex-wrap gap-3">
                <RouterLink to="/e-bikes" class="btn-primary px-4 py-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2">
                  Bekijk e-bikes
                </RouterLink>
                <RouterLink to="/vergelijk" class="btn-glass px-4 py-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2">
                  Vergelijk e-bikes
                </RouterLink>
              </div>
            </article>
            <article class="glass-card p-6 flex flex-col">
              <h3 class="text-xl font-bold text-gray-900 mb-3">Een proefrit of service regelen</h3>
              <p class="text-gray-600 mb-6 flex-1">
                Neem voor een proefrit, onderhoud of productvragen rechtstreeks contact op met het merk of de fietsenwinkel.
                Op onze proefritpagina vind je voorbeelden van officiële merkpagina's.
              </p>
              <div>
                <RouterLink to="/afspraak" class="btn-primary px-4 py-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2">
                  Proefrit zoeken
                </RouterLink>
              </div>
            </article>
          </div>
        </div>
      </section>
    </main>

    <Footer />
  </div>
</template>
