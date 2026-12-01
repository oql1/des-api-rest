import { Router } from "express";
import { authenticateUser, createUser } from "../services/users.js";
import { loginSchema } from "../schemas/auth.js";
import { userSchema } from "../schemas/users.js";
import { signAccessToken } from "../utils/tokens.js";

const router = Router();

router.post("/register", async (req, res) => {
  const result = userSchema.safeParse(req.body);

  if (!result.success) {
    return res.status(400).json({
      error: "Invalid user data",
      details: result.error.issues.map((issue) => ({
        field: issue.path.join(".") || "body",
        message: issue.message,
      })),
    });
  }

  const user = await createUser(result.data);
  if (!user) return res.status(409).json({ error: "Email already registered" });

  return res.status(201).json(user);
});

router.post("/login", async (req, res) => {
  const result = loginSchema.safeParse(req.body);
  if (!result.success) {
    return res.status(401).json({ error: "Invalid email or password" });
  }

  const { email, password } = result.data;
  const user = await authenticateUser(email, password);
  if (!user) {
    return res.status(401).json({ error: "Invalid email or password" });
  }

  return res.json({ accessToken: signAccessToken(user) });
});

export default router;
