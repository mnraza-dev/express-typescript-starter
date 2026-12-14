import { Pool } from "pg";
import { drizzle } from "drizzle-orm/node-postgres";

import { databaseConfig } from "../../config/database.js";

export const pool = new Pool(databaseConfig);

export const db = drizzle(pool);