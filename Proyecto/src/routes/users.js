import { Router } from "express";
import authenticate from "../middlewares/auth.js";
import { loadCurrentUser, requireAdmin, requireAdminOrOwner } from "../middlewares/authorize.js";
import { deleteUser, findUserById, getUsers } from "../services/users.js";

const router = Router();

router.use(authenticate, loadCurrentUser);

router.get("/", requireAdmin, async (req, res) => {
  res.json(await getUsers());
});

router.get("/:id", requireAdminOrOwner, async (req, res) => {
  const user = await findUserById(Number(req.params.id));
  if (!user) return res.status(404).json({ error: "User not found" });

  res.json(user);
});

router.delete("/:id", requireAdminOrOwner, async (req, res) => {
  const deletedUser = await deleteUser(Number(req.params.id));
  if (!deletedUser) return res.status(404).json({ error: "User not found" });

  res.json(deletedUser);
});

export default router;
