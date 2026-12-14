
import dotenv from "dotenv";
import { z } from "zod";

dotenv.config();

const envSchema = z.object({
  NODE_ENV: z
    .enum(["development", "production", "test"])
    .default("development"),

  PORT: z.coerce.number().int().positive().default(5000),

  FRONTEND_URL: z.string().url().default("http://localhost:5173"),

  MICROSOFT_CLIENT_ID: z.string().optional(),

  MICROSOFT_TENANT_ID: z.string().optional(),

  POWERBI_WORKSPACE_ID: z.string().optional(),

  POWERBI_DATASET_ID: z.string().optional(),

  OLLAMA_BASE_URL: z
    .string()
    .url()
    .default("http://localhost:11434"),

  OLLAMA_MODEL: z.string().default("qwen2.5:3b")
});

const parsedEnv = envSchema.safeParse(process.env);

if (!parsedEnv.success) {
  console.error("Invalid environment configuration:");

  console.error(parsedEnv.error.flatten().fieldErrors);

  throw new Error("Application environment validation failed");
}

export const env = parsedEnv.data;
