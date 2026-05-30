<template>
  <div class="fixed inset-0 -z-10">
    <img :src="bgImage" class="w-full h-full object-cover blur-xl scale-110 brightness-50" />
    <div class="absolute inset-0 bg-black/60"></div>
  </div>
  <Navbar />
  <router-view v-slot="{ Component, route }">
    <transition name="page" mode="out-in" @enter="onEnter" @leave="onLeave">
      <component :is="Component" :key="route.fullPath" />
    </transition>
  </router-view>
  <Footer />
  <Alert />
  <AppLoader :loading="isLoading" />
</template>

<style scoped></style>

<script setup lang="ts">
  import bgImage from '@/assets/garden-hero.png';
  import Navbar from '@/components/Navbar.vue';
  import Alert from '@/components/Alert.vue';
  import AppLoader from '@/components/Loader.vue';
  import { gsap } from 'gsap';
  import { onMounted, computed } from 'vue';
  import { useAuthStore } from '@/stores/auth.store';
  import { useCartStore } from '@/stores/cart.store';
  import Footer from './components/Footer.vue';
  import { useProductsStore } from './stores/product.store';
  import { useOrderStore } from './stores/order.store';

  const authStore = useAuthStore();
  const cartStore = useCartStore();
  const productsStore = useProductsStore();
  const orderStore = useOrderStore();

  const isLoading = computed(() => {
    return cartStore.loading || productsStore.loading || orderStore.loading;
  });

  onMounted(async () => {
    if (authStore.isLoggedIn && !cartStore.cart) {
      await cartStore.load();
    }
  });

  function onEnter(el: Element, done: () => void) {
    gsap.fromTo(
      el,
      {
        opacity: 0,
        y: 40,
      },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        ease: 'power3.out',
        onComplete: done,
      },
    );
  }

  function onLeave(el: Element, done: () => void) {
    gsap.to(el, {
      opacity: 0,
      y: -40,
      duration: 0.4,
      ease: 'power3.in',
      onComplete: done,
    });
  }
</script>
