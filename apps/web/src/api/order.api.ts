import { http } from '@/api/http';
import type { CreateOrderInput, OrderDto } from '@nj-botanical/shared';

export const orderApi = {
  list() {
    return http.get<OrderDto[]>('/orders').then((r) => r.data);
  },

  getById(id: string) {
    return http.get<OrderDto>(`/orders/${id}`).then((r) => r.data);
  },

  create(dto: CreateOrderInput) {
    return http.post<OrderDto>('/orders', dto).then((r) => r.data);
  },
};
