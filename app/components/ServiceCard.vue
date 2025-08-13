<template>
  <div class="bg-white rounded-2xl overflow-hidden shadow-xl transform hover:scale-105 transition-transform duration-300">
    <div class="aspect-square overflow-hidden">
      <NuxtImg
        :src="imagePath"
        :alt="name"
        class="w-full h-full object-cover"
        loading="lazy"
        format="webp"
        quality="90"
      />
    </div>
    <div class="p-6 bg-white">
      <h3 class="text-xl font-semibold text-gray-800 mb-2">{{ name }}</h3>
      <p class="text-2xl font-bold text-amber-600">R$ {{ price.toFixed(2) }}</p>
    </div>
  </div>
</template>

<script lang="ts">
export default {
  name: 'ServiceCard'
}
</script>

<script setup lang="ts">
defineProps<{
  imagePath: string
  name: string
  price: number
}>()
</script>
