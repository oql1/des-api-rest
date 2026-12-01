import { z } from "zod";

const fields = {
  name: z.string().trim().min(1).max(100),
  description: z.string().trim().max(2000),
};

export const createProjectSchema = z.object({
  name: fields.name,
  description: fields.description.default(""),
}).strict();

export const updateProjectSchema = z.object(fields).partial().strict()
  .refine((data) => Object.keys(data).length > 0, "At least one field is required");
