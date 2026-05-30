<template>
  <div class="min-h-screen flex items-center justify-center">
    <div class="bg-base-100 p-8 rounded-lg shadow-lg w-96 max-w-full">
      <h3 class="text-xl font-semibold mb-5 text-center">
        {{ mode === 'login' ? 'Login' : 'Register' }}
      </h3>

      <AuthForm :mode="mode" :loading="loading" @submit="handleSubmit" />

      <div class="mt-5 text-center">
        <button
          type="button"
          class="font-bold hover:text-primary focus:outline-none focus:text-primary"
          @click="toggleMode"
        >
          {{ mode === 'login' ? 'Create account' : 'Back to login' }}
        </button>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
  import { ref } from 'vue';
  import AuthForm, { type AuthFormData, type AuthMode } from '@/components/AuthForm.vue';
  import { useAuthStore } from '@/stores/auth.store.ts';
  import { useCartStore } from '@/stores/cart.store.ts';
  import { useRouter } from 'vue-router';

  const mode = ref<AuthMode>('login');
  const loading = ref(false);

  const authStore = useAuthStore();
  const cartStore = useCartStore();
  const router = useRouter();

  const toggleMode = () => {
    mode.value = mode.value === 'login' ? 'register' : 'login';
  };

  const handleSubmit = async (data: AuthFormData) => {
    loading.value = true;

    try {
      if (mode.value === 'login') {
        await authStore.loginUser(data);
        await cartStore.load();
        router.back();
      } else {
        await authStore.registerUser({
          name: data.name,
          email: data.email,
          password: data.password,
        });
        mode.value = 'login';
      }
    } catch {
    } finally {
      loading.value = false;
    }
  };
</script>
