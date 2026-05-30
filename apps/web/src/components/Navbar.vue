<template>
  <nav class="fixed w-full backdrop-blur shadow-none z-50">
    <div class="flex items-center justify-between px-4 py-2 lg:py-4">
      <!-- Links: Hamburger (Mobile) / Logo (Desktop) -->
      <div class="flex items-center lg:hidden relative cursor-pointer">
        <!-- Hamburger -->
        <div
          class="w-8 h-8 text-white flex items-center justify-center transition-transform duration-300 ease-in-out hover:scale-110"
          @click="isDropdownOpen = !isDropdownOpen"
        >
          <Icon v-if="isDropdownOpen" icon="mdi:menu-open" class="text-9xl" />
          <Icon v-else icon="mdi:menu" class="text-9xl" />
        </div>
      </div>

      <!-- Logo (Mobile zentriert, Desktop links) -->
      <RouterLink
        to="/"
        class="absolute left-1/2 transform -translate-x-1/2 md:translate-x-0 lg:static lg:transform-none flex items-center"
      >
        <img
          :src="NJLogo"
          alt="NJ Logo"
          class="w-8 h-8 text-white transition-transform duration-300 ease-in-out hover:scale-110"
        />
      </RouterLink>

      <!-- Desktop Menü -->
      <div class="hidden lg:flex flex-1 justify-center">
        <ul class="menu menu-horizontal px-1 font-bold">
          <li class="text-white">
            <RouterLink to="/" class="hover:bg-transparent hover:scale-110">
              <Icon icon="mdi:home" class="text-3xl" />
              <a>{{ t('nav.home') }}</a>
            </RouterLink>
          </li>
          <li :class="authStore.isLoggedIn ? 'text-white' : 'text-neutral-400'">
            <RouterLink to="/products" class="hover:bg-transparent hover:scale-110">
              <Icon icon="mdi:sprout" class="text-3xl" />
              <a>{{ t('nav.plants') }}</a>
            </RouterLink>
          </li>
          <li :class="authStore.isLoggedIn ? 'text-white' : 'text-neutral-400'">
            <RouterLink to="/info" class="hover:bg-transparent hover:scale-110">
              <Icon icon="mdi:info" class="text-3xl" />
              <a>{{ t('nav.info') }}</a>
            </RouterLink>
          </li>
        </ul>
      </div>

      <!-- Navbar-End (Desktop & Mobile Icon rechts) -->
      <div class="flex items-center space-x-2 cursor-pointer">
        <RouterLink
          to="/cart"
          class="relative text-2xl hover:bg-transparent hover:scale-110"
          :class="[
            { 'animate-pulse': cartStore.showAddToCartFeedback },
            authStore.isLoggedIn ? 'text-white' : 'text-neutral-400',
          ]"
        >
          <Icon icon="mdi:cart" />
          <span
            v-if="cartStore.hasItems"
            class="absolute -top-2 -right-2 flex items-center justify-center min-w-5 h-5 px-1 bg-primary text-white text-xs font-bold rounded-full leading-none"
          >
            {{ cartStore.count }}
          </span>
        </RouterLink>
        <UserMenu />
      </div>
    </div>

    <!-- Mobile Dropdown -->
    <ul
      v-if="isDropdownOpen"
      class="lg:hidden menu menu-sm backdrop-blur p-2 flex flex-row w-full justify-around font-bold text-white"
    >
      <li>
        <RouterLink to="/" class="hover:bg-transparent hover:scale-110" @click="closeDropdown">
          <Icon icon="mdi:home" class="text-3xl" />
          {{ t('nav.home') }}
        </RouterLink>
      </li>
      <li :class="authStore.isLoggedIn ? 'text-white' : 'text-neutral-400'">
        <RouterLink
          to="/products"
          class="hover:bg-transparent hover:scale-110"
          @click="closeDropdown"
        >
          <Icon icon="mdi:sprout" class="text-3xl" />
          {{ t('nav.plants') }}
        </RouterLink>
      </li>
      <li :class="authStore.isLoggedIn ? 'text-white' : 'text-neutral-400'">
        <RouterLink to="/info" class="hover:bg-transparent hover:scale-110" @click="closeDropdown">
          <Icon icon="mdi:info" class="text-3xl" />
          {{ t('nav.info') }}
        </RouterLink>
      </li>
    </ul>
  </nav>
</template>

<script setup lang="ts">
  import { ref } from 'vue';
  import { Icon } from '@iconify/vue';
  import NJLogo from '@/assets/NJ.svg';
  import UserMenu from '@/components/UserMenu.vue';
  import { useAuthStore } from '@/stores/auth.store.ts';
  import { useCartStore } from '@/stores/cart.store';
  import { useI18n } from 'vue-i18n';

  const authStore = useAuthStore();
  const cartStore = useCartStore();
  const isDropdownOpen = ref(false);
  const { t } = useI18n();

  function closeDropdown() {
    isDropdownOpen.value = false;
  }
</script>
