import { pool } from "../config/database.js";

export function createUserRepository(database) {
  return {
    async findAll() {
      const result = await database.query("SELECT id, username, email, password, role FROM public.api_users ORDER BY id");
      return result.rows;
    },

    async findById(id) {
      const result = await database.query("SELECT id, username, email, password, role FROM public.api_users WHERE id = $1", [id]);
      return result.rows[0];
    },

    async findByEmail(email) {
      const result = await database.query("SELECT id, username, email, password, role FROM public.api_users WHERE email = $1", [email]);
      return result.rows[0];
    },

    async create({ username, email, password, role }) {
      try {
        const result = await database.query(
          `INSERT INTO public.api_users (username, email, password, role)
           VALUES ($1, $2, $3, $4)
           RETURNING id, username, email, password, role`,
          [username, email, password, role],
        );
        return result.rows[0];
      } catch (error) {
        if (error.code === "23505" && error.constraint === "api_users_email_key") return undefined;
        throw error;
      }
    },

    async delete(id) {
      const result = await database.query(
        "DELETE FROM public.api_users WHERE id = $1 RETURNING id, username, email, password, role", [id],
      );
      return result.rows[0];
    },
  };
}

export const userRepository = createUserRepository(pool);
