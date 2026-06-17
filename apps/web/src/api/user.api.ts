import { http } from '@/api/http';
import type { LoginInput, AuthResult, SignupInput, AuthUser } from '@nj-botanical/shared';

export const userApi = {
  me() {
    return http.get<AuthUser>('/user/me').then((r) => r.data);
  },
  login(userData: LoginInput) {
    return http.post<AuthResult>('/auth/login', userData).then((r) => r.data);
  },
  signup(userData: SignupInput) {
    return http.post<AuthResult>('/auth/signup', userData).then((r) => r.data);
  },
  deleteUser() {
    return http.delete('/user/me').then((r) => r.data);
  },
};
