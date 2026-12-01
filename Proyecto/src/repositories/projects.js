import { pool } from "../config/database.js";

const columns = 'id, owner_id AS "ownerId", name, description, created_at AS "createdAt"';
const updateColumns = { name: "name", description: "description" };

export const projectRepository = {
  async findAll(ownerId) {
    return (await pool.query(`SELECT ${columns} FROM public.projects WHERE owner_id = $1 ORDER BY id`, [ownerId])).rows;
  },
  async findById(id, ownerId) {
    return (await pool.query(`SELECT ${columns} FROM public.projects WHERE id = $1 AND owner_id = $2`, [id, ownerId])).rows[0];
  },
  async create(ownerId, data) {
    return (await pool.query(
      `INSERT INTO public.projects (owner_id, name, description) VALUES ($1, $2, $3) RETURNING ${columns}`,
      [ownerId, data.name, data.description],
    )).rows[0];
  },
  async update(id, ownerId, data) {
    const values = [id, ownerId];
    const assignments = Object.entries(data).map(([key, value]) => {
      values.push(value);
      return `${updateColumns[key]} = $${values.length}`;
    });
    return (await pool.query(
      `UPDATE public.projects SET ${assignments.join(", ")} WHERE id = $1 AND owner_id = $2 RETURNING ${columns}`,
      values,
    )).rows[0];
  },
  async delete(id, ownerId) {
    return (await pool.query(`DELETE FROM public.projects WHERE id = $1 AND owner_id = $2 RETURNING ${columns}`, [id, ownerId])).rows[0];
  },
};
