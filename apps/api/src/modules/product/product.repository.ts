import { Types } from "mongoose";
import { ProductModel } from "./product.model";
import type { ProductLean } from "./product.types";
import type { CreateProductInput, UpdateProductInput } from "@nj-botanical/shared";

export class ProductRepository {
  async findAll(filters?: {
    kind?: string;
    isActive?: boolean;
    limit?: number;
    skip?: number;
  }): Promise<ProductLean[]> {
    const query: Record<string, unknown> = {};

    if (filters?.kind) query.kind = filters.kind;
    if (typeof filters?.isActive === "boolean")
      query.isActive = filters.isActive;

    const limit = Math.min(filters?.limit ?? 50, 200);
    const skip = Math.max(filters?.skip ?? 0, 0);

    return ProductModel.find(query)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .lean<ProductLean[]>()
      .exec();
  }

  async findById(id: string) {
    return ProductModel.findById(id).lean<ProductLean>().exec();
  }

  async findBySlug(slug: string) {
    return ProductModel.findOne({ slug }).lean<ProductLean>().exec();
  }

  async create(data: CreateProductInput) {
    return ProductModel.create(data);
  }

  async updateById(id: string, data: UpdateProductInput) {
    return ProductModel.findByIdAndUpdate(id, data, { new: true })
      .lean<ProductLean>()
      .exec();
  }

  async deleteById(id: string) {
    return ProductModel.findByIdAndDelete(id);
  }

  async findByIdsLean(ids: string[]): Promise<ProductLean[]> {
    const objectIds = ids.map((id) => new Types.ObjectId(id));
    return ProductModel.find({ _id: { $in: objectIds } })
      .lean<ProductLean[]>()
      .exec();
  }

  async findByIdLean(id: string): Promise<ProductLean | null> {
    return ProductModel.findById(id).lean<ProductLean>().exec();
  }
}
