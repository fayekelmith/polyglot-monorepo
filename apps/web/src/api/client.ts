const API_BASE = "http://localhost:8080";

export async function getUsers() {
  return fetch(`${API_BASE}/users`);
}

export async function getUserById(id: string) {
  return fetch(`${API_BASE}/users/${id}`);
}

export async function createUser(name: string, email: string) {
  return fetch(`${API_BASE}/users`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email }),
  });
}

export async function healthCheck() {
  return fetch(`${API_BASE}/health`);
}
