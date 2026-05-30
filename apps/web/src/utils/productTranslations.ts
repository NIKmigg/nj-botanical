import type {
  LocalizedString,
  LocalizedStringArray,
  LocalizedTextListWithLong,
  ProductVariantDto,
} from '@nj-botanical/shared';

type LocaleKey = 'de' | 'en';

type ProductLike = {
  title: LocalizedString;
  subtitle?: LocalizedString;
  description?: LocalizedString;
  category?: LocalizedString;
  badges?: LocalizedStringArray;
  specs?: {
    care?: LocalizedTextListWithLong;
    taste?: LocalizedTextListWithLong;
  };
};

function localeKey(locale: string): LocaleKey {
  return locale.startsWith('de') ? 'de' : 'en';
}

export function localized(value: LocalizedString | undefined, locale: string): string {
  if (!value) return '';
  const key = localeKey(locale);
  return value[key] || value.de || value.en || '';
}

export function localizedArray(value: LocalizedStringArray | undefined, locale: string): string[] {
  if (!value) return [];
  const key = localeKey(locale);
  return value[key] || value.de || value.en || [];
}

export function localizedTextList(
  value: LocalizedTextListWithLong | undefined,
  locale: string,
) {
  if (!value) return undefined;
  const key = localeKey(locale);
  return value[key] || value.de || value.en;
}

export function getProductTitle(product: ProductLike, locale: string): string {
  return localized(product.title, locale);
}

export function getProductSubtitle(product: ProductLike, locale: string): string {
  return localized(product.subtitle, locale);
}

export function getProductDescription(product: ProductLike, locale: string): string {
  return localized(product.description, locale);
}

export function getProductBadges(product: ProductLike, locale: string): string[] {
  return localizedArray(product.badges, locale);
}

export function getProductCare(product: ProductLike, locale: string) {
  return localizedTextList(product.specs?.care, locale);
}

export function getProductTaste(product: ProductLike, locale: string) {
  return localizedTextList(product.specs?.taste, locale);
}

export function getVariantLabel(
  variant: Pick<ProductVariantDto, 'options'>,
  locale: string,
): string | undefined {
  return localized(variant.options?.label, locale) || undefined;
}

export function getVariantTranslationLabel(
  variantLabel: LocalizedString | undefined,
  locale: string,
): string | undefined {
  return localized(variantLabel, locale) || undefined;
}
