import { defineStore } from 'pinia';
import { cartApi } from '@/api/cart.api';
import type { CartDto, ProductDto } from '@nj-botanical/shared';
import { handleError } from '@/utils/error';
import { i18n } from '@/i18n';

const t = i18n.global.t;

export const useCartStore = defineStore('cart', {
  state: () => ({
    cart: null as CartDto | null,
    loading: false,
    loaded: false,
    error: null as string | null,
    showAddToCartFeedback: false,
    lastAddedItemId: null as ProductDto['id'] | null,
  }),

  getters: {
    items: (state) => state.cart?.items ?? [],
    total: (state) => state.cart?.total ?? 0,
    hasItems: (state) => (state.cart?.items.length ?? 0) > 0,
    count: (state) => state.cart?.items.reduce((sum, i) => sum + i.qty, 0) ?? 0,
  },

  actions: {
    async load() {
      this.loading = true;
      this.error = null;

      try {
        this.cart = await cartApi.get();
        this.loaded = true;
      } catch (e: any) {
        this.error = handleError(e, t('cart.loadError'));
      } finally {
        this.loading = false;
      }
    },

    async addItem(productId: string, variantId: string, qty = 1) {
      // loading = false weil es sonst zu oft für den Benutzer lädt
      this.loading = false;
      this.error = null;

      try {
        this.cart = await cartApi.addItem({ productId, variantId, qty });

        this.lastAddedItemId = productId;
        this.showAddToCartFeedback = true;

        setTimeout(() => {
          this.lastAddedItemId = null;
          this.showAddToCartFeedback = false;
        }, 1500);
      } catch (e: any) {
        this.error = handleError(e, t('cart.addError'));
      } finally {
        this.loading = false;
      }
    },

    async setQty(itemId: string, qty: number) {
      // loading = false weil es sonst zu oft für den Benutzer lädt
      this.loading = false;
      this.error = null;

      if (qty < 1) {
        return this.removeItem(itemId);
      }

      try {
        this.cart = await cartApi.setQty(itemId, qty);
      } catch (e: any) {
        this.error = handleError(e, t('cart.updateQtyError'));
      } finally {
        this.loading = false;
      }
    },

    async removeItem(itemId: string) {
      this.loading = true;
      this.error = null;

      try {
        this.cart = await cartApi.removeItem(itemId);
      } catch (e: any) {
        this.error = handleError(e, t('cart.removeError'));
      } finally {
        this.loading = false;
      }
    },

    async clear() {
      this.loading = true;
      this.error = null;

      try {
        this.cart = await cartApi.clear();
      } catch (e: any) {
        this.error = handleError(e, t('cart.clearError'));
      } finally {
        this.loading = false;
      }
    },

    reset() {
      this.cart = null;
      this.error = null;
      this.loading = false;
      this.loaded = false;
    },

    qtyByVariant(variantId: string) {
      return this.cart?.items.find((i) => i.variantId === variantId)?.qty ?? 0;
    },
  },
});
