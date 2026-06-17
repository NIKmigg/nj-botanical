<template>
  <div>
    <section class="pt-40">
      <div class="container my-auto text-center mx-auto max-w-3xl">
        <p class="text-4xl font-bold mb-4">
          {{ $t('legal.privacy') }}
        </p>
      </div>
    </section>
    <section>
      <div class="prose prose-lg max-w-4xl mx-auto px-4 py-30" v-html="content" />
    </section>
  </div>
</template>

<script setup lang="ts">
  import { computed } from 'vue';
  import { useI18n } from 'vue-i18n';
  import privacyDe from '@/legal/privacy.de.html?raw';
  import privacyEn from '@/legal/privacy.en.html?raw';

  const { locale } = useI18n();

  const content = computed(() => (locale.value === 'de' ? privacyDe : privacyEn));
</script>
