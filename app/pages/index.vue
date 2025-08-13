<template>
  <main class="min-h-screen overflow-y-auto bg-gradient-to-br from-gray-900 via-gray-800 to-amber-900">
    <div class="container mx-auto">
      <Hero />
      <AboutSection />
      <ServicesSection />
      <ContactSection />
    </div>
  </main>
</template>

<script setup lang="ts">
import Hero from '~/components/Hero.vue'
import AboutSection from '~/components/AboutSection.vue'
import ServicesSection from '~/components/ServicesSection.vue'
import ContactSection from '~/components/ContactSection.vue'
</script>

<style>
html {
  scroll-behavior: smooth;
}
</style>
