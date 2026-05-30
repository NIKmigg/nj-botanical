import { defineStore } from 'pinia';

/* -------------------- Types -------------------- */

export type AlertType = 'success' | 'error' | 'warning' | 'info';

interface AlertState {
  message: string;
  apiCode: string | undefined;
  type: AlertType;
  show: boolean;
  timeoutId: number | null; // Timer für automatisches Ausblenden
}

/* -------------------- Store -------------------- */

export const useAlertStore = defineStore('alert', {
  state: (): AlertState => ({
    message: '',
    apiCode: undefined,
    type: 'success',
    show: false,
    timeoutId: null,
  }),

  actions: {
    /**
     * Zeigt eine Nachricht an und blendet sie nach `duration` automatisch aus
     */
    showMessage(
      message: string,
      apiCode?: string,
      type: AlertType = 'success',
      duration = 4000,
    ): void {
      this.message = message;
      this.apiCode = apiCode;
      this.type = type;
      this.show = true;

      // Vorherigen Timer löschen, falls vorhanden
      if (this.timeoutId) clearTimeout(this.timeoutId);

      // neuen Timer setzen
      this.timeoutId = window.setTimeout(() => {
        this.show = false;
        this.timeoutId = null;
      }, duration);
    },

    /**
     * Schließt den Alert manuell
     */
    close(): void {
      if (this.timeoutId) clearTimeout(this.timeoutId);
      this.show = false;
      this.timeoutId = null;
    },

    /**
     * Alles zurücksetzen
     */
    clear(): void {
      if (this.timeoutId) clearTimeout(this.timeoutId);
      this.message = '';
      this.apiCode = undefined;
      this.type = 'success';
      this.show = false;
      this.timeoutId = null;
    },
  },
});
