<template>
  <div v-if="product">
    <nav class="fixed top-40 left-0 w-full z-50 flex justify-center gap-4 py-2">
      <button
        v-for="(section, index) in navItems"
        :key="index"
        @click="scrollToSection(section.ref)"
        class="px-3 py-1 rounded-full bg-neutral hover:bg-base-300 transition-colors cursor-pointer"
      >
        {{ section.label }}
      </button>
    </nav>
    <!-- HERO -->
    <section
      ref="detailHeaderSection"
      class="min-h-screen w-full flex flex-col items-center justify-start pt-50 pb-40 overflow-hidden"
    >
      <div class="max-w-4xl w-full px-6 text-center">
        <img
          v-if="product.images?.[0]"
          :src="'/products/' + product.images?.[0]"
          :alt="t('product.imageAlt')"
          class="w-60 mx-auto mb-6 object-cover -rotate-12"
          ref="heroImageRef"
        />

        <h1 class="text-5xl md:text-6xl product-name mb-10" ref="heroTitleRef">
          {{ localizedTitle }}
        </h1>

        <p class="text-lg opacity-80 leading-relaxed" ref="heroTextRef">
          {{ localizedDescription }}
        </p>
      </div>
    </section>

    <!-- STANDORT -->
    <section ref="locationSection" class="min-h-fit w-full flex flex-col items-center pb-20">
      <div class="max-w-4xl w-full px-6 text-center">
        <h1 class="text-5xl md:text-6xl section-title mb-10">
          {{ t('product.section.location') }}
        </h1>
        <span
          v-for="(item, index) in locationFacts"
          :key="index"
          class="badge badge-outline transition-colors pointer-events-none mx-2 mb-5"
        >
          {{ item }}
        </span>
      </div>
    </section>

    <!-- PFLEGE -->
    <section ref="careSection" class="min-h-fit w-full flex flex-col items-center pb-20">
      <div class="max-w-4xl w-full px-6 text-center">
        <h1 class="text-5xl md:text-6xl section-title mb-10">{{ t('product.section.care') }}</h1>
        <span
          v-for="(care, index) in localizedCareShort"
          :key="index"
          class="badge badge-outline transition-colors pointer-events-none mx-2 mb-5"
        >
          {{ care }}
        </span>
        <p class="text-lg opacity-80 leading-relaxed">{{ localizedCareLong }}</p>
      </div>
    </section>

    <!-- ERNTE -->
    <section ref="harvestSection" class="min-h-fit w-full flex flex-col items-center pb-20">
      <div class="max-w-4xl w-full px-6 text-center">
        <h1 class="text-5xl md:text-6xl section-title mb-10">{{ t('product.section.harvest') }}</h1>
        <span
          v-for="(taste, index) in harvestFacts"
          :key="index"
          class="badge badge-outline transition-colors pointer-events-none mx-2 mb-5"
        >
          {{ taste }}
        </span>
        <p class="text-lg opacity-80 leading-relaxed">{{ localizedTasteLong }}</p>
      </div>
    </section>
    <div class="sticky bottom-4 flex justify-center">
      <button type="button" @click="addToCart" class="btn btn-primary shadow-xl mb-10 text-white">
        {{ t('product.addToCart') }}
        <Icon
          v-if="cartStore.lastAddedItemId === product.id && cartStore.showAddToCartFeedback"
          icon="mdi:check"
          class="text-xl"
        />
        <Icon v-else icon="mdi:cart-add" class="text-2xl text-white" />
      </button>
    </div>
  </div>
</template>

