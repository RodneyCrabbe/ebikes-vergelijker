<script setup lang="ts">
import { onMounted, defineAsyncComponent } from 'vue'
import { useScrollAnimations } from '../composables/useScrollAnimations'
import Header from '../components/common/Header.vue'
import Footer from '../components/common/Footer.vue'

// Lazy load AI Chatbot only when needed
const EnhancedAIChatbot = defineAsyncComponent(() => import('../components/EnhancedAIChatbot.vue'))

useScrollAnimations()

onMounted(() => {
  // Set page title for SEO
  document.title = 'Over Ons - E-Bike Vergelijker | Demonstratie van de e-bikevergelijker'
  
  // Add meta description
  const metaDescription = document.querySelector('meta[name="description"]')
  if (metaDescription) {
    metaDescription.setAttribute('content', 'Ontdek het concept, de functies en ontwikkelrichting van E-Bike Vergelijker.')
  }
})
</script>

<template>
  <div class="min-h-screen bg-white flex flex-col">
    <Header />

    <main class="pt-20 flex-1">
      <!-- Hero Section -->
      <section class="relative py-16 overflow-hidden bg-white">
        <div class="parallax-layer absolute inset-0 bg-gradient-to-br from-primary-50 via-secondary-50 to-accent-50" data-speed="0.5"></div>
        
        <div class="container mx-auto px-6 relative z-10">
          <div class="scroll-reveal text-center max-w-3xl mx-auto">
            <h1 class="text-4xl md:text-5xl font-display font-bold text-gray-900 mb-6">
              Over E-Bike Vergelijker
            </h1>
            <p class="text-lg md:text-xl text-gray-600 mb-8 leading-relaxed">
              Een demonstratie van een platform voor het vergelijken van e-bikes
            </p>
            <div class="flex flex-col sm:flex-row justify-center gap-4">
              <RouterLink
                to="/e-bikes"
                class="btn-primary px-8 py-3 text-base"
              >
                Ontdek E-Bikes
              </RouterLink>
              <RouterLink
                to="/contact"
                class="btn-glass px-8 py-3 text-base"
              >
                Neem Contact Op
              </RouterLink>
            </div>
          </div>
        </div>
      </section>

      <!-- Mission & Vision Section -->
      <section class="py-16 relative">
        <div class="container mx-auto px-6">
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <!-- Mission -->
            <div class="scroll-reveal">
              <div class="glass-card p-8 card-interactive">
                <div class="text-4xl mb-6 text-primary-500">🎯</div>
                <h2 class="text-2xl font-display font-bold text-gradient mb-4">Onze Missie</h2>
                <p class="text-base text-text-secondary leading-relaxed mb-4">
                  Het doel van dit concept is e-bikegegevens overzichtelijk te presenteren.
                  De demo laat zien hoe je modellen kunt zoeken en vergelijken op basis van beschikbare specificaties.
                  Controleer prijzen en actuele gegevens altijd bij de aanbieder.
                </p>
                <ul class="space-y-2 text-text-secondary text-sm">
                  <li class="flex items-center">
                    <span class="text-primary-500 mr-2">✓</span>
                    Prijsinformatie in de catalogus
                  </li>
                  <li class="flex items-center">
                    <span class="text-primary-500 mr-2">✓</span>
                    Beschikbare modelgegevens
                  </li>
                  <li class="flex items-center">
                    <span class="text-primary-500 mr-2">✓</span>
                    Vergelijken naar eigen voorkeur
                  </li>
                </ul>
              </div>
            </div>

            <!-- Vision -->
            <div class="scroll-reveal" style="animation-delay: 0.2s;">
              <div class="glass-card p-8 card-interactive">
                <div class="text-4xl mb-6 text-secondary-500">🔮</div>
                <h2 class="text-2xl font-display font-bold text-gradient mb-4">Onze Visie</h2>
                <p class="text-base text-text-secondary leading-relaxed mb-4">
                  Wij streven ernaar om Nederland's toonaangevende e-bike platform te worden, 
                  waar technologie en menselijke expertise samenkomen om duurzame mobiliteit 
                  voor iedereen toegankelijk te maken.
                </p>
                <div class="bg-gradient-to-r from-primary-100 to-secondary-100 p-4 rounded-lg">
                  <h3 class="text-base font-bold text-text-primary mb-2">Ontwikkelrichting</h3>
                  <ul class="space-y-1 text-text-secondary text-sm">
                    <li>• Gebruiksvriendelijk zoeken</li>
                    <li>• Catalogus uitbreiden en actualiseren</li>
                    <li>• Bronnen en gebruikersfeedback verifiëren</li>
                    <li>• Aandacht voor duurzame mobiliteit</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Team Section -->
      <section class="py-16 parallax-section relative">
        <div class="parallax-layer absolute inset-0 bg-gradient-to-b from-secondary-50/50 to-primary-50/50" data-speed="0.3"></div>
        
        <div class="container mx-auto px-6 relative z-10">
          <div class="scroll-reveal text-center mb-12">
            <h2 class="text-3xl md:text-4xl font-display font-bold text-gradient mb-4">
              Onderdelen van het Concept
            </h2>
            <p class="text-lg text-text-secondary max-w-2xl mx-auto">
              Zes aandachtspunten voor het ontwikkelen van de vergelijker. Dit zijn functies en ambities, geen teamprofielen.
            </p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <!-- Team Member 1 -->
            <div class="scroll-reveal glass-card p-6 card-interactive group">
              <div class="text-center mb-4">
                <div class="w-16 h-16 bg-gradient-to-br from-primary-400 to-secondary-400 rounded-full mx-auto mb-3 flex items-center justify-center text-xl font-bold text-white">
                  PC
                </div>
                <h3 class="text-lg font-bold text-text-primary">Productconcept</h3>
                <p class="text-primary-600 font-semibold text-sm">Ontwikkelrichting</p>
              </div>
              <p class="text-text-secondary text-center leading-relaxed text-sm">
                Een duidelijk overzicht van modellen en criteria voor verschillende soorten fietsgebruik.
              </p>
              <div class="flex justify-center mt-3 space-x-2">
                <span class="px-2 py-1 bg-primary-100 text-primary-700 rounded-full text-xs">Catalogus</span>
                <span class="px-2 py-1 bg-secondary-100 text-secondary-700 rounded-full text-xs">Concept</span>
              </div>
            </div>

            <!-- Team Member 2 -->
            <div class="scroll-reveal glass-card p-6 card-interactive group" style="animation-delay: 0.1s;">
              <div class="text-center mb-4">
                <div class="w-16 h-16 bg-gradient-to-br from-accent-400 to-primary-400 rounded-full mx-auto mb-3 flex items-center justify-center text-xl font-bold text-white">
                  TE
                </div>
                <h3 class="text-lg font-bold text-text-primary">Technologie</h3>
                <p class="text-primary-600 font-semibold text-sm">Vergelijkingsfuncties</p>
              </div>
              <p class="text-text-secondary text-center leading-relaxed text-sm">
                De interface combineert zoekfilters, modelinformatie en een voorbeeldassistent.
              </p>
              <div class="flex justify-center mt-3 space-x-2">
                <span class="px-2 py-1 bg-accent-100 text-accent-700 rounded-full text-xs">Techniek</span>
                <span class="px-2 py-1 bg-primary-100 text-primary-700 rounded-full text-xs">Assistent</span>
              </div>
            </div>

            <!-- Team Member 3 -->
            <div class="scroll-reveal glass-card p-6 card-interactive group" style="animation-delay: 0.2s;">
              <div class="text-center mb-4">
                <div class="w-16 h-16 bg-gradient-to-br from-secondary-400 to-accent-400 rounded-full mx-auto mb-3 flex items-center justify-center text-xl font-bold text-white">
                  MG
                </div>
                <h3 class="text-lg font-bold text-text-primary">Modelgegevens</h3>
                <p class="text-primary-600 font-semibold text-sm">Specificaties</p>
              </div>
              <p class="text-text-secondary text-center leading-relaxed text-sm">
                Aandacht voor het ordenen en actualiseren van specificaties; geen claim van persoonlijke producttests.
              </p>
              <div class="flex justify-center mt-3 space-x-2">
                <span class="px-2 py-1 bg-secondary-100 text-secondary-700 rounded-full text-xs">Data</span>
                <span class="px-2 py-1 bg-accent-100 text-accent-700 rounded-full text-xs">Modellen</span>
              </div>
            </div>

            <!-- Team Member 4 -->
            <div class="scroll-reveal glass-card p-6 card-interactive group" style="animation-delay: 0.3s;">
              <div class="text-center mb-4">
                <div class="w-16 h-16 bg-gradient-to-br from-primary-400 to-accent-400 rounded-full mx-auto mb-3 flex items-center justify-center text-xl font-bold text-white">
                  UX
                </div>
                <h3 class="text-lg font-bold text-text-primary">Gebruikservaring</h3>
                <p class="text-primary-600 font-semibold text-sm">Interface</p>
              </div>
              <p class="text-text-secondary text-center leading-relaxed text-sm">
                Een overzichtelijke presentatie van zoekresultaten en vergelijkingscriteria.
              </p>
              <div class="flex justify-center mt-3 space-x-2">
                <span class="px-2 py-1 bg-primary-100 text-primary-700 rounded-full text-xs">Design</span>
                <span class="px-2 py-1 bg-accent-100 text-accent-700 rounded-full text-xs">UX</span>
              </div>
            </div>

            <!-- Team Member 5 -->
            <div class="scroll-reveal glass-card p-6 card-interactive group" style="animation-delay: 0.4s;">
              <div class="text-center mb-4">
                <div class="w-16 h-16 bg-gradient-to-br from-accent-400 to-secondary-400 rounded-full mx-auto mb-3 flex items-center justify-center text-xl font-bold text-white">
                  KH
                </div>
                <h3 class="text-lg font-bold text-text-primary">Keuzehulp</h3>
                <p class="text-primary-600 font-semibold text-sm">Voorbeeldassistent</p>
              </div>
              <p class="text-text-secondary text-center leading-relaxed text-sm">
                De demo toont hulpmiddelen bij het vergelijken, geen belofte van persoonlijke klantenservice.
              </p>
              <div class="flex justify-center mt-3 space-x-2">
                <span class="px-2 py-1 bg-accent-100 text-accent-700 rounded-full text-xs">Keuzehulp</span>
                <span class="px-2 py-1 bg-secondary-100 text-secondary-700 rounded-full text-xs">Demo</span>
              </div>
            </div>

            <!-- Team Member 6 -->
            <div class="scroll-reveal glass-card p-6 card-interactive group" style="animation-delay: 0.5s;">
              <div class="text-center mb-4">
                <div class="w-16 h-16 bg-gradient-to-br from-secondary-400 to-primary-400 rounded-full mx-auto mb-3 flex items-center justify-center text-xl font-bold text-white">
                  IN
                </div>
                <h3 class="text-lg font-bold text-text-primary">Informatie</h3>
                <p class="text-primary-600 font-semibold text-sm">Toegankelijkheid</p>
              </div>
              <p class="text-text-secondary text-center leading-relaxed text-sm">
                Het concept wil e-bikeinformatie toegankelijk maken voor mensen die zich oriënteren.
              </p>
              <div class="flex justify-center mt-3 space-x-2">
                <span class="px-2 py-1 bg-secondary-100 text-secondary-700 rounded-full text-xs">Informatie</span>
                <span class="px-2 py-1 bg-primary-100 text-primary-700 rounded-full text-xs">Oriëntatie</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Values Section -->
      <section class="py-16 relative">
        <div class="container mx-auto px-6">
          <div class="scroll-reveal text-center mb-12">
            <h2 class="text-3xl md:text-4xl font-display font-bold text-gradient mb-4">
              Onze Waarden
            </h2>
            <p class="text-lg text-text-secondary max-w-2xl mx-auto">
              De principes die richting geven aan de ontwikkeling van dit concept.
            </p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div class="scroll-reveal glass-card p-6 card-interactive text-center group">
              <div class="text-3xl mb-4 group-hover:scale-110 transition-transform duration-300">🔍</div>
              <h3 class="text-lg font-bold mb-3 text-text-primary">Transparantie</h3>
              <p class="text-text-secondary leading-relaxed text-sm">
                Duidelijkheid over beschikbare gegevens en hun beperkingen.
              </p>
            </div>

            <div class="scroll-reveal glass-card p-6 card-interactive text-center group" style="animation-delay: 0.1s;">
              <div class="text-3xl mb-4 group-hover:scale-110 transition-transform duration-300">🌱</div>
              <h3 class="text-lg font-bold mb-3 text-text-primary">Duurzaamheid</h3>
              <p class="text-text-secondary leading-relaxed text-sm">
                We geloven in een groenere toekomst en promoten duurzame 
                mobiliteitsoplossingen.
              </p>
            </div>

            <div class="scroll-reveal glass-card p-6 card-interactive text-center group" style="animation-delay: 0.2s;">
              <div class="text-3xl mb-4 group-hover:scale-110 transition-transform duration-300">🤝</div>
              <h3 class="text-lg font-bold mb-3 text-text-primary">Vertrouwen</h3>
              <p class="text-text-secondary leading-relaxed text-sm">
                Gebruikers moeten hun keuzes zelf kunnen maken en gegevens bij de aanbieder kunnen controleren.
              </p>
            </div>

            <div class="scroll-reveal glass-card p-6 card-interactive text-center group" style="animation-delay: 0.3s;">
              <div class="text-3xl mb-4 group-hover:scale-110 transition-transform duration-300">🚀</div>
              <h3 class="text-lg font-bold mb-3 text-text-primary">Innovatie</h3>
              <p class="text-text-secondary leading-relaxed text-sm">
                We willen de beschikbare vergelijkingstools blijven verbeteren.
              </p>
            </div>
          </div>
        </div>
      </section>

      <!-- Stats Section -->
      <section class="py-16 animated-gradient text-white relative overflow-hidden">
        <div class="parallax-layer absolute inset-0 opacity-20" data-speed="0.4">
          <div class="absolute top-1/4 left-1/4 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
          <div class="absolute bottom-1/4 right-1/4 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
        </div>

        <div class="container mx-auto px-6 relative z-10">
          <div class="scroll-reveal text-center mb-12">
            <h2 class="text-3xl md:text-4xl font-display font-bold mb-4">
              De Demo in Vier Stappen
            </h2>
            <p class="text-lg font-light max-w-2xl mx-auto">
              Ontdek wat je in dit concept kunt verkennen
            </p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div class="scroll-reveal text-center">
              <div class="text-4xl font-bold mb-3">Zoek</div>
              <div class="text-lg font-semibold mb-1">Catalogus</div>
              <div class="text-white/80 text-sm">Beschikbare modellen</div>
            </div>

            <div class="scroll-reveal text-center" style="animation-delay: 0.1s;">
              <div class="text-4xl font-bold mb-3">Filter</div>
              <div class="text-lg font-semibold mb-1">Voorkeuren</div>
              <div class="text-white/80 text-sm">Kies je criteria</div>
            </div>

            <div class="scroll-reveal text-center" style="animation-delay: 0.2s;">
              <div class="text-4xl font-bold mb-3">Vergelijk</div>
              <div class="text-lg font-semibold mb-1">Specificaties</div>
              <div class="text-white/80 text-sm">Bekijk verschillen</div>
            </div>

            <div class="scroll-reveal text-center" style="animation-delay: 0.3s;">
              <div class="text-4xl font-bold mb-3">Demo</div>
              <div class="text-lg font-semibold mb-1">Assistent</div>
              <div class="text-white/80 text-sm">Voorbeeldfunctie</div>
            </div>
          </div>
        </div>
      </section>

      <!-- CTA Section -->
      <section class="py-16 relative">
        <div class="container mx-auto px-6">
          <div class="scroll-reveal glass-card p-8 text-center max-w-3xl mx-auto">
            <h2 class="text-3xl md:text-4xl font-display font-bold text-gradient mb-6">
              Klaar om jouw Perfecte E-Bike te Vinden?
            </h2>
            <p class="text-lg text-text-secondary mb-8 leading-relaxed">
              Verken de catalogus en vergelijk de beschikbare modellen in deze demonstratie.
            </p>
            <div class="flex flex-col sm:flex-row justify-center gap-4">
              <RouterLink
                to="/e-bikes"
                class="btn-primary px-8 py-4 text-base"
              >
                Start E-Bike Zoeken
              </RouterLink>
              <RouterLink
                to="/contact"
                class="btn-glass px-8 py-4 text-base"
              >
                Neem Contact Op
              </RouterLink>
            </div>
          </div>
        </div>
      </section>
    </main>

    <Footer />
    
    <!-- Enhanced AI Chatbot -->
    <EnhancedAIChatbot />
  </div>
</template>

<style scoped>
/* Additional component-specific styles */
.text-gradient {
  background: linear-gradient(135deg, #3b82f6, #8b5cf6, #06b6d4);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}
</style>
