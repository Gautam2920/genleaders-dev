import { z } from "zod";

export const createArticleSchema = z.object({
    title: z
        .string()
        .trim()
        .min(5)
        .max(255),

    slug: z
        .string()
        .trim()
        .min(5)
        .max(255),

    excerpt: z
        .string()
        .trim()
        .min(10),

    content: z.unknown(),

    cover_image: z
        .string()
        .url()
        .nullable()
        .optional(),

    category_id: z
        .number()
        .int()
        .positive(),

    reading_time: z
        .number()
        .int()
        .positive(),

    is_featured: z
        .boolean()
        .default(false),

    status: z.enum([
        "draft",
        "published",
        "archived",
    ]),
});

export const updateArticleSchema =
    createArticleSchema.partial();

export type CreateArticleDto =
    z.infer<typeof createArticleSchema>;

export type UpdateArticleDto =
    z.infer<typeof updateArticleSchema>;