<script lang="ts" setup>
  import { ref, computed, onMounted, watch, onBeforeUnmount } from 'vue';
  import { useRoute } from 'vue-router';
  import { useProductsStore } from '@/stores/product.store';
  import { storeToRefs } from 'pinia';
  import { gsap } from 'gsap';
  import { ScrollTrigger, ScrollToPlugin, SplitText } from 'gsap/all';
  import { useCartStore } from '@/stores/cart.store';
  import { Icon } from '@iconify/vue';
  import { useI18n } from 'vue-i18n';
  import {
    getProductCare,
    getProductDescription,
    getProductTaste,
    getProductTitle,
  } from '@/utils/productTranslations';

  gsap.registerPlugin(ScrollTrigger, ScrollToPlugin, SplitText);

  // -----------------------
  // ROUTE & STORE
  // -----------------------
  const route = useRoute();
  const productsStore = useProductsStore();
  const cartStore = useCartStore();
  const { current: product, loading } = storeToRefs(productsStore);
  const { t, locale } = useI18n();

  const slug = computed(() => route.params.slug as string);

  watch(
    slug,
    (s: string) => {
      if (s) productsStore.fetchBySlug(s);
    },
    { immediate: true },
  );

  // -----------------------
  // REFS
  // -----------------------
  const detailHeaderSection = ref<HTMLElement | null>(null);
  const locationSection = ref<HTMLElement | null>(null);
  const careSection = ref<HTMLElement | null>(null);
  const harvestSection = ref<HTMLElement | null>(null);

  const navItems = [
    { label: t('product.section.location'), ref: locationSection },
    { label: t('product.section.care'), ref: careSection },
    { label: t('product.section.harvest'), ref: harvestSection },
  ];

  const localizedTitle = computed(() =>
    product.value ? getProductTitle(product.value, locale.value) : '',
  );
  const localizedDescription = computed(() =>
    product.value ? getProductDescription(product.value, locale.value) : '',
  );
  const localizedCareShort = computed(() =>
    product.value ? getProductCare(product.value, locale.value)?.short || [] : [],
  );
  const localizedCareLong = computed(() =>
    product.value ? getProductCare(product.value, locale.value)?.long || '' : '',
  );
  const localizedTasteShort = computed(() =>
    product.value ? getProductTaste(product.value, locale.value)?.short || [] : [],
  );
  const localizedTasteLong = computed(() =>
    product.value ? getProductTaste(product.value, locale.value)?.long || '' : '',
  );

  const formatLabel = (value?: string) => (value ? t(`product.facts.${value}`, value) : '');

  const locationFacts = computed(() => {
    if (!product.value?.specs) return [];
    const specs = product.value.specs;
    return [
      formatLabel(specs.light),
      formatLabel(specs.water),
      formatLabel(specs.cultivation),
      specs.spacingCm ? t('product.facts.spacing', { value: specs.spacingCm }) : '',
      specs.heightCm ? t('product.facts.height', { value: specs.heightCm }) : '',
    ].filter(Boolean);
  });

  const harvestFacts = computed(() => {
    if (!product.value?.specs) return [];
    return [
      ...(product.value.specs.harvestMonths || []).map((month) =>
        t('product.facts.harvestMonth', { month }),
      ),
      ...localizedTasteShort.value,
    ];
  });

  const heroImageRef = ref<HTMLImageElement | null>(null);
  const heroTitleRef = ref<HTMLHeadingElement | null>(null);
  const heroTextRef = ref<HTMLParagraphElement | null>(null);

  const sections = ref<HTMLElement[]>([]);

  function scrollToSection(sectionRef: typeof detailHeaderSection) {
    if (!sectionRef.value) return;

    gsap.to(window, {
      scrollTo: { y: sectionRef.value, offsetY: 100 }, // offsetY für Navbar-Höhe
      duration: 0.1,
      ease: 'power2.inOut',
    });
  }

  function addToCart() {
    cartStore.addItem(product.value!.id, product.value!.variants[0]!.id, 1);
  }

  let ctx: gsap.Context;

  // -----------------------
  // MOUNT
  // -----------------------
  onMounted(() => {
    ctx = gsap.context(() => {
      // ===== HERO ANIMATION =====
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      if (heroImageRef.value) {
        tl.from(heroImageRef.value, { y: -40, rotate: -30, opacity: 0, duration: 1.2 });
      }

      if (heroTitleRef.value) {
        const split = new SplitText(heroTitleRef.value, { type: 'chars' });
        tl.from(split.chars, { y: 80, opacity: 0, stagger: 0.03, duration: 0.8 }, '-=0.8');
      }

      if (heroTextRef.value) {
        tl.from(heroTextRef.value, { y: 30, opacity: 0, duration: 1 }, '-=0.6');
      }

      // ===== PARALLAX HERO =====
      if (detailHeaderSection.value) {
        gsap.to(detailHeaderSection.value, {
          yPercent: 8,
          ease: 'none',
          scrollTrigger: {
            trigger: detailHeaderSection.value,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      // ===== SECTION REVEALS =====
      sections.value = [locationSection.value, careSection.value, harvestSection.value].filter(
        Boolean,
      ) as HTMLElement[];

      sections.value.forEach((section) => {
        const elements = section.querySelectorAll('h1, p, .percent-wrapper, span');

        gsap.from(elements, {
          y: 60,
          opacity: 0,
          duration: 1,
          stagger: 0.15,
          ease: 'power1.out',
          scrollTrigger: {
            trigger: section,
            start: 'center bottom',
            end: 'bottom bottom',
            scrub: 4,
            markers: false,
          },
        });

        let splitText = SplitText.create(
          section.querySelectorAll('h1, p, .percent-wrapper, span'),
          { type: 'lines' },
        );

        gsap.from(splitText.lines, {
          y: 60,
          opacity: 0,
          duration: 1,
          stagger: 0.15,
          ease: 'power1.out',
          scrollTrigger: {
            trigger: section,
            start: 'center bottom',
            end: 'bottom bottom',
            scrub: 4,
            markers: false,
          },
        });

        let splitHeader = SplitText.create(section.querySelectorAll('h1'), { type: 'chars' });

        gsap.from(splitHeader.chars, {
          y: 60,
          opacity: 0,
          duration: 1,
          stagger: 0.02,
          ease: 'power1.out',
          scrollTrigger: {
            trigger: section,
            start: 'center bottom',
            end: 'bottom bottom',
            scrub: 4,
          },
        });
      });
    });
  });

  // -----------------------
  // UNMOUNT
  // -----------------------
  onBeforeUnmount(() => {
    ctx.revert();
  });
</script>
