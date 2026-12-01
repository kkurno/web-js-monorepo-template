const API_URL = process.env.API_URL ?? "http://localhost:4000";

export async function apiGet<T>(
  path: string,
  schema: { parse: (data: unknown) => T },
): Promise<T> {
  const res = await fetch(`${API_URL}${path}`);
  if (!res.ok) throw new Error(`GET ${path} failed with ${res.status}`);
  return schema.parse(await res.json());
}
