import { email, z } from "zod";

export const userNameVelidation = z
  .string()
  .min(2, "Username must be atlease 2 character.")
  .max(20, "Username must not more then 20 character.")
  .regex(/^[a-zA-Z0-9]{3,20}$/, "Username must not contain Special character.");

export const signUpSchema = z.object({
  username: userNameVelidation,
  email: z.email({ message: "Invalid email address" }),
  password: z
    .string()
    .min(8, { message: "password must be at least 8 characters" }),
});
