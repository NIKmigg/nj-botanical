<template>
  <div class="card bg-base-100 text-white pt-4 rounded-3xl shadow-xl relative">
    <button
      type="button"
      @click="openConfirm"
      class="btn btn-circle bg-red-950 absolute right-2 top-2 shadow-xl hover:bg-red-400"
    >
      <Icon icon="mdi:delete" class="text-2xl text-white" />
    </button>
    <div class="card-body text-center">
      <div class="grid grid-cols-[120px_1fr] items-center gap-4 mb-4">
        <img
          :src="'/products/' + item.img"
          :alt="t('product.imageAlt')"
          class="w-28 h-28 object-contain"
        />

        <h2 class="product-name font-brand text-3xl tracking-wide text-left">
          <RouterLink :to="{ name: 'product-detail', params: { slug: item.productSlug } }">
            {{ localizedTitle }}
          </RouterLink>
        </h2>
        <h3 class="col-start-2 font-brand text-xl tracking-wide text-left -mt-14">
          {{ variantDescription }}
        </h3>
      </div>

      <div class="flex items-center justify-end gap-4">
        <div class="join">
          <button class="btn join-item bg-neutral" @click="decrement">-</button>
          <input
            v-model.number="localQty"
            type="number"
            min="1"
            class="w-15 text-center no-spinner bg-neutral/50"
            @blur="submitQty"
            @keydown="onKeydown"
          />
          <button class="btn join-item bg-neutral" @click="increment">+</button>
        </div>
        x
        <span class="font-semibold whitespace-nowrap">
          {{ formatCurrencyFromCents(item.price) }}
        </span>
      </div>
      <div class="mx-5 divider divider-end divider-neutral text-neutral">
        {{ t('cart.subtotal') }}
      </div>
      <div class="flex justify-end">
        <span class="font-bold whitespace-nowrap">
          {{ formatCurrencyFromCents(item.price * localQty) }}
        </span>
      </div>
    </div>
    <Teleport to="body">
      <dialog class="modal" :class="{ 'modal-open': showConfirmModal }">
        <div class="modal-box">
          <h3 class="font-bold text-lg">{{ t('cart.removeTitle') }}</h3>

          <p class="py-4">
            {{ t('cart.removeQuestion', { title: localizedTitle }) }}
          </p>

          <div class="modal-action">
            <button class="btn" @click="showConfirmModal = false">
              {{ t('global.cancel') }}
            </button>
            <button class="btn btn-primary text-white" @click="removeItem">
              {{ t('cart.removeConfirm') }}
            </button>
          </div>
        </div>

        <form method="dialog" class="modal-backdrop">
          <button @click="showConfirmModal = false">{{ t('global.close') }}</button>
        </form>
      </dialog>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
  import { computed, ref, watch } from 'vue';
  import { Icon } from '@iconify/vue';
  import { useI18n } from 'vue-i18n';
  import type { CartItemDto } from '@nj-botanical/shared';
  import { formatCurrencyFromCents } from '@/utils/currency';
  import { getProductTitle, getVariantTranslationLabel } from '@/utils/productTranslations';

  const props = defineProps<{ item: CartItemDto }>();
  const showConfirmModal = ref(false);
  const { t, locale } = useI18n();

  const emit = defineEmits<{
    (e: 'update-qty', productId: CartItemDto['productId'], qty: CartItemDto['qty']): void;
    (e: 'remove-item', productId: CartItemDto['productId']): void;
  }>();

  const localQty = ref(props.item.qty);
  const localizedTitle = computed(() =>
    getProductTitle(props.item, locale.value),
  );

  const variantDescription = computed(() => {
    const translatedLabel = getVariantTranslationLabel(props.item.variantLabel, locale.value);
    if (translatedLabel) return translatedLabel;

    const parts = [
      props.item.packSize ? `${props.item.packSize} ${t(`cart.unit.${props.item.unit}`)}` : '',
      props.item.potSizeCm ? t('product.facts.pot', { size: props.item.potSizeCm }) : '',
    ].filter(Boolean);

    return parts.length ? parts.join(', ') : t('cart.plant');
  });

  watch(
    () => props.item.qty,
    (newQty) => {
      localQty.value = newQty;
    },
  );

  const increment = () => {
    localQty.value++;
    submitQty();
  };

  const decrement = () => {
    if (localQty.value > 1) localQty.value--;
    submitQty();
  };

  function normalizeQty(value: number) {
    if (!Number.isFinite(value) || value < 1) return 1;
    return Math.floor(value);
  }

  function openConfirm(e: Event) {
    e.preventDefault();
    showConfirmModal.value = true;
  }

  function removeItem() {
    emit('remove-item', props.item.productId);
  }

  function submitQty() {
    const normalized = normalizeQty(Number(localQty.value));
    localQty.value = normalized;

    if (normalized !== props.item.qty) {
      emit('update-qty', props.item.productId, normalized);
    }
  }

  function onKeydown(e: KeyboardEvent) {
    if (e.key === 'Enter') {
      (e.target as HTMLInputElement).blur();
    }
  }
</script>
