const request = require("supertest");
const app = require("../src/app");

describe("Employee API", () => {
  test("GET /", async () => {
    const res = await request(app).get("/");
    expect(res.status).toBe(200);
  });

  test("GET /health", async () => {
    const res = await request(app).get("/health");
    expect(res.body.status).toBe("UP");
  });

  test("GET employees", async () => {
    const res = await request(app).get("/api/employees");
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  test("POST employee", async () => {
    const res = await request(app).post("/api/employees")
      .send({ name: "Virendra", role: "DevOps Engineer" });
    expect(res.status).toBe(201);
  });

  test("Reject invalid employee", async () => {
    const res = await request(app).post("/api/employees")
      .send({ name: "Test" });
    expect(res.status).toBe(400);
  });
});
