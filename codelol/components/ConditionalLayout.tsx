'use client';

// agent-notes: { ctx: "Conditional layout hiding global chrome on immersive routes", deps: ["next/navigation", "@/lib/navigation"], state: active, last: "sato@2026-12-20" }
import { usePathname } from "next/navigation";
import { isImmersiveRoute } from "@/lib/navigation";

export function ConditionalLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  if (isImmersiveRoute(pathname)) {
    return null;
  }

  return <>{children}</>;
}
