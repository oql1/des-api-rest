import { pool } from "../config/database.js";

const fields = 't.id, t.project_id AS "projectId", t.title, t.description, t.status, t.priority, t.due_date AS "dueDate", t.created_at AS "createdAt"';
const columns = 'id, project_id AS "projectId", title, description, status, priority, due_date AS "dueDate", created_at AS "createdAt"';
const updateColumns = { title: "title", description: "description", status: "status", priority: "priority", dueDate: "due_date" };

export const taskRepository = {
  async findAll(ownerId, filters) {
    return (await pool.query(
      `SELECT ${fields} FROM public.tasks t JOIN public.projects p ON p.id = t.project_id
       WHERE p.owner_id = $1 AND ($2::text IS NULL OR t.status = $2)
       AND ($3::text IS NULL OR t.priority = $3) AND ($4::integer IS NULL OR t.project_id = $4) ORDER BY t.id`,
      [ownerId, filters.status ?? null, filters.priority ?? null, filters.projectId ?? null],
    )).rows;
  },
  async findById(id, ownerId) {
    return (await pool.query(
      `SELECT ${fields} FROM public.tasks t JOIN public.projects p ON p.id = t.project_id WHERE t.id = $1 AND p.owner_id = $2`,
      [id, ownerId],
    )).rows[0];
  },
  async create(projectId, ownerId, data) {
    return (await pool.query(
      `INSERT INTO public.tasks (project_id, title, description, status, priority, due_date)
       SELECT id, $3, $4, $5, $6, $7 FROM public.projects WHERE id = $1 AND owner_id = $2 RETURNING ${columns}`,
      [projectId, ownerId, data.title, data.description, data.status, data.priority, data.dueDate],
    )).rows[0];
  },
  async update(id, ownerId, data) {
    const values = [id, ownerId];
    const assignments = Object.entries(data).map(([key, value]) => {
      values.push(value);
      return `${updateColumns[key]} = $${values.length}`;
    });
    return (await pool.query(
      `UPDATE public.tasks SET ${assignments.join(", ")} WHERE id = $1
       AND project_id IN (SELECT id FROM public.projects WHERE owner_id = $2) RETURNING ${columns}`,
      values,
    )).rows[0];
  },
  async delete(id, ownerId) {
    return (await pool.query(
      `DELETE FROM public.tasks WHERE id = $1
       AND project_id IN (SELECT id FROM public.projects WHERE owner_id = $2) RETURNING ${columns}`,
      [id, ownerId],
    )).rows[0];
  },
};
