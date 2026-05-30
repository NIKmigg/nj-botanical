import { defineStore } from 'pinia';
import { productsApi } from '@/api/products.api';
import type { CreateProductInput, ProductDto } from '@nj-botanical/shared';
import { handleError } from '@/utils/error';
import { i18n } from '@/i18n';

const t = i18n.global.t;

export const useProductsStore = defineStore('products', {
  state: () => ({
    items: [] as ProductDto[],
    current: null as ProductDto | null,
    loading: false,
    error: null as string | null,
  }),
  actions: {
    async fetch() {
      this.loading = true;
      this.error = null;

      try {
        this.items = await productsApi.list();
      } catch (e: any) {
        this.error = handleError(e, t('product.loadError'));
      } finally {
        this.loading = false;
      }
    },

    async fetchBySlug(slug: string) {
      // 1) Cache try
      const cached = this.setCurrentFromCacheBySlug(slug);
      if (cached) return cached;

      // 2) API fallback
      this.loading = true;
      this.error = null;

      try {
        const p = await productsApi.getBySlug(slug);
        this.current = p;
        return p;
      } catch (e: any) {
        this.error = handleError(e, t('product.loadError'));
      } finally {
        this.loading = false;
      }
    },

    async create(dto: CreateProductInput) {
      this.loading = true;
      this.error = null;
      try {
        const created = await productsApi.create(dto);
        this.items.unshift(created);

        return created;
      } catch (e: any) {
        this.error = handleError(e, t('product.createError'));
      } finally {
        this.loading = false;
      }
    },

    setCurrentFromCacheBySlug(slug: string) {
      const found = this.items.find((p) => p.slug === slug);
      if (found) this.current = found;
      return found ?? null;
    },

    reset() {
      ((this.items = []), (this.current = null), (this.loading = false));
      this.error = null;
    },
  },
});
