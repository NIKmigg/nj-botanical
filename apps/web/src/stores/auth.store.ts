import { defineStore } from 'pinia';
import { userApi } from '@/api/user.api';
import { useAlertStore } from './alert.store';
import type {
  LoginInput,
  SignupInput,
  AuthResult,
  AuthState,
  AuthUser,
} from '@nj-botanical/shared';
import { handleError } from '@/utils/error';
import { i18n } from '@/i18n';

const t = i18n.global.t;

/* -------------------- Store -------------------- */

export const useAuthStore = defineStore('auth', {
  state: (): AuthState => {
    const token = localStorage.getItem('authToken');
    const userInfo = localStorage.getItem('userInfo');

    if (token && userInfo) {
      try {
        return {
          token,
          user: JSON.parse(userInfo) as AuthUser,
        };
      } catch (e: any) {
        handleError(e, t('auth.loadAuthError'));
      }
    }

    localStorage.removeItem('authToken');
    localStorage.removeItem('userInfo');

    return {
      token: null,
      user: null,
    };
  },

  getters: {
    isLoggedIn: (state): boolean => !!state.token,
    userInfo: (state): AuthUser | null => state.user,
  },

  actions: {
    async loginUser(userData: LoginInput): Promise<void> {
      const alert = useAlertStore();

      try {
        const response: AuthResult = await userApi.login(userData);

        this.token = response.token;
        localStorage.setItem('authToken', response.token);

        this.user = response.user;
        localStorage.setItem('userInfo', JSON.stringify(response.user));

        alert.showMessage(t('auth.loginSuccess'));
      } catch (e: any) {
        handleError(e, t('auth.loginError'));
        throw e;
      }
    },

    async registerUser(userData: SignupInput): Promise<void> {
      const alert = useAlertStore();

      try {
        await userApi.signup(userData);
        alert.showMessage(t('auth.registerSuccess'));
      } catch (e: any) {
        handleError(e, t('auth.registerError'));
        throw e;
      }
    },

    async fetchCurrentUser(): Promise<void> {
      try {
        const currentUser = await userApi.me();

        this.user!.email = currentUser.email;
        this.user!.name = currentUser.name;
        this.user!.defaultShippingAddress = currentUser.defaultShippingAddress;
        this.user!.defaultBillingAddress = currentUser.defaultBillingAddress;

        localStorage.setItem('userInfo', JSON.stringify(currentUser));
      } catch (e: any) {
        handleError(e, t('auth.fetchUserError'));
        throw e;
      }
    },

    logoutUser(): void {
      this.token = null;
      this.user = null;

      localStorage.removeItem('authToken');
      localStorage.removeItem('userInfo');
    },

    async deleteUser(): Promise<void> {
      await userApi.deleteUser();

      this.token = null;
      this.user = null;

      localStorage.removeItem('authToken');
      localStorage.removeItem('userInfo');
    },

    removeToken(): void {
      this.token = null;
      localStorage.removeItem('authToken');
    },

    removeUser(): void {
      this.user = null;
      localStorage.removeItem('userInfo');
    },

    loadTokenAndUser(): void {
      try {
        const storedToken = localStorage.getItem('authToken');
        const storedUser = localStorage.getItem('userInfo');

        if (storedToken) {
          this.token = storedToken;
        }

        if (storedUser) {
          this.user = JSON.parse(storedUser) as AuthUser;
        }
      } catch (e: any) {
        handleError(e, t('auth.loadAuthError'));
      }
    },
  },
});
