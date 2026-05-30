import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { HttpError } from "../../errors/http-error";
import type { UserRepository } from "../user/user.repository";
import type { SignupInput, AuthResult, LoginInput } from "@nj-botanical/shared";
import { mapUserToAuthUser } from "./auth.mapper";

export class AuthService {
  constructor(private readonly userRepo: UserRepository) {}

  private getJwtSecret(): string {
    const secret = process.env.JWT_SECRET;
    if (!secret) throw new Error("JWT_SECRET missing in .env");
    return secret;
  }

  async signup(input: SignupInput): Promise<AuthResult> {
    const email = input.email.trim().toLowerCase();

    const existing = await this.userRepo.findByEmail(email);
    if (existing) {
      throw new HttpError("Email already exists.", "EMAIL_EXISTS", 409);
    }

    if (input.password.length < 4) {
      throw new HttpError(
        "Password must be at least 4 characters long.",
        "PASSWORD_TOO_SHORT",
        422,
      );
    }

    const hashed = await bcrypt.hash(input.password, 12);

    const created = await this.userRepo.create({
      name: input.name.trim(),
      email,
      password: hashed,
    });

    const token = jwt.sign(
      { userId: created._id.toString(), email: created.email },
      this.getJwtSecret(),
      { expiresIn: "7d" },
    );

    const dto = mapUserToAuthUser(created);

    return {
      token,
      user: dto,
    };
  }

  async login(input: LoginInput): Promise<AuthResult> {
    const email = input.email.trim().toLowerCase();

    const user = await this.userRepo.findByEmail(email);
    if (!user) {
      throw new HttpError(
        "Invalid email or password.",
        "INVALID_CREDENTIALS",
        401,
      );
    }

    const ok = await bcrypt.compare(input.password, user.password);
    if (!ok) {
      throw new HttpError(
        "Invalid email or password.",
        "INVALID_CREDENTIALS",
        401,
      );
    }

    const token = jwt.sign(
      { userId: user._id.toString(), email: user.email },
      this.getJwtSecret(),
      { expiresIn: "7d" },
    );

    return {
      token,
      user: {
        id: user._id.toString(),
        email: user.email,
        name: user.name,
        status: user.status,
        ...(user.defaultShippingAddress && {
          defaultShippingAddress: user.defaultShippingAddress,
        }),
        ...(user.defaultBillingAddress && {
          defaultBillingAddress: user.defaultBillingAddress,
        }),
      },
    };
  }
}
