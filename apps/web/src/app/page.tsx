import { Suspense } from "react";
import { ApiStatus } from "@/features/health/api-status";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-2">
      <h1 className="text-2xl font-semibold">Web</h1>
      <Suspense fallback={<p>API: checking…</p>}>
        <ApiStatus />
      </Suspense>
    </main>
  );
}
