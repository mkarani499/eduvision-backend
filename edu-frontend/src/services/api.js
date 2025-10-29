// src/services/api.js
const API_BASE = process.env.REACT_APP_API_URL || "http://localhost:5000/api";

export async function register(user) {
  const res = await fetch(`${API_BASE}/auth/register`, {
    method:"POST",
    headers:{"Content-Type":"application/json"},
    body: JSON.stringify(user)
  });
  return res.json();
}

export async function login(credentials) {
  const res = await fetch(`${API_BASE}/auth/login`, {
    method:"POST",
    headers:{"Content-Type":"application/json"},
    body: JSON.stringify(credentials)
  });
  return res.json();
}

export async function getVideos(token) {
  const res = await fetch(`${API_BASE}/videos`, {
    headers: { "Authorization": `Bearer ${token}` }
  });
  return res.json();
}
