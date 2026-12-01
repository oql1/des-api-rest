import assert from "node:assert/strict";
import { test } from "node:test";
import request from "supertest";

process.env.JWT_SECRET = "test-secret-for-supertest-at-least-32-characters";
const { default: app } = await import("../src/app.js");

test("POST /api/auth/register crea el usuario y permite verificar su perfil", async () => {
  const newUser = {
    username: "Test User",
    email: `supertest-${Date.now()}@example.com`,
    password: "Supertest123!",
  };

  const registration = await request(app)
    .post("/api/auth/register")
    .send(newUser)
    .expect(201);

  const expectedUser = {
    id: registration.body.id,
    username: newUser.username,
    email: newUser.email,
    role: "user",
  };
  assert.deepEqual(registration.body, expectedUser);

  const login = await request(app)
    .post("/api/auth/login")
    .send({ email: newUser.email, password: newUser.password })
    .expect(200);

  assert.ok(login.body.accessToken);

  const user = await request(app)
    .get(`/api/users/${registration.body.id}`)
    .set("Authorization", `Bearer ${login.body.accessToken}`)
    .expect(200);

  assert.deepEqual(user.body, expectedUser);

  await request(app)
    .get("/api/users")
    .set("Authorization", `Bearer ${login.body.accessToken}`)
    .expect(403);

  await request(app)
    .get("/api/users/1")
    .set("Authorization", `Bearer ${login.body.accessToken}`)
    .expect(403);
  await request(app)
    .delete("/api/users/1")
    .set("Authorization", `Bearer ${login.body.accessToken}`)
    .expect(403);

  const adminLogin = await request(app)
    .post("/api/auth/login")
    .send({ email: "alice@example.com", password: "Alice123!" })
    .expect(200);
  const adminToken = adminLogin.body.accessToken;
  const list = await request(app)
    .get("/api/users")
    .set("Authorization", `Bearer ${adminToken}`)
    .expect(200);
  assert.ok(list.body.some((item) => item.id === expectedUser.id));
  assert.ok(list.body.every((item) => !("password" in item)));
  await request(app)
    .get(`/api/users/${registration.body.id}`)
    .set("Authorization", `Bearer ${adminToken}`)
    .expect(200);

  await request(app)
    .post("/api/auth/register")
    .send({ ...newUser, email: "escalation@example.com", role: "admin" })
    .expect(400);

  await request(app).post("/api/auth/register").send(newUser).expect(409);

  const deleted = await request(app)
    .delete(`/api/users/${registration.body.id}`)
    .set("Authorization", `Bearer ${login.body.accessToken}`)
    .expect(200);
  assert.deepEqual(deleted.body, expectedUser);

  await request(app)
    .get(`/api/users/${registration.body.id}`)
    .set("Authorization", `Bearer ${login.body.accessToken}`)
    .expect(401);
  await request(app)
    .get(`/api/users/${registration.body.id}`)
    .set("Authorization", `Bearer ${adminToken}`)
    .expect(404);
  await request(app)
    .post("/api/auth/login")
    .send({ email: newUser.email, password: newUser.password })
    .expect(401);
});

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

test("GET /api/users rechaza peticiones sin token", async () => {
  const response = await request(app)
    .get("/api/users")
    .expect("Content-Type", /json/)
    .expect(401);

  assert.deepEqual(response.body, { error: "Unauthorized" });
});
