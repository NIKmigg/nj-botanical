import type { Address } from "@nj-botanical/shared";
import { UserModel } from "./user.model";
import type { UserDb } from "@nj-botanical/shared";

export class UserRepository {
  async findByEmail(email: string) {
    return UserModel.findOne({ email });
  }

  async create(user: Pick<UserDb, "name" | "email" | "password">) {
    return UserModel.create(user);
  }

  async findById(id: string) {
    return UserModel.findById(id);
  }

  async saveDefaultAddresses(
    userId: string,
    billingAddress: Address,
    shippingAddress: Address,
  ) {
    return UserModel.findByIdAndUpdate(
      userId,
      {
        $set: {
          defaultBillingAddress: billingAddress,
          defaultShippingAddress: shippingAddress,
        },
      },
      { new: true },
    );
  }

  async deleteById(userId: string) {
    return UserModel.findByIdAndDelete(userId);
  }
}
