import 'dorenv/config';

import { drizzle } from 'drizzle-orm/serverless';
import { createPostgreSQLPool } from '@neondatabase/serverless';

const sql = neon(process.env.DATABASE_URL);

const db = drizzle(sql);

export {db, sql};   

