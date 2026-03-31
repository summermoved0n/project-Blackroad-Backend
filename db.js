import pkg from "pg";
import "dotenv/config";

const { DB_HOST } = process.env;
const { Pool } = pkg;

export const pool = new Pool({
  connectionString: DB_HOST,
});
