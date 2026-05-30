<template>
  <div class="container mx-auto max-w-5xl px-4 py-40 min-h-screen">
    <div class="mb-8 justify-center text-center">
      <h1 class="text-4xl font-bold">{{ t('order.listTitle') }}</h1>
      <p class="text-base-content/70 mt-2">{{ t('order.listIntro') }}</p>
    </div>

    <div v-if="!orderStore.orders.length" class="text-center text-base-content/70">
      {{ t('order.empty') }}
    </div>

    <div v-else class="space-y-4">
      <OrderInfo v-for="order in orderStore.orders" :key="order.id" :order="order" />
    </div>
  </div>
</template>
<script setup lang="ts">
  import { useOrderStore } from '@/stores/order.store';
  import OrderInfo from '@/components/OrderInfo.vue';
  import { onMounted } from 'vue';
  import { useI18n } from 'vue-i18n';

  const orderStore = useOrderStore();
  const { t } = useI18n();

  onMounted(() => {
    orderStore.loadOrders();
  });
</script>
