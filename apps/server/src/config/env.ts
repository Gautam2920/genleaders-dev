import dotenv from "dotenv";
import { z } from "zod";
import type { StringValue } from "ms";

dotenv.config();

const envSchema = z.object({
    NODE_ENV: z.enum([
        "development",
        "production",
        "test",
    ]),

    PORT: z.coerce.number(),

    DATABASE_URL: z.string(),

    JWT_SECRET: z.string().min(32),

    JWT_EXPIRES_IN: z.custom<StringValue>(),

    JWT_REFRESH_SECRET: z.string(),

    CLIENT_URL: z.string().url(),
});

export const env = envSchema.parse(process.env);