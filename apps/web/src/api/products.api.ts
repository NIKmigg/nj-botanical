import { http } from '@/api/http';
import type { CreateProductInput, ProductDto } from '@nj-botanical/shared';

export const productsApi = {
  list() {
    return http.get<ProductDto[]>('/products').then((r) => r.data);
  },
  getById(id: string) {
    return http.get<ProductDto>(`/products/${id}`).then((r) => r.data);
  },
  getBySlug(slug: string) {
    return http.get<ProductDto>(`/products/slug/${slug}`).then((r) => r.data);
  },
  create(dto: CreateProductInput) {
    return http.post<ProductDto>('/products', dto).then((r) => r.data);
  },
};
