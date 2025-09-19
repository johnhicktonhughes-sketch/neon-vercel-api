import { drizzle } from 'drizzle-orm/neon-http';
import { neon } from '@neondatabase/serverless';

// one HTTP connection per request (serverless-friendly)
const sql = neon(process.env.POSTGRES_URL!);
export const db = drizzle(sql);
