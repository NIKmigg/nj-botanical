<template>
  <section ref="sectionEl" class="w-full flex flex-col items-center justify-start pt-32 pb-40">
    <!-- Back Button -->
    <button
      @click="handleClick"
      class="fixed top-30 left-6 z-40 btn btn-circle btn-lg backdrop-blur-md bg-base-200/70 hover:scale-110 transition-all"
    >
      <Icon icon="mdi:arrow-left" class="text-2xl" />
    </button>

    <!-- Content -->
    <div class="max-w-4xl w-full px-6 text-center">
      <!-- Title -->
      <h1 class="text-5xl product-name font-brand md:text-6xl font-brand mb-10">
        {{ localizedTitle }}
      </h1>

      <!-- Description -->
      <p class="text-lg opacity-80 leading-relaxed">
        {{ localizedDescription }}
      </p>

      <!-- Slot for extensions -->
      <slot />
    </div>
  </section>
</template>

<script lang="ts" setup>
  import { gsap } from 'gsap';
  import { MotionPathHelper, MotionPathPlugin, ScrollTrigger, SplitText } from 'gsap/all';
  import { computed, onBeforeUnmount, onMounted, ref } from 'vue';
  import type { ProductDto } from '@nj-botanical/shared';
  import { Icon } from '@iconify/vue';
  import { useI18n } from 'vue-i18n';
  import { getProductDescription, getProductTitle } from '@/utils/productTranslations';

  gsap.registerPlugin(ScrollTrigger, SplitText, MotionPathPlugin, MotionPathHelper);

  interface Props {
    product: ProductDto;
  }
  const props = defineProps<Props>();
  const { locale } = useI18n();
  const localizedTitle = computed(() => getProductTitle(props.product, locale.value));
  const localizedDescription = computed(() => getProductDescription(props.product, locale.value));

  const emit = defineEmits(['click']);
  function handleClick() {
    emit('click', overlay.value);
  }

  const overlay = ref<HTMLElement | null>(null);
  const card = ref<HTMLElement | null>(null);
</script>
