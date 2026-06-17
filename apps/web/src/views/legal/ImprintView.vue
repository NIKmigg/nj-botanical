<template>
  <div>
    <section class="pt-40">
      <div class="container my-auto text-center mx-auto max-w-3xl">
        <p class="text-4xl font-bold mb-4">
          {{ $t('legal.imprint') }}
        </p>
      </div>
    </section>
    <section class="text-center">
      <div class="prose prose-lg max-w-4xl mx-auto px-4 my-45" v-html="content" />
    </section>
  </div>
</template>

<script setup lang="ts">
  import { computed } from 'vue';
  import { useI18n } from 'vue-i18n';
  import imprintDe from '@/legal/imprint.de.html?raw';
  import imprintEn from '@/legal/imprint.en.html?raw';

  const { locale } = useI18n();

  const content = computed(() => (locale.value === 'de' ? imprintDe : imprintEn));
</script>
