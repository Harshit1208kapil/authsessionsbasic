const API_URL = "http://localhost:8080";

export function login(data) {
  return fetch(`${API_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include", // REQUIRED FOR SESSION
    body: JSON.stringify(data),
  });
}

export function signup(data) {
  return fetch(`${API_URL}/auth/signup`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
}

export function getUser() {
  return fetch(`${API_URL}/dashboard/user`, {
    credentials: "include", // REQUIRED FOR SESSION
  });
}

export function logout() {
  return fetch(`${API_URL}/auth/logout`, {
    method: "POST",
    credentials: "include",
  });
}
