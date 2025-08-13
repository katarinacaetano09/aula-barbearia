<template>
  <section class="py-16 md:py-24 bg-gray-900">
    <div class="px-4">
      <div class="text-center mb-12">
        <h2 class="text-3xl md:text-4xl font-bold text-white mb-4">
          Nossos Serviços
        </h2>
        <p class="text-gray-400 text-lg max-w-2xl mx-auto">
          Oferecemos uma variedade de cortes e estilos para atender ao seu gosto pessoal.
          Cada serviço é executado com precisão e atenção aos detalhes.
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
        <ServiceCard 
          imagePath="/images/fade-baixo.jpg"
          name="Fade Baixo"
          :price="45.00"
        />
        <ServiceCard 
          imagePath="/images/fade-medio.jpg"
          name="Fade Médio"
          :price="55.00"
        />
        <ServiceCard 
          imagePath="/images/fade-alto.jpg"
          name="Fade Alto"
          :price="50.00"
        />
        <ServiceCard 
          imagePath="/images/pompadour.jpg"
          name="Pompadour"
          :price="60.00"
        />
      </div>
    </div>
  </section>
</template>

<script lang="ts">
export default {
  name: 'ServicesSection'
}
</script>

<script setup lang="ts">
import ServiceCard from '~/components/ServiceCard.vue'
</script>
