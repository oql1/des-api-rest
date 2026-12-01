import { userRepository } from "../repositories/users.js";
import { hashPassword, verifyPassword } from "../utils/passwords.js";

function sanitizeUser(user) {
  if (!user) return undefined;
  const { password, ...sanitizedUser } = user;
  return sanitizedUser;
}

export async function getUsers() {
  return (await userRepository.findAll()).map(sanitizeUser);
}

export async function findUserById(id) {
  return sanitizeUser(await userRepository.findById(id));
}

export async function createUser({ password, ...data }) {
  const email = data.email.trim().toLowerCase();
  const hashedPassword = await hashPassword(password);
  return sanitizeUser(await userRepository.create({ ...data, email, password: hashedPassword, role: "user" }));
}

export async function authenticateUser(email, password) {
  const user = await userRepository.findByEmail(email.trim().toLowerCase());
  if (!user || !(await verifyPassword(password, user.password))) return undefined;
  return sanitizeUser(user);
}

export async function deleteUser(id) {
  return sanitizeUser(await userRepository.delete(id));
}
