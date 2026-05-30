import axios from 'axios';
import { useAuthStore } from '@/stores/auth.store';
import { useCartStore } from '@/stores/cart.store';

export const http = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000',
  timeout: 10000,
});

// Request: Token anhängen
http.interceptors.request.use((config) => {
  const authStore = useAuthStore();
  if (authStore.token) {
    config.headers.Authorization = `Bearer ${authStore.token}`;
  }
  return config;
});

// Response: 401 behandeln
http.interceptors.response.use(
  (res) => res,
  (error) => {
    if (error?.response?.status === 401) {
      const authStore = useAuthStore();
      const cartStore = useCartStore();

      authStore.logoutUser();
      cartStore.reset();
      // optional: router.push("/login")
    }
    return Promise.reject(error);
  },
);
