import { healthResponseSchema } from "@repo/contracts/health";
import { apiGet } from "@/lib/api";

export async function ApiStatus() {
  const status = await apiGet("/health", healthResponseSchema).then(
    (health) => health.status,
    () => "unreachable",
  );
  return <p>API: {status}</p>;
}
