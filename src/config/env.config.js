import dotenv from "dotenv";
dotenv.config();

import { z } from "zod";

const envSchema = z.object({
  PORT: z.coerce.number(),
  NODE_ENV: z.enum(["development", "production"]).default("development"),
});

const parsedResult = envSchema.safeParse(process.env);

if (!parsedResult.success) {
  console.log(parsedResult.error);
  process.exit(1);
}

export const env = parsedResult.data;
