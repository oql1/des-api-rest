import { z } from "zod";

const fields = {
  title: z.string().trim().min(1).max(200),
  description: z.string().trim().max(2000),
  status: z.enum(["pending", "in_progress", "done"]),
  priority: z.enum(["low", "medium", "high"]),
  dueDate: z.iso.date().nullable(),
};

export const createTaskSchema = z.object({
  title: fields.title,
  description: fields.description.default(""),
  status: fields.status.default("pending"),
  priority: fields.priority.default("medium"),
  dueDate: fields.dueDate.default(null),
}).strict();

export const updateTaskSchema = z.object(fields).partial().strict()
  .refine((data) => Object.keys(data).length > 0, "At least one field is required");

export const taskFiltersSchema = z.object({
  status: fields.status.optional(),
  priority: fields.priority.optional(),
  projectId: z.string().regex(/^[1-9]\d*$/).transform(Number)
    .refine((id) => Number.isSafeInteger(id) && id <= 2147483647).optional(),
}).strict();
