<template>
  <div ref="root" @click="handleClick" class="md:hover-3d my-12 mx-2 cursor-pointer relative mt-30">
    <div :class="['card w-96 relative overflow-visible', gradientClass, 'text-white']">
      <div
        class="absolute -top-20 left-1/2 -translate-x-1/2 w-56 h-56 rounded-full blur-3xl bg-gray-500/40 pointer-events-none"
      ></div>

      <img
        ref="img"
        :src="'/products/' + props.product.img"
        alt="Product"
        class="absolute z-40 w-48 h-48 -top-24 left-1/2 -translate-x-1/2 pointer-events-none"
      />

      <div
        class="card bg-line-to-br from-[#1f5f3b] to-[#123522] text-white pt-32 rounded-3xl shadow-xl relative"
      >
        <div class="card-body text-center space-y-3">
          <div ref="productName">
            <h2 class="product-name font-brand text-5xl tracking-wide -rotate-6 -mt-8 min-h-25">
              {{ localizedTitle }}
            </h2>
          </div>

          <p class="text-sm opacity-80">
            {{ localizedSubtitle }}
          </p>

          <div class="flex justify-center gap-2 mt-2">
            <span
              v-for="(badge, index) in localizedBadges"
              :key="index"
              class="badge badge-outline"
            >
              {{ badge }}
            </span>
          </div>

          <div ref="detailsBtn" class="font-bold mt-4">{{ t('product.details') }}</div>

          <button
            type="button"
            @click.stop="handleAddToCart"
            class="btn btn-circle absolute right-2 bottom-2 shadow-xl hover:bg-neutral"
          >
            <Icon
              v-if="cartStore.lastAddedItemId === product.id && cartStore.showAddToCartFeedback"
              icon="mdi:check"
              class="text-xl"
            />
            <Icon v-else icon="mdi:cart-add" class="text-2xl text-white" />
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
  import { gsap } from 'gsap';
  import { MotionPathHelper, MotionPathPlugin, ScrollTrigger, SplitText } from 'gsap/all';
  import { onBeforeUnmount, onMounted, ref, computed } from 'vue';
  import type { ProductDto } from '@nj-botanical/shared';
  import { Icon } from '@iconify/vue';
  import { useCartStore } from '@/stores/cart.store';
  import { useI18n } from 'vue-i18n';
  import {
    getProductBadges,
    getProductSubtitle,
    getProductTitle,
  } from '@/utils/productTranslations';

  gsap.registerPlugin(ScrollTrigger, SplitText, MotionPathPlugin, MotionPathHelper);

  interface Props {
    product: ProductDto;
  }

  const cartStore = useCartStore();
  const { t, locale } = useI18n();
  const root = ref<HTMLElement | null>(null);
  const props = defineProps<Props>();
  const localizedTitle = computed(() => getProductTitle(props.product, locale.value));
  const localizedSubtitle = computed(() => getProductSubtitle(props.product, locale.value));
  const localizedBadges = computed(() => getProductBadges(props.product, locale.value));

  defineExpose({
    root,
  });

  const emit = defineEmits<{
    (e: 'open', slug: ProductDto['slug']): void;
    (
      e: 'add-to-cart',
      productId: ProductDto['id'],
      variantId: ProductDto['variants'][number]['id'],
      qty: number,
    ): void;
  }>();

  function handleClick() {
    emit('open', props.product.slug);
  }

  function handleAddToCart() {
    emit('add-to-cart', props.product.id, props.product.variants[0]!.id, 1);
  }

  const img = ref<HTMLElement | null>(null);
  const productName = ref<HTMLElement | null>(null);
  const detailsBtn = ref<HTMLButtonElement | null>(null);

  const colorMap: Record<string, string> = {
    brown: 'from-amber-950/90 via-amber-700/20',
    purple: 'from-purple-950/90 via-purple-700/20',
    blue: 'from-blue-950/90 via-blue-700/20',
    green: 'from-emerald-950/90 via-emerald-700/20',
    pink: 'from-pink-950/90 via-pink-700/20',
    red: 'from-red-950/90 via-red-700/20',
    yellow: 'from-yellow-950/90 via-yellow-700/20',
  };
  const gradientClass = computed(() => {
    const color = props.product.attributes?.color as string | undefined;

    if (!color || !colorMap[color]) {
      return 'bg-gradient-to-t from-emerald-950/90 via-lime-700/20 to-transparent';
    }

    return `bg-gradient-to-t ${colorMap[color]} to-transparent`;
  });

  let ctx: gsap.Context | null = null;

  onMounted(() => {
    ctx = gsap.context(() => {
      // Gentle floating animation for product plants.
      gsap.to(img.value, {
        y: -15,
        repeat: -1,
        yoyo: true,
        duration: 2,
        ease: 'sine.inOut',
      });

      // Product name animation
      const splitTitle = SplitText.create(productName.value, { type: 'chars, words' });

      gsap.from(splitTitle.chars, {
        y: 60,
        opacity: 0,
        stagger: {
          amount: 0.5,
          from: 'random',
        },
        duration: 1.2,
        ease: 'power4.out',
      });

      if (detailsBtn.value) {
        gsap.to(detailsBtn.value, {
          scale: 1.1,
          repeat: -1,
          yoyo: true,
          duration: 1.5,
          ease: 'power1.inOut',
        });
      }
    });
  });

  onBeforeUnmount(() => {
    ctx?.revert();
  });
</script>
