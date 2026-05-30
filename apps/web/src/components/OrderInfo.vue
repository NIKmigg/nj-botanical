<template>
  <details class="collapse collapse-arrow bg-base-100">
    <summary class="collapse-title font-semibold">
      [{{ t(`order.status.${order.status}`) }}]
      <strong>{{ t('order.orderedAt', { date: formatGermanDateTime(order.createdAt) }) }}</strong>
    </summary>
    <div class="collapse-content text-sm">
      <div class="mb-4">
        <p>
          <strong>{{ t('order.number') }}:</strong> {{ order.id }}
        </p>
        <p>
          <strong>{{ t('order.statusLabel') }}:</strong> {{ t(`order.status.${order.status}`) }}
        </p>
        <div class="divider divider-neutral text-neutral">{{ t('order.addresses') }}</div>
        <p>
          <strong>{{ t('order.shippingAddress') }}:</strong> {{ order.shippingAddress.street }}
          {{ order.shippingAddress.houseNumber }}, {{ order.shippingAddress.zip }}
          {{ order.shippingAddress.city }}
        </p>
        <p>
          <strong>{{ t('order.billingAddress') }}:</strong> {{ order.billingAddress.street }}
          {{ order.billingAddress.houseNumber }}, {{ order.billingAddress.zip }}
          {{ order.billingAddress.city }}
        </p>
        <div v-if="order.comment" class="divider divider-neutral text-neutral">
          {{ t('order.comment') }}
        </div>
        <p v-if="order.comment">{{ order.comment }}</p>
        <div class="divider divider-neutral text-neutral">{{ t('order.items') }}</div>
        <ul class="list text-lg text-base-content/70">
          <li v-for="item in order.items" :key="item.productId">
            <OrderItemInfo :item="item" />
          </li>
        </ul>
        <div class="divider divider-end divider-neutral text-neutral">{{ t('cart.total') }}</div>
        <p class="text-lg font-bold text-right">{{ formatCurrencyFromCents(order.total) }}</p>
        <br />
      </div>
    </div>
  </details>
</template>

<script setup lang="ts">
  import type { OrderDto } from '@nj-botanical/shared';
  import { formatGermanDateTime } from '@/utils/date';
  import { formatCurrencyFromCents } from '@/utils/currency';
  import OrderItemInfo from '@/components/OrderItemInfo.vue';
  import { i18n } from '@/i18n';

  const t = i18n.global.t;

  defineProps<{
    order: OrderDto;
  }>();
</script>
