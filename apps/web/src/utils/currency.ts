export function formatCurrencyFromCents(
  cents: number,
  currency: string = 'EUR',
  locale: string = 'de-DE',
): string {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
  }).format(cents / 100);
}
