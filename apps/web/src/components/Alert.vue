<template>
  <transition name="fade">
    <div
      v-if="alertStore.show"
      role="alert"
      :class="[
        'alert alert-soft fixed bottom-8 left-1/2 transform -translate-x-1/2 max-w-md w-full text-center z-9999',
        alertTypeClass,
      ]"
    >
      {{ alertStore.message }}
    </div>
  </transition>
</template>

<script setup lang="ts">
  import { useAlertStore } from '@/stores/alert.store';
  import { computed } from 'vue';
  const alertStore = useAlertStore();

  const typeClasses = {
    success: 'alert-success',
    error: 'alert-error',
    warning: 'alert-warning',
    info: 'alert-info',
  };

  const alertTypeClass = computed(() => typeClasses[alertStore.type] || 'alert-info');
</script>

<style>
  .fade-enter-active,
  .fade-leave-active {
    transition: opacity 0.3s;
  }
  .fade-enter-from,
  .fade-leave-to {
    opacity: 0;
  }
</style>
