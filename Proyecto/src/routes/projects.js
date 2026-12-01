import { Router } from "express";
import authenticate from "../middlewares/auth.js";
import { loadCurrentUser } from "../middlewares/authorize.js";
import { validate, validateId } from "../middlewares/validate.js";
import { projectRepository } from "../repositories/projects.js";
import { taskRepository } from "../repositories/tasks.js";
import { createProjectSchema, updateProjectSchema } from "../schemas/projects.js";
import { createTaskSchema } from "../schemas/tasks.js";

const router = Router();
router.use(authenticate, loadCurrentUser);
router.param("id", validateId);

router.get("/", async (req, res) => res.json(await projectRepository.findAll(req.currentUser.id)));
router.post("/", validate(createProjectSchema), async (req, res) => {
  res.status(201).json(await projectRepository.create(req.currentUser.id, res.locals.validated));
});

router.get("/:id", async (req, res) => {
  const project = await projectRepository.findById(Number(req.params.id), req.currentUser.id);
  if (!project) return res.status(404).json({ error: "Project not found" });
  res.json(project);
});
router.patch("/:id", validate(updateProjectSchema), async (req, res) => {
  const project = await projectRepository.update(Number(req.params.id), req.currentUser.id, res.locals.validated);
  if (!project) return res.status(404).json({ error: "Project not found" });
  res.json(project);
});
router.delete("/:id", async (req, res) => {
  const project = await projectRepository.delete(Number(req.params.id), req.currentUser.id);
  if (!project) return res.status(404).json({ error: "Project not found" });
  res.json(project);
});

router.post("/:id/tasks", validate(createTaskSchema), async (req, res) => {
  const task = await taskRepository.create(Number(req.params.id), req.currentUser.id, res.locals.validated);
  if (!task) return res.status(404).json({ error: "Project not found" });
  res.status(201).json(task);
});

export default router;
