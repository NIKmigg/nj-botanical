import type { ProductLean } from "./product.types";
import type { ProductDto } from "@nj-botanical/shared";

/**
 * Nimmt ein Mongoose-Dokument oder plain pect und mappt:
 * _id -> id
 * variants._id -> variants.id
 */
export const toProductDTO = (p: ProductLean): ProductDto => ({
  id: p._id?.toString(),
  title: p.title,
  ...(p.subtitle ? { subtitle: p.subtitle } : {}),
  ...(p.description ? { description: p.description } : {}),
  img: p.img,
  ...(p.images ? { images: p.images } : {}),
  slug: p.slug,
  kind: p.kind,
  ...(p.category ? { category: p.category } : {}),
  ...(p.badges ? { badges: p.badges } : {}),
  ...(p.tags ? { tags: p.tags } : {}),
  isActive: p.isActive,
  ...(p.specs ? { specs: p.specs } : {}),
  ...(p.attributes ? { attributes: p.attributes } : {}),
  variants: p.variants.map((v) => ({
    id: v._id.toString(),
    sku: v.sku,
    price: v.price,
    currency: v.currency,
    stock: v.stock,
    isActive: v.isActive,
    ...(v.title !== undefined ? { title: v.title } : {}),
    ...(v.options !== undefined ? { options: v.options } : {}),
    ...(v.barcode !== undefined ? { barcode: v.barcode } : {}),
  })),
  ...(p.createdAt ? { createdAt: p.createdAt.toISOString() } : {}),
  ...(p.updatedAt ? { updatedAt: p.updatedAt.toISOString() } : {}),
});
