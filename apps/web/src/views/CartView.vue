<template>
  <div class="py-40 min-h-screen">
    <div class="mb-8 justify-center text-center">
      <h1 class="text-4xl font-bold">{{ t('cart.title') }}</h1>
      <p class="text-base-content/70 mt-2">{{ t('cart.intro') }}</p>
    </div>
    <div v-if="cartStore.hasItems" class="max-w-4xl mx-auto space-y-6 p-4">
      <RouterLink to="/products" class="btn btn-primary text-white">
        {{ t('cart.toProducts') }}
      </RouterLink>
      <CartItemCard
        v-for="item in items"
        :key="item.productId"
        :item="item"
        @update-qty="updateQty"
        @remove-item="removeItem"
      />
      <div class="mx-5 divider divider-end divider-neutral text-neutral">{{ t('cart.total') }}</div>
      <div class="flex justify-end">
        <span class="font-bold text-2xl whitespace-nowrap">
          {{ formatCurrencyFromCents(total) }}
        </span>
      </div>
      <div class="flex justify-end mt-4">
        <RouterLink to="/order" class="btn btn-primary w-fit mt-10 text-white">
          {{ t('cart.checkout') }}
          <Icon icon="mdi:package-variant-closed" class="text-2xl" />
        </RouterLink>
      </div>
    </div>
    <div v-else class="flex flex-col text-center items-center text-xl opacity-80 p-4">
      <a>{{ t('cart.empty') }}</a>
      <RouterLink to="/products" class="btn btn-primary w-fit mt-10 text-white">
        {{ t('cart.toProducts') }}
      </RouterLink>
    </div>
  </div>
</template>

<script lang="ts" setup>
  import CartItemCard from '@/components/CartItemCard.vue';
  import { useCartStore } from '@/stores/cart.store';
  import { storeToRefs } from 'pinia';
  import type { CartItemDto } from '@nj-botanical/shared';
  import { formatCurrencyFromCents } from '@/utils/currency';
  import { Icon } from '@iconify/vue';
  import { computed, onMounted } from 'vue';
  import { useI18n } from 'vue-i18n';

  const cartStore = useCartStore();
  const { t } = useI18n();

  const { items } = storeToRefs(cartStore);

  const total = computed(() => items.value.reduce((sum, item) => sum + item.price * item.qty, 0));

  function updateQty(productId: CartItemDto['productId'], qty: CartItemDto['qty']) {
    cartStore.setQty(productId, qty);
  }

  function removeItem(productId: CartItemDto['productId']) {
    cartStore.removeItem(productId);
  }

  onMounted(async () => {
    try {
      await cartStore.load();
    } catch {}
  });
</script>
