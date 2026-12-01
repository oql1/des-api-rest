import { Router } from "express";
import authenticate from "../middlewares/auth.js";
import { loadCurrentUser } from "../middlewares/authorize.js";
import { validate, validateId } from "../middlewares/validate.js";
import { taskRepository } from "../repositories/tasks.js";
import { taskFiltersSchema, updateTaskSchema } from "../schemas/tasks.js";

const router = Router();
router.use(authenticate, loadCurrentUser);
router.param("id", validateId);

router.get("/", validate(taskFiltersSchema, "query"), async (req, res) => {
  res.json(await taskRepository.findAll(req.currentUser.id, res.locals.validated));
});

router.get("/:id", async (req, res) => {
  const task = await taskRepository.findById(Number(req.params.id), req.currentUser.id);
  if (!task) return res.status(404).json({ error: "Task not found" });
  res.json(task);
});
router.patch("/:id", validate(updateTaskSchema), async (req, res) => {
  const task = await taskRepository.update(Number(req.params.id), req.currentUser.id, res.locals.validated);
  if (!task) return res.status(404).json({ error: "Task not found" });
  res.json(task);
});
router.delete("/:id", async (req, res) => {
  const task = await taskRepository.delete(Number(req.params.id), req.currentUser.id);
  if (!task) return res.status(404).json({ error: "Task not found" });
  res.json(task);
});

export default router;
