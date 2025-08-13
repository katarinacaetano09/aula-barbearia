<template>
  <button 
    :class="[
      'font-bold py-3 px-8 rounded-lg transition duration-300',
      variant === 'primary' 
        ? 'bg-amber-600 hover:bg-amber-700 text-white' 
        : 'border-2 border-amber-600 text-amber-600 hover:bg-amber-600 hover:text-white'
    ]"
  >
    <slot></slot>
  </button>
</template>

<script lang="ts">
export default {
  name: 'BaseButton'
}
</script>

<script setup lang="ts">
defineProps<{
  variant?: 'primary' | 'secondary'
}>()
</script>
