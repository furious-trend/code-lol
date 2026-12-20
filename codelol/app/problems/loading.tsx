// agent-notes: { ctx: "Problems route loading state with shared token Spinner", deps: ["@/components/ui/Spinner"], state: "active", last: "sato@2026-12-20" }
import { Spinner } from "@/components/ui/Spinner";

export default function Loading() {
  return (
    <div className="flex min-h-[calc(100dvh-8rem)] items-center justify-center">
      <Spinner label="Loading problems" />
    </div>
  );
}
