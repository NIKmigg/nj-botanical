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
        <a>
          <Icon icon="mdi:twitter" class="text-3xl" />
        </a>
        <a>
          <Icon icon="mdi:youtube" class="text-3xl" />
        </a>
        <a>
          <Icon icon="mdi:instagram" class="text-3xl" />
        </a>
      </div>
    </nav>
  </footer>
</template>

<script setup lang="ts">
  import NJLogo from '@/assets/NJ.svg';
  import { Icon } from '@iconify/vue';
  import { useI18n } from 'vue-i18n';

  const { t } = useI18n();
</script>
