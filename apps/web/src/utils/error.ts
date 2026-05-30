import { useAlertStore } from '@/stores/alert.store';
import { i18n } from '@/i18n';

const t = i18n.global.t;

export function handleError(e: any, fallback?: string) {
  const alert = useAlertStore();

  let message = fallback ?? t('global.error');

  const code = e?.response?.data?.code;

  if (code) {
    const key = `apiErrors.${code}`;

    // check ob translation existiert
    if (t(key) !== key) {
      message = t(key);
    }
  }

  alert.showMessage(message, code, 'error');

  return message;
}
