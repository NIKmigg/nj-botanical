<template>
  <Transition
    enter-active-class="transition-opacity duration-200"
    enter-from-class="opacity-0"
    enter-to-class="opacity-100"
    leave-active-class="transition-opacity duration-150"
    leave-from-class="opacity-100"
    leave-to-class="opacity-0"
  >
    <div
      v-if="loading"
      class="fixed inset-0 z-9999 flex items-center justify-center min-h-screen"
      :class="transparent ? '' : 'bg-black/30 backdrop-blur-sm'"
    >
      <div class="flex flex-col items-center gap-3">
        <span class="loading loading-dots loading-xl"></span>
        <p v-if="text" class="text-sm text-base-content/80">{{ text }}</p>
      </div>
    </div>
  </Transition>
</template>

<script lang="ts" setup>
  import { ref, watch } from 'vue';

  const props = defineProps<{
    loading: boolean;
    text?: string;
    transparent?: boolean; // optional: ohne dunklen Hintergrund
  }>();

  const visible = ref(false);
  let timeout: number | null = null;

  watch(
    () => props.loading,
    (v) => {
      if (v) {
        timeout = window.setTimeout(() => {
          visible.value = true;
        }, 200);
      } else {
        visible.value = false;
        if (timeout) clearTimeout(timeout);
      }
    },
    { immediate: true },
  );
</script>
