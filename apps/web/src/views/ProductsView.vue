<template>
  <div>
    <section
      ref="productsSection"
      class="overflow-hidden pt-40 min-h-screen flex flex-wrap items-center justify-center"
    >
      <ProductCard
        ref="cardRefs"
        v-for="p in products"
        :key="p.id"
        :product="p"
        @open="onCardClick"
        @add-to-cart="addToCart"
      />
    </section>
  </div>
</template>

<script lang="ts" setup>
  import ProductCard from '@/components/ProductCard.vue';
  import { useProductsStore } from '@/stores/product.store';
  import { useCartStore } from '@/stores/cart.store';
  import { storeToRefs } from 'pinia';
  import { onMounted } from 'vue';
  import { useRouter } from 'vue-router';
  import type { ProductDto } from '@nj-botanical/shared';

  const productsStore = useProductsStore();
  const cartStore = useCartStore();
  const { items: products, loading } = storeToRefs(productsStore);

  const router = useRouter();

  onMounted(() => {
    productsStore.fetch();
  });

  function onCardClick(slug: ProductDto['slug']) {
    router.push({
      name: 'product-detail',
      params: { slug },
    });
  }

  function addToCart(
    productId: ProductDto['id'],
    variantId: ProductDto['variants'][number]['id'],
    qty: number,
  ) {
    cartStore.addItem(productId, variantId, qty);
  }
</script>
