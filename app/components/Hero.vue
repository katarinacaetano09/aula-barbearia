<template>
  <section class="min-h-screen">
    <div class="px-4 min-h-screen">
      <div class="flex flex-col md:flex-row items-center justify-center min-h-screen py-8 md:py-12">
        <!-- Texto -->
        <div class="w-full md:w-1/2 text-white space-y-6 text-center md:text-left px-4 mb-8 md:mb-0">
          <h1 class="text-4xl md:text-5xl font-bold leading-tight max-w-xl mx-auto md:mx-0">
            Experiência Premium em Barbearia
          </h1>
          <p class="text-lg md:text-xl text-gray-300 max-w-lg mx-auto md:mx-0">
            Transforme seu visual com nossos serviços exclusivos. Cortes modernos, 
            barba e um ambiente acolhedor para você se sentir único.
          </p>
          <div class="pt-4 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <BaseButton variant="primary">Agendar Horário</BaseButton>
            <BaseButton variant="secondary">Ver Serviços</BaseButton>
          </div>
        </div>

        <!-- Imagem -->
        <div class="w-full md:w-1/2 flex justify-center items-center px-4">
          <div class="rounded-lg h-[400px] md:h-[600px] w-[300px] md:w-[400px] overflow-hidden relative">
            <NuxtImg
              src="/images/barbeiro_hero.jpg"
              alt="Barbeiro profissional realizando corte"
              class="absolute inset-0 w-full h-full object-cover object-center"
              loading="eager"
              format="webp"
              quality="90"
            />
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script lang="ts">
export default {
  name: 'Hero'
}
</script>

<script setup lang="ts">
import BaseButton from '~/components/BaseButton.vue'
</script>
