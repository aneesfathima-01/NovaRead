const configuredApiUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000/api";
const API_URL = configuredApiUrl.replace(/\/$/, "").endsWith("/api")
  ? configuredApiUrl.replace(/\/$/, "")
  : `${configuredApiUrl.replace(/\/$/, "")}/api`;

export async function api<T>(path: string, init: RequestInit = {}): Promise<T> {
  const token = typeof window !== "undefined" ? window.localStorage.getItem("novaread_token") : null;
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const response = await fetch(`${API_URL}${normalizedPath}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...init.headers
    }
  });

  if (!response.ok) {
    const body = await response.json().catch(() => null);
    const issueMessage = Array.isArray(body?.issues) ? body.issues[0]?.message : null;
    throw new Error(issueMessage ?? body?.message ?? `NovaRead API error: ${response.status}`);
  }

  return response.json() as Promise<T>;
}
