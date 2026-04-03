import { pool } from "../db.js";

export const getUsers = async (req, res) => {
  const test = await pool.query("SELECT * FROM public.categories");
  console.log("Database connection test successful:", test.rows);

  res.json({ message: "Welcome to the API", users: test.rows });
};
