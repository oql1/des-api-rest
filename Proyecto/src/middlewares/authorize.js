import { findUserById } from "../services/users.js";

export async function loadCurrentUser(req, res, next) {
  const id = Number(req.auth?.sub);
  if (!Number.isSafeInteger(id) || id < 1) {
    return res.status(401).json({ error: "Unauthorized" });
  }

  const user = await findUserById(id);
  if (!user) return res.status(401).json({ error: "Unauthorized" });
  req.currentUser = user;
  next();
}

export function requireAdmin(req, res, next) {
  if (req.currentUser.role !== "admin") {
    return res.status(403).json({ error: "Forbidden" });
  }
  next();
}

export function requireAdminOrOwner(req, res, next) {
  if (req.currentUser.role !== "admin" && req.currentUser.id !== Number(req.params.id)) {
    return res.status(403).json({ error: "Forbidden" });
  }
  next();
}
