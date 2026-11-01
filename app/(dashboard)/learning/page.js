import { redirect } from "next/navigation";
import { requireUser } from "@/lib/auth/require-user";
import LearningView from "@/components/learning/learning-view";

export const instant = false;

export default async function LearningPage() {
  const auth = await requireUser();
  if (!auth.user) redirect("/login?next=%2Flearning");
  if (auth.user.role !== "USER") return <main className="bk-page"><div className="bk-container py-12"><section className="bk-surface p-8"><h1 className="text-2xl font-bold text-ink">Halaman peserta</h1><p className="mt-3 text-body">Learning hanya tersedia untuk akun peserta.</p></section></div></main>;
  return <LearningView />;
}
