import { test, expect } from "@playwright/test";

const API_BASE = "http://localhost:8080";

test.describe("Go API E2E Tests", () => {
  test("health check should return healthy", async ({ request }) => {
    const response = await request.get(`${API_BASE}/health`);
    expect(response.ok()).toBeTruthy();
    const data = await response.json();
    expect(data.status).toBe("healthy");
  });

  test("should get all users", async ({ request }) => {
    const response = await request.get(`${API_BASE}/users`);
    expect(response.ok()).toBeTruthy();
    const users = await response.json();
    expect(Array.isArray(users)).toBeTruthy();
  });

  test("should create a new user", async ({ request }) => {
    const response = await request.post(`${API_BASE}/users`, {
      data: { name: "Test User", email: "test@example.com" },
    });
    expect(response.status()).toBe(201);
  });

  test("should get user by ID", async ({ request }) => {
    const response = await request.get(`${API_BASE}/users/1`);
    expect(response.ok()).toBeTruthy();
    const user = await response.json();
    expect(user.id).toBe("1");
  });
});
