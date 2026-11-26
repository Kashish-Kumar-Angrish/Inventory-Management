const API_BASE_URL = (
  import.meta.env.VITE_API_URL || import.meta.env.VITE_URI || ""
).replace(/\/+$/, "");

export async function apiRequest(path, { token, ...options } = {}) {
  const headers = {
    Accept: "application/json",
    ...(options.body ? { "Content-Type": "application/json" } : {}),
    ...options.headers,
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
  const response = await fetch(`${API_BASE_URL}${path}`, { ...options, headers });

  let result;
  try {
    result = await response.json();
  } catch {
    throw new Error("The server returned an invalid response.");
  }

  if (!response.ok) {
    throw new Error(result.message || "The request failed. Please try again.");
  }

  return result;
}
