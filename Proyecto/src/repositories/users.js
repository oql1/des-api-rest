import { hashPassword } from "../utils/passwords.js";

// Almacenamiento en memoria; las contraseñas de ejemplo se guardan como hashes.
const users = [
  { id: 1, username: "Alice", email: "alice@example.com", role: "admin", password: await hashPassword("Alice123!") },
  { id: 2, username: "Bob", email: "bob@example.com", role: "user", password: await hashPassword("Bob12345!") },
];

let nextId = Math.max(...users.map((user) => user.id), 0) + 1;

export const userRepository = {
  async findAll() {
    return users.map((user) => ({ ...user }));
  },

  async findById(id) {
    const user = users.find((user) => user.id === id);
    return user ? { ...user } : undefined;
  },

  async findByEmail(email) {
    const user = users.find((user) => user.email === email);
    return user ? { ...user } : undefined;
  },

  async create(data) {
    if (users.some((user) => user.email === data.email)) return undefined;
    const user = { ...data, id: nextId++ };
    users.push(user);
    return { ...user };
  },

  async delete(id) {
    const index = users.findIndex((user) => user.id === id);
    if (index === -1) return undefined;
    return { ...users.splice(index, 1)[0] };
  },
};
