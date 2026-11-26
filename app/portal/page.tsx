import type { Metadata } from "next";
import { PortalLogin } from "@/components/PortalLogin";

export const metadata: Metadata = { title: "Member Portal", robots: { index: false } };

export default function PortalPage() {
  return (
    <main className="bg-grain flex min-h-screen items-center justify-center px-5 py-16">
      <PortalLogin />
    </main>
  );
}
