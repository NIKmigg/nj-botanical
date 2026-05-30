import type { HydratedDocument } from "mongoose";
import type { UserDb } from "@nj-botanical/shared";

/* ------------------ Mongoose Document (WRITE) ------------------ */
export type UserDocument = HydratedDocument<UserDb>;
