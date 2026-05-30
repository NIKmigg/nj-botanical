<template>
  <div class="py-2 flex justify-between items-center gap-2">
    <p class="font-semibold">{{ localizedTitle }} {{ variantDescription }}</p>
    <p class="text-sm text-base-content/70">
      {{ item.qty }} x
      {{ formatCurrencyFromCents(item.price) }}
    </p>
  </div>
</template>

<script setup lang="ts">
  import { computed } from 'vue';
  import { useI18n } from 'vue-i18n';
  import type { CartItemDto, OrderItemDto } from '@nj-botanical/shared';
  import { formatCurrencyFromCents } from '@/utils/currency';
  import { getProductTitle, getVariantTranslationLabel } from '@/utils/productTranslations';

  const props = defineProps<{
    item: CartItemDto | OrderItemDto;
  }>();
  const { t, locale } = useI18n();

  const localizedTitle = computed(() => getProductTitle(props.item, locale.value));

  const variantDescription = computed(() => {
    const translatedLabel = getVariantTranslationLabel(props.item.variantLabel, locale.value);
    if (translatedLabel) return translatedLabel;

    const parts = [
      props.item.packSize ? `${props.item.packSize} ${t(`cart.unit.${props.item.unit}`)}` : '',
      props.item.potSizeCm ? t('product.facts.pot', { size: props.item.potSizeCm }) : '',
    ].filter(Boolean);

    return parts.length ? parts.join(', ') : '';
  });
</script>
