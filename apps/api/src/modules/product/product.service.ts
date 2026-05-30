import { HttpError } from "../../errors/http-error";
import type { CreateProductInput, ProductDto } from "@nj-botanical/shared";
import { toProductDTO } from "./product.mapper";
import type { ProductRepository } from "./product.repository";

export class ProductService {
  constructor(private readonly repo: ProductRepository) {}

  async getProducts(params: {
    kind?: string;
    isActive?: boolean;
    limit?: number;
    skip?: number;
  }): Promise<ProductDto[]> {
    const docs = await this.repo.findAll(params);
    return docs.map(toProductDTO);
  }

  async getById(id: string): Promise<ProductDto> {
    const doc = await this.repo.findById(id);
    if (!doc)
      throw new HttpError("Product not found", "PRODUCT_NOT_FOUND", 404);
    return toProductDTO(doc);
  }

  async getBySlug(slug: string): Promise<ProductDto> {
    const doc = await this.repo.findBySlug(slug);
    if (!doc)
      throw new HttpError("Product not found", "PRODUCT_NOT_FOUND", 404);
    return toProductDTO(doc);
  }

  async createProduct(input: CreateProductInput) {
    if (input.variants?.some((v) => typeof v.price !== "number")) {
      throw new HttpError(
        "variants.price must be a number (in cents)",
        "INVALID_PRICE",
        400,
      );
    }

    return this.repo.create(input);
  }
}
