import { HttpError } from "../../errors/http-error";
import type { UserRepository } from "../user/user.repository";
import type { CartRepository } from "../cart/cart.repository";
import type { OrderRepository } from "../order/order.repository";
import type { UserDb } from "@nj-botanical/shared";

export class UserService {
  constructor(
    private readonly userRepo: UserRepository,
    private readonly cartRepo: CartRepository,
    private readonly orderRepo: OrderRepository,
  ) {}

  async me(userId: string): Promise<UserDb> {
    const user = await this.userRepo.findById(userId);
    if (!user) {
      throw new HttpError("User not found.", "USER_NOT_FOUND", 404);
    }

    return {
      email: user.email,
      name: user.name,
      password: user.password,
      status: user.status,
      ...(user.defaultShippingAddress && {
        defaultShippingAddress: user.defaultShippingAddress,
      }),
      ...(user.defaultBillingAddress && {
        defaultBillingAddress: user.defaultBillingAddress,
      }),
    };
  }

  async deleteAccount(userId: string) {
    const user = await this.userRepo.findById(userId);

    if (!user) {
      throw new HttpError("User not found", "USER_NOT_FOUND", 404);
    }

    await Promise.all([
      this.cartRepo.deleteByUserId(userId),
      this.orderRepo.anonymizeByUserId(userId),
    ]);

    await this.userRepo.deleteById(userId);
  }
}
