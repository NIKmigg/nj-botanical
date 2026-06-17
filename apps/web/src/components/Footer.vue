<template>
  <footer class="relative footer footer-horizontal footer-center bg-neutral text-white p-10">
    <div
      class="pointer-events-none absolute top-0 left-0 w-full h-1/2 bg-linear-to-b from-black/40 to-transparent"
    ></div>
    <aside>
      <img :src="NJLogo" alt="NJ Logo" class="w-8 h-8" />
      <p class="font-bold">
        {{ t('brand.name') }}
        <span class="block text-white/80">{{ t('brand.tagline') }}</span>
      </p>

      <p class="text-white/50">Copyright © {{ new Date().getFullYear() }} - All right reserved</p>
    </aside>
    <nav>
      <div class="grid grid-flow-col gap-4">
        <RouterLink to="/imprint" class="hover:bg-transparent hover:scale-110">
          {{ t('legal.imprint') }}
        </RouterLink>
        -
        <RouterLink to="/privacy" class="hover:bg-transparent hover:scale-110">
          {{ t('legal.privacy') }}
        </RouterLink>
      </div>
    </nav>
  </footer>
</template>

<script setup lang="ts">
  import NJLogo from '@/assets/NJ.svg';
  import { useI18n } from 'vue-i18n';

  const { t } = useI18n();
</script>
