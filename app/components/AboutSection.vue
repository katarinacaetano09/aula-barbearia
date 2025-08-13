<template>
  <section class="py-16 md:py-24 bg-gray-100">
    <div class="flex flex-col md:flex-row items-center justify-between gap-8 px-4">
      <!-- Imagem lado esquerdo -->
      <div class="w-full md:w-1/2 flex justify-center order-2 md:order-1">
        <div class="rounded-3xl h-[600px] w-[450px] overflow-hidden relative shadow-xl">
          <NuxtImg
            src="/images/frente.png"
            alt="Fachada da nossa barbearia"
            class="absolute inset-0 w-full h-full object-cover object-center"
            loading="lazy"
            format="webp"
            quality="90"
          />
        </div>
      </div>

      <!-- Texto lado direito -->
      <div class="w-full md:w-1/2 space-y-6 order-1 md:order-2">
        <h2 class="text-3xl md:text-4xl font-bold text-gray-800">
          Tradição & Excelência em Barbearia
        </h2>
        <div class="space-y-4 text-gray-600">
          <p class="text-lg">
            Com mais de uma década de experiência, nos dedicamos a oferecer serviços de alta qualidade em um ambiente acolhedor e sofisticado.
          </p>
          <p class="text-lg">
            Nossa equipe de profissionais altamente qualificados combina técnicas tradicionais com tendências modernas, garantindo que cada cliente saia com um visual impecável e personalizado.
          </p>
          <p class="text-lg">
            Mais que uma barbearia, somos um espaço onde tradição encontra modernidade, onde cada corte conta uma história e cada cliente é tratado com exclusividade.
          </p>
        </div>
        <div class="pt-6">
          <BaseButton variant="primary">Conheça Nossa História</BaseButton>
        </div>
      </div>
    </div>
  </section>
</template>

<script lang="ts">
export default {
  name: 'AboutSection'
}
</script>

<script setup lang="ts">
import BaseButton from '~/components/BaseButton.vue'
</script>
