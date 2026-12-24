// Public Projects API (backend/projects): GET /api/projects returns { projects: [...] },
// published projects only, newest first.
// VITE_API_BASE_URL is the API's origin with no trailing slash. Left empty, requests go to the
// same site; in development Vite forwards /api to Django (see vite.config.js).
const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL ?? "").replace(/\/+$/, "");

export async function fetchProjects({ signal } = {}) {
  const response = await fetch(`${API_BASE_URL}/api/projects`, {
    headers: { Accept: "application/json" },
    signal,
  });
  if (!response.ok) {
    throw new Error(`Projects request failed with status ${response.status}`);
  }
  const data = await response.json();
  if (!Array.isArray(data?.projects)) {
    throw new Error("Projects response has no projects list");
  }
  return data.projects;
}
