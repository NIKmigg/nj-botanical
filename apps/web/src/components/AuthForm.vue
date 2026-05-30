<template>
  <form @submit.prevent="handleSubmit" class="space-y-4">
    <!-- Name (nur Register) -->
    <div v-if="mode === 'register'" class="form-control w-full">
      <label class="label pl-3 pb-1">
        <span class="label-text">{{ t('auth.userName') }}</span>
      </label>
      <div class="relative">
        <Icon icon="mdi-account" class="absolute z-60 left-3 top-1/2 -translate-y-1/2 opacity-60" />
        <input v-model="form.name" type="text" class="input input-neutral w-full pl-10 pr-10" />
      </div>
      <p v-if="errors.name" class="text-error text-sm pl-3 mt-1">
        {{ errors.name }}
      </p>
    </div>

    <!-- Email -->
    <div class="form-control w-full">
      <label class="label pl-3 pb-1">
        <span class="label-text">{{ t('auth.email') }}</span>
      </label>
      <div class="relative">
        <Icon icon="mdi-at" class="absolute z-60 left-3 top-1/2 -translate-y-1/2 opacity-60" />
        <input v-model="form.email" type="email" class="input input-neutral w-full pl-10 pr-10" />
      </div>
      <p v-if="errors.email" class="text-error text-sm pl-3 mt-1">
        {{ errors.email }}
      </p>
    </div>

    <!-- Password -->
    <div class="form-control">
      <label class="label pl-3 pb-1">
        <span class="label-text">{{ t('auth.password') }}</span>
      </label>

      <div class="relative">
        <Icon icon="mdi-key" class="absolute z-60 left-3 top-1/2 -translate-y-1/2 opacity-60" />
        <input
          v-model="form.password"
          :type="showPassword ? 'text' : 'password'"
          class="input input-neutral w-full pl-10 pr-10"
        />

        <!-- Toggle Icon -->
        <span
          tabindex="0"
          role="button"
          class="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer hover:text-primary focus:text-primary"
          @click="showPassword = !showPassword"
          @keydown.enter="showPassword = !showPassword"
        >
          <Icon :icon="showPassword ? 'mdi-eye' : 'mdi-eye-off'" class="opacity-60 text-2xl" />
        </span>
      </div>

      <p v-if="errors.password" class="text-error text-sm pl-3 mt-1">
        {{ errors.password }}
      </p>
    </div>

    <!-- Confirm Password (nur Register) -->
    <div v-if="mode === 'register'" class="form-control">
      <label class="label pl-3 pb-1">
        <span class="label-text">{{ t('auth.confirmPassword') }}</span>
      </label>

      <div class="relative">
        <Icon icon="mdi-key" class="absolute z-60 left-3 top-1/2 -translate-y-1/2 opacity-60" />
        <input
          v-model="form.confirmPassword"
          :type="showConfirmPassword ? 'text' : 'password'"
          class="input input-neutral w-full pl-10 pr-10"
        />

        <!-- Toggle Icon -->
        <span
          tabindex="0"
          role="button"
          class="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer hover:text-primary focus:text-primary"
          @click="showConfirmPassword = !showConfirmPassword"
          @keydown.enter="showConfirmPassword = !showConfirmPassword"
        >
          <Icon
            :icon="showConfirmPassword ? 'mdi-eye' : 'mdi-eye-off'"
            class="opacity-60 text-2xl"
          />
        </span>
      </div>
      <p v-if="errors.confirmPassword" class="text-error text-sm pl-3 mt-1">
        {{ errors.confirmPassword }}
      </p>
    </div>

    <!-- Submit -->
    <div class="flex justify-end pt-4">
      <button type="submit" class="btn btn-primary w-full" :disabled="loading">
        {{ mode === 'login' ? t('auth.login') : t('auth.register') }}
      </button>
    </div>
  </form>
</template>

<script lang="ts" setup>
  import { ref } from 'vue';
  import { Icon } from '@iconify/vue';
  import { useI18n } from 'vue-i18n';

  export type AuthMode = 'login' | 'register';

  export interface AuthFormData {
    name: string;
    email: string;
    password: string;
    confirmPassword: string;
  }

  const props = defineProps<{
    mode: AuthMode;
    loading?: boolean;
  }>();

  const emit = defineEmits<{
    (e: 'submit', payload: AuthFormData): void;
  }>();
  const { t } = useI18n();

  /* --------------------------
   STATE (ref-only pattern)
--------------------------- */

  const form = ref<AuthFormData>({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const showPassword = ref(false);
  const showConfirmPassword = ref(false);

  const errors = ref<Record<keyof AuthFormData, string>>({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  /* --------------------------
   VALIDATION
--------------------------- */

  const validate = (): boolean => {
    // Reset errors
    errors.value = {
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
    };

    if (props.mode === 'register' && !form.value.name) {
      errors.value.name = t('auth.nameRequired');
    }

    if (!form.value.email) {
      errors.value.email = t('auth.emailRequired');
    } else if (!/.+@.+\..+/.test(form.value.email)) {
      errors.value.email = t('auth.emailInvalid');
    }

    if (!form.value.password) {
      errors.value.password = t('auth.passwordRequired');
    }

    if (props.mode === 'register') {
      if (!form.value.confirmPassword) {
        errors.value.confirmPassword = t('auth.confirmPasswordRequired');
      } else if (form.value.confirmPassword !== form.value.password) {
        errors.value.confirmPassword = t('auth.passwordsDoNotMatch');
      }
    }

    return !Object.values(errors.value).some(Boolean);
  };

  /* --------------------------
   SUBMIT
--------------------------- */

  const handleSubmit = () => {
    if (!validate()) return;

    emit('submit', { ...form.value });

    // Optional Reset nach Submit:
    form.value = {
      name: '',
      email: form.value.email,
      password: '',
      confirmPassword: '',
    };
  };
</script>
