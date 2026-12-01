import assert from "node:assert/strict";
import { test } from "node:test";
import request from "supertest";
import { userRepository } from "../src/repositories/users.js";
import { hashPassword } from "../src/utils/passwords.js";

function createTestUserRepository() {
  const users = [];
  let nextId = 1;

  return {
    async findAll() {
      return users.map((user) => ({ ...user }));
    },
    async findById(id) {
      return users.find((user) => user.id === id);
    },
    async findByEmail(email) {
      return users.find((user) => user.email === email);
    },
    async create(data) {
      if (users.some((user) => user.email === data.email)) return undefined;
      const user = { ...data, id: nextId++ };
      users.push(user);
      return { ...user };
    },
    async delete(id) {
      const index = users.findIndex((user) => user.id === id);
      if (index < 0) return undefined;
      return users.splice(index, 1)[0];
    },
  };
}

Object.assign(userRepository, createTestUserRepository());
await userRepository.create({ username: "Alice", email: "alice@example.com", role: "admin", password: await hashPassword("Alice123!") });
await userRepository.create({ username: "Bob", email: "bob@example.com", role: "user", password: await hashPassword("Bob12345!") });

process.env.JWT_SECRET = "test-secret-for-supertest-at-least-32-characters";
const { default: app } = await import("../src/app.js");

test("el registro concurrente conserva correos únicos", async () => {
  const newUser = {
    username: "Concurrent User",
    email: "concurrent@example.com",
    password: "Supertest123!",
  };
  const responses = await Promise.all([
    request(app).post("/api/auth/register").send(newUser),
    request(app).post("/api/auth/register").send(newUser),
  ]);
  assert.deepEqual(responses.map((response) => response.status).sort(), [201, 409]);
});

test("el registro acepta username de hasta 32 caracteres", async () => {
  const data = { username: "a".repeat(32), email: "length@example.com", password: "Supertest123!" };
  const response = await request(app).post("/api/auth/register").send(data).expect(201);
  assert.equal(response.body.username, data.username);
  await request(app)
    .post("/api/auth/register")
    .send({ ...data, username: "a".repeat(33) })
    .expect(400);
  await request(app)
    .post("/api/auth/register")
    .send({ name: "Test", email: "old-field@example.com", password: data.password })
    .expect(400);
});

test("un administrador puede eliminar otro usuario", async () => {
  const registration = await request(app)
    .post("/api/auth/register")
    .send({ username: "Delete User", email: "delete@example.com", password: "Supertest123!" })
    .expect(201);
  const login = await request(app)
    .post("/api/auth/login")
    .send({ email: "alice@example.com", password: "Alice123!" })
    .expect(200);
  const response = await request(app)
    .delete(`/api/users/${registration.body.id}`)
    .set("Authorization", `Bearer ${login.body.accessToken}`)
    .expect(200);
  assert.deepEqual(response.body, registration.body);
});

