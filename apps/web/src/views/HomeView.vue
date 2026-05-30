<template>
  <div
    class="hero min-h-screen"
    :style="{
      backgroundImage: `url(${bgImage})`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundRepeat: 'no-repeat',
    }"
  >
    <div class="hero-overlay"></div>
    <div class="hero-content text-neutral-content text-center">
      <div class="max-w-md">
        <div ref="heroLogo" v-html="LogoSvg" class="w-80 text-primary mx-auto"></div>

        <h1 class="mb-5 text-4xl font-bold">
          {{ randomHero.title }}
        </h1>

        <p class="mb-5">
          {{ randomHero.text }}
        </p>

        <p class="mb-5 font-bold">
          {{ randomHero.subtext }}
        </p>
        <RouterLink to="/products" class="btn btn-primary">{{ t('home.cta') }}</RouterLink>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { computed, onMounted, nextTick, ref } from 'vue';
  import { useI18n } from 'vue-i18n';
  import { gsap } from 'gsap';
  import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';

  import bgImage from '@/assets/garden-hero.png';
  import LogoSvg from '@/assets/NJ.svg?raw';

  gsap.registerPlugin(DrawSVGPlugin);

  type HeroVariant = {
    title: string;
    text: string;
    subtext: string;
  };

  const heroLogo = ref<HTMLElement | null>(null);
  const { t, tm, rt } = useI18n();
  const heroIndex = Math.floor(Math.random() * 3);

  const randomHero = computed<HeroVariant>(() => {
    const heroVariants = tm('home.hero') as HeroVariant[];
    const variant = heroVariants[heroIndex] || heroVariants[0]!;
    return {
      title: rt(variant.title),
      text: rt(variant.text),
      subtext: rt(variant.subtext),
    };
  });

  onMounted(async () => {
    await nextTick();

    if (!heroLogo.value) return;

    const tl = gsap.timeline({ defaults: { ease: 'power2.out' } });

    // Fill unsichtbar
    tl.set(heroLogo.value.querySelectorAll('path'), { fillOpacity: 0 });

    // Stroke nur für Animation
    tl.set(heroLogo.value.querySelectorAll('path'), {
      stroke: '#c8c8c8',
      strokeWidth: 2,
    });

    // Draw
    tl.fromTo(
      heroLogo.value.querySelectorAll('path'),
      { drawSVG: '0%' },
      { drawSVG: '100%', duration: 5, stagger: 0.05 },
    );

    // Fill Reveal
    tl.to(heroLogo.value.querySelectorAll('path'), { fillOpacity: 1, duration: 1 }, '-=3.5');

    // Stroke zurückzeichnen (auf demselben Path)
    tl.fromTo(
      heroLogo.value.querySelectorAll('path'),
      { drawSVG: '100%' },
      {
        drawSVG: '0%',
        duration: 2,
        ease: 'power2.inOut',
      },
      '-=2',
    );

    // Stroke entfernen
    tl.set(heroLogo.value.querySelectorAll('path'), {
      stroke: 'none',
    });
  });
</script>
