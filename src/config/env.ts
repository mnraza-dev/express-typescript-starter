import "dotenv/config";
import { z } from "zod";


const envSchema = z.object({
    NODE_ENV: z
        .enum(["development", "production", "test"])
        .default('development'),
    PORT: z.coerce
        .number()
        .int()
        .min(1)
        .max(65535)
        .default(4000),
    CORS_ORIGIN: z
    .string()
    .default("http://localhost:3000"),
});

const parsedEnv = envSchema.safeParse(process.env);

if(!parsedEnv.success){
    console.error("Invalid env configuration");
    console.error(parsedEnv.error.flatten().fieldErrors);
    process.exit(1);
}

export const env = parsedEnv.data;