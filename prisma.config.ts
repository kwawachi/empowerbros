import path from "path";

// Export a plain config object. Some environments may not have `prisma/config` available,
// and this file is only needed by Prisma tooling — exporting a simple object avoids
// TypeScript trying to resolve an unavailable module during the Next.js build.
export default {
  schema: "prisma/schema.prisma",
  datasource: {
    url: process.env.TURSO_DATABASE_URL ?? `file:${path.join(process.cwd(), "prisma/dev.db")}`,
    authToken: process.env.TURSO_AUTH_TOKEN,
  },
};