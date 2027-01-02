import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { EBike } from '../types/ebike'

export const useComparisonStore = defineStore('comparison', () => {
  const comparisonItems = ref<EBike[]>([])
  const loading = ref(false)
  const error = ref<string | null>(null)

  const canAddMore = computed(() => comparisonItems.value.length < 4)
  const comparisonCount = computed(() => comparisonItems.value.length)

  function addToComparison(ebike: EBike) {
    if (comparisonItems.value.length >= 4) {
      error.value = 'Maximum 4 e-bikes kunnen vergeleken worden'
      return false
    }

    if (comparisonItems.value.find(e => e.id === ebike.id)) {
      error.value = 'Deze e-bike is al toegevoegd'
      return false
    }

    comparisonItems.value.push(ebike)
    error.value = null
    return true
  }

  function removeFromComparison(ebikeId: string) {
    const index = comparisonItems.value.findIndex(e => e.id === ebikeId)
    if (index > -1) {
      comparisonItems.value.splice(index, 1)
    }
    error.value = null
  }

  function clearComparison() {
    comparisonItems.value = []
    error.value = null
  }

  function isInComparison(ebikeId: string) {
    return comparisonItems.value.some(e => e.id === ebikeId)
  }

  return {
    comparisonItems,
    loading,
    error,
    canAddMore,
    comparisonCount,
    addToComparison,
    removeFromComparison,
    clearComparison,
    isInComparison
  }
})