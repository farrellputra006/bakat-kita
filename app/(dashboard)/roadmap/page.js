import { redirect } from "next/navigation";
import { requireUser } from "@/lib/auth/require-user";
import RoadmapView from "@/components/roadmap/roadmap-view";

export const instant = false;

export default async function RoadmapPage() {
  const auth = await requireUser();
  if (!auth.user) redirect("/login?next=%2Froadmap");
  if (auth.user.role !== "USER") return <main className="bk-page"><div className="bk-container py-12"><section className="bk-surface p-8"><h1 className="text-2xl font-bold text-ink">Halaman peserta</h1><p className="mt-3 text-body">Roadmap hanya tersedia untuk akun peserta.</p></section></div></main>;
  return <RoadmapView />;
}
