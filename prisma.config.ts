import path from "path";
import { defineConfig } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  datasource: {
    url: process.env.TURSO_DATABASE_URL ?? `file:${path.join(process.cwd(), "prisma/dev.db")}`,
    authToken: process.env.TURSO_AUTH_TOKEN,
  },
});