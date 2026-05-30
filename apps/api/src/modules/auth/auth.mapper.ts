import type { AuthUser } from "@nj-botanical/shared";
import type { UserDocument } from "../user/user.types";
/**
 * Mapper: UserDocument → AuthUser (DTO)
 */
export const mapUserToAuthUser = (user: UserDocument): AuthUser => {
  return {
    id: user._id.toString(),
    email: user.email,
    name: user.name,
    status: user.status,
    ...(user.defaultBillingAddress
      ? { defaultBillingAddress: user.defaultBillingAddress }
      : {}),
    ...(user.defaultShippingAddress
      ? { defaultShippingAddress: user.defaultShippingAddress }
      : {}),
  };
};
