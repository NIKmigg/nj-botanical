<template>
  <div class="min-h-screen py-40 px-6 flex items-center justify-center">
    <section class="max-w-3xl text-center space-y-6">
      <h1 class="text-5xl section-title">{{ t('info.title') }}</h1>
      <p class="text-lg opacity-80">
        {{ t('info.text') }}
      </p>
      <div class="flex flex-wrap justify-center gap-3">
        <span v-for="badge in badges" :key="badge" class="badge badge-outline">{{ badge }}</span>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
  import { computed } from 'vue';
  import { useI18n } from 'vue-i18n';

  const { t, tm, rt } = useI18n();
  const badges = computed(() => (tm('info.badges') as string[]).map((badge) => rt(badge)));
</script>
