<template>
  <!-- Navbar -->
  <div class="navbar bg-transparent px-4">
    <div class="flex-1"></div>

    <!-- Dropdown -->
    <div class="dropdown dropdown-end cursor-auto">
      <label tabindex="0" class="hover:bg-transparent hover:scale-110 cursor-pointer">
        <div
          class="w-8 h-8 text-white flex items-center justify-center transition-transform duration-300 ease-in-out hover:scale-110"
        >
          <Icon icon="mdi-account" class="text-9xl" />
        </div>
      </label>

      <div tabindex="0" class="mt-3 z-1 card card-compact dropdown-content w-64 bg-base-200 shadow">
        <div class="card-body text-center">
          <h3 class="font-semibold">
            {{ authStore.user?.name || t('auth.guest') }}
          </h3>

          <p class="text-sm opacity-70 mt-1">
            {{ authStore.user?.email || '' }}
          </p>

          <div class="divider my-3"></div>

          <RouterLink to="/orders" class="btn btn-ghost">{{ t('auth.orders') }}</RouterLink>

          <button v-if="authStore.isLoggedIn" class="btn btn-ghost" @click="handleLogout">
            {{ t('auth.logout') }}
          </button>

          <button v-if="authStore.isLoggedIn" class="btn btn-ghost" @click="handleDeleteUser">
            {{ t('auth.deleteUser') }}
          </button>

          <button v-else class="btn btn-ghost" @click="openLogin">{{ t('auth.login') }}</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
  import { ref } from 'vue';
  import { useAuthStore } from '@/stores/auth.store.ts';
  import { useCartStore } from '@/stores/cart.store.ts';
  import router from '@/router';
  import { Icon } from '@iconify/vue';
  import { useI18n } from 'vue-i18n';

  const authStore = useAuthStore();
  const cartStore = useCartStore();
  const showLogin = ref<boolean>(false);
  const { t } = useI18n();

  const handleLogout = (): void => {
    authStore.logoutUser();
    cartStore.reset();
    router.push('/login');
  };

  const handleDeleteUser = async (): Promise<void> => {
    await authStore.deleteUser();
    cartStore.reset();
    router.push('/');
  };

  const openLogin = (): void => {
    router.push('/login');
  };

  const closeDialog = (): void => {
    showLogin.value = false;
  };
</script>
