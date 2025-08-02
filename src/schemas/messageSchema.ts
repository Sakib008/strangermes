import { z } from "zod";

export const messageSchema = z.object({
  content: z
    .string()
    .min(10, "Content must be atleast 10 character")
    .max(300, "Content should not be more then 300 characters"),
});
