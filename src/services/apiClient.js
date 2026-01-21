const BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8000";

export async function request(path, { method = "GET", headers = {}, body } = {}) {
  const res = await fetch(`${BASE_URL}${path}`, {
    method,
    headers: { "Content-Type": "application/json", ...headers },
    body: body ? JSON.stringify(body) : undefined,
  });

  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    const msg = data?.message || `요청 실패: ${res.status}`;
    throw new Error(msg);
  }

  return data;
}
