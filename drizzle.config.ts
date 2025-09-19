import { config as loadEnv } from 'dotenv';
loadEnv({ path: '.env.local' }); // <-- loads your .env.local

import { defineConfig } from 'drizzle-kit';

export default defineConfig({
  dialect: 'postgresql',
  schema: './src/db/schema.ts',
  out: './drizzle',
  dbCredentials: {
    url: process.env.POSTGRES_URL!, // make sure this exists in .env.local
  },
});
