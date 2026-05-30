<template>
  <div class="container mx-auto min-h-screen px-4 py-40">
    <div class="mb-8 justify-center text-center">
      <h1 class="text-4xl font-bold">{{ t('order.successTitle') }}</h1>
      <p class="text-base-content/70 mt-2">{{ t('order.successThanks') }}</p>
      <p class="text-base-content mt-8">{{ t('order.number') }}: {{ id }}</p>
      <p class="text-base-content/70 mt-2">
        {{ t('order.successHint') }}
      </p>
    </div>
  </div>
</template>

<script lang="ts" setup>
  import { useI18n } from 'vue-i18n';

  const { t } = useI18n();

  defineProps<{
    id: string;
  }>();
</script>
