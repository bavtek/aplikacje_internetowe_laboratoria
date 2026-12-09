const { describe, it, after } = require("node:test");
const assert = require("node:assert/strict");
const request = require("supertest");
const app = require("../src/app");
const pool = require("../src/db/mysql");

describe("REST API /api/v1/students", () => {
  let createdStudentId;
  const uniqueEmail = `test.${Date.now()}@example.com`;

  after(async () => {
    await pool.end();
  });

  it("POST /api/v1/students -> 201 i nagłówek Location dla poprawnych danych", async () => {
    const res = await request(app)
      .post("/api/v1/students")
      .send({
        fullName: "Jan Testowy",
        email: uniqueEmail,
        city: "Lublin",
        fieldOfStudy: "Informatyka",
        year: 2
      });

    assert.equal(res.status, 201);
    assert.ok(res.body.id);
    assert.equal(res.body.fullName, "Jan Testowy");
    assert.equal(res.body.active, true);
    assert.equal(res.headers.location, `/api/v1/students/${res.body.id}`);

    createdStudentId = res.body.id;
  });

  it("POST /api/v1/students -> 409 Conflict dla duplikatu e-maila", async () => {
    const res = await request(app)
      .post("/api/v1/students")
      .send({
        fullName: "Inny Student",
        email: uniqueEmail,
        city: "Warszawa",
        fieldOfStudy: "Matematyka",
        year: 3
      });

    assert.equal(res.status, 409);
    assert.match(res.headers["content-type"], /application\/problem\+json/);
    assert.equal(res.body.status, 409);
  });

  it("POST /api/v1/students -> 400 problem+json dla błędnych danych wejściowych", async () => {
    const res = await request(app)
      .post("/api/v1/students")
      .send({
        fullName: "Ab",
        email: "niepoprawny-email",
        city: "",
        fieldOfStudy: "Informatyka",
        year: 7,
        active: "tak"
      });

    assert.equal(res.status, 400);
    assert.match(res.headers["content-type"], /application\/problem\+json/);
    assert.ok(Array.isArray(res.body.errors));
    assert.ok(res.body.errors.length >= 4);
  });

  it("GET /api/v1/students -> 200 oraz struktura paginacji", async () => {
    const res = await request(app).get("/api/v1/students?page=1&limit=5");

    assert.equal(res.status, 200);
    assert.ok(Array.isArray(res.body.items));
    assert.equal(res.body.page, 1);
    assert.equal(res.body.limit, 5);
    assert.equal(typeof res.body.total, "number");
    assert.equal(typeof res.body.pages, "number");
  });

  it("GET /api/v1/students/:id -> 404 dla nieistniejącego studenta", async () => {
    const res = await request(app).get("/api/v1/students/999999");

    assert.equal(res.status, 404);
    assert.match(res.headers["content-type"], /application\/problem\+json/);
  });

  it("PATCH /api/v1/students/:id -> 200 i zmiana pola active", async () => {
    const res = await request(app)
      .patch(`/api/v1/students/${createdStudentId}`)
      .send({ active: false });

    assert.equal(res.status, 200);
    assert.equal(res.body.active, false);
  });

  it("GET /api/v1/students/:id/courses -> 200 i tablica kursów studenta", async () => {
    const res = await request(app).get(`/api/v1/students/${createdStudentId}/courses`);

    assert.equal(res.status, 200);
    assert.ok(Array.isArray(res.body));
  });

  it("DELETE /api/v1/students/:id -> 204, a ponowne wywołanie -> 404", async () => {
    const firstDelete = await request(app).delete(`/api/v1/students/${createdStudentId}`);
    assert.equal(firstDelete.status, 204);

    const secondDelete = await request(app).delete(`/api/v1/students/${createdStudentId}`);
    assert.equal(secondDelete.status, 404);
  });
});
