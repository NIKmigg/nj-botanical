import { http } from '@/api/http';
import type { CartDto } from '@nj-botanical/shared';

export const cartApi = {
  get() {
    return http.get<CartDto>('/cart').then((r) => r.data);
  },
  addItem(input: { productId: string; variantId: string; qty?: number }) {
    return http.post<CartDto>('/cart/items', input).then((r) => r.data);
  },
  setQty(itemId: string, qty: number) {
    return http.patch<CartDto>(`/cart/items/${itemId}`, { qty }).then((r) => r.data);
  },
  removeItem(itemId: string) {
    return http.delete<CartDto>(`/cart/items/${itemId}`).then((r) => r.data);
  },
  clear() {
    return http.delete<CartDto>('/cart').then((r) => r.data);
  },
};
