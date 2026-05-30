import { defineStore } from 'pinia';
import { orderApi } from '@/api/order.api';
import type { CreateOrderInput, OrderDto } from '@nj-botanical/shared';
import { handleError } from '@/utils/error';
import { i18n } from '@/i18n';

const t = i18n.global.t;

export const useOrderStore = defineStore('order', {
  state: () => ({
    orders: [] as OrderDto[],
    currentOrder: null as OrderDto | null,
    loading: false,
    loaded: false,
    error: null as string | null,
  }),

  getters: {
    hasOrders: (state) => state.orders.length > 0,
  },

  actions: {
    async loadOrders() {
      this.loading = true;
      this.error = null;

      try {
        this.orders = await orderApi.list();
        this.loaded = true;
      } catch (e: any) {
        this.error = handleError(e, t('order.loadError'));
      } finally {
        this.loading = false;
      }
    },

    async loadOrderById(id: string) {
      this.loading = true;
      this.error = null;

      try {
        this.currentOrder = await orderApi.getById(id);
      } catch (e: any) {
        this.error = handleError(e, t('order.loadError'));
      } finally {
        this.loading = false;
      }
    },

    async createOrder(input: CreateOrderInput) {
      this.loading = true;
      this.error = null;

      try {
        const created = await orderApi.create(input);

        this.currentOrder = created;
        this.orders.unshift(created);

        return created;
      } catch (e: any) {
        this.error = handleError(e, t('order.createError'));
        throw e;
      } finally {
        this.loading = false;
      }
    },

    reset() {
      this.orders = [];
      this.currentOrder = null;
      this.loading = false;
      this.loaded = false;
      this.error = null;
    },
  },
});
