import { z } from "zod";

// For Client
export const PostitSchema = z.object({
  id: z.number().optional(),
  content: z
    .string()
    .trim()
    .min(1, { message: "Content must be at least 1 character long" })
    .max(1000, { message: "Content must be at most 1000 characters long" }),
    dateCreated: z.date().optional(),
    dateUpdated: z.date().optional(),
    skipCount: z.number().optional(), 
    dateSkipped: z.date().optional(),
    deleted: z.boolean().optional(),
    dateDeleted: z.date().optional(),
    inQueue: z.boolean().optional(),
    timeInQueue: z.number().optional(),
});

export const ServerPostitSchema = z.object({
  id: z.number(),
  content: z
    .string()
    .trim()
    .min(1, { message: "Content must be at least 1 character long" })
    .max(1000, { message: "Content must be at most 1000 characters long" }),
    dateCreated: z.date(), 
    dateUpdated: z.date(),
    skipCount: z.number(), 
    dateSkipped: z.date(),
    deleted: z.boolean(),
    dateDeleted: z.date(),
    inQueue: z.boolean(),
    timeInQueue: z.number(),
});

// For Client
export const SheetSchema = z.object({
  id: z.number().optional(),
  title: z
    .string()
    .trim()
    .min(1, { message: "Title must be at least 1 character long" })
    .max(100, { message: "Title must be at most 100 characters long" }),
  content: z
    .string()
    .trim()
    .min(1, { message: "Content must be at least 1 character long" })
    .max(1000, { message: "Content must be at most 1000 characters long" }),
  postits: z.array(PostitSchema),
  dateCreated: z.date(), 
  dateUpdated: z.date(),
});

export const ServerSheetSchema = z.object({
  id: z.number(),
  title: z
    .string()
    .trim()
    .min(1, { message: "Title must be at least 1 character long" })
    .max(100, { message: "Title must be at most 100 characters long" }),
  content: z
    .string()
    .trim()
    .min(1, { message: "Content must be at least 1 character long" })
    .max(1000, { message: "Content must be at most 1000 characters long" }),
  postits: z.array(ServerPostitSchema),
  dateCreated: z.date(), 
  dateUpdated: z.date(),
});

export type TPostit = z.infer<typeof PostitSchema>;
export type TServerPostit = z.infer<typeof ServerPostitSchema>;
export type TSheet = z.infer<typeof SheetSchema>;
export type TServerSheet = z.infer<typeof ServerSheetSchema>;