import { z } from "zod";

export const userSchema = z.object({
  username: z.string().trim().min(1).max(32),
  email: z.string().trim().email().toLowerCase(),
  password: z.string().min(8).max(128),
}).strict();
