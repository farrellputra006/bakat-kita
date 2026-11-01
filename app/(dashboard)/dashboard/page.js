"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import {
  ArrowRight,
  BookOpen,
  Compass,
  LoaderCircle,
  Map,
  RefreshCw,
  Target,
} from "lucide-react";

const navigation = [
  {
    href: "/career-discovery",
    title: "Career Discovery",
    description: "Kenali minat dan lihat rekomendasi jalur karier.",
    icon: Compass,
    status: "Tersedia",
  },
  {
    href: "/skill-assessment",
    title: "Skill Assessment",
    description: "Uji delapan soal per skill, simpan jawaban, dan lihat level serta gap skill.",
    icon: Target,
    status: "Demo tersedia",
  },
  {
    href: "/roadmap",
    title: "Roadmap",
    description: "Urutan modul tampil setelah assessment dan enrollment tersedia.",
    icon: Map,
    status: "Perlu assessment + kelas",
  },
  {
    href: "/learning",
    title: "Learning",
    description: "Materi peserta ditampilkan dari enrollment dan roadmap aktif.",
    icon: BookOpen,
    status: "Perlu enrollment",
  },
];

const dimensions = ["R", "I", "A", "S", "E", "C"];

async function readPayload(response) {
  let payload;
  try {
    payload = await response.json();
  } catch {
    throw new Error("Respons server tidak dapat dibaca.");
  }
  if (!response.ok || !payload.success) {
    const error = new Error(payload.message || "Dashboard gagal dimuat.");
    error.status = response.status;
    throw error;
  }
  return payload;
}

export default function DashboardPage() {
  const router = useRouter();
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [signedOut, setSignedOut] = useState(false);

  const loadDashboard = useCallback(async (isRefresh = false) => {
    if (isRefresh) setLoading(true);
    setError("");
    setSignedOut(false);
    try {
      const response = await fetch("/api/dashboard", {
        credentials: "same-origin",
        cache: "no-store",
      });
      const payload = await readPayload(response);
      setSummary(payload.data);
    } catch (loadError) {
      setSummary(null);
      setError(loadError.message);
      setSignedOut(loadError.status === 401);
    } finally {
      if (isRefresh) setLoading(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/dashboard", {
      credentials: "same-origin",
      cache: "no-store",
    })
      .then(readPayload)
      .then((payload) => {
        if (!cancelled) setSummary(payload.data);
      })
      .catch((loadError) => {
        if (cancelled) return;
        setSummary(null);
        setError(loadError.message);
        setSignedOut(loadError.status === 401);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [loadDashboard]);

  async function logout() {
    try {
      const response = await fetch("/api/auth/demo-logout", {
        method: "POST",
        credentials: "same-origin",
      });
      if (!response.ok) throw new Error("Logout gagal. Coba lagi.");
      router.push("/login");
      router.refresh();
    } catch (logoutError) {
      setError(logoutError.message);
    }
  }

  const activeAttempt = summary?.activeAttempt;
  const completed = summary?.latestCompleted;

  return (
    <main className="min-h-screen bg-[#f6f8f7] text-ink">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <Link href="/" className="text-lg font-black tracking-tight text-brand">
            BakatKita
          </Link>
          <nav className="flex items-center gap-3 text-sm">
            <Link href="/career-discovery" className="font-semibold text-body hover:text-brand">
              Career Discovery
            </Link>
            <button type="button" onClick={logout} className="font-semibold text-body hover:text-rose-700">
              Keluar
            </button>
          </nav>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-5 py-9 sm:px-8 sm:py-12">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-semibold text-brand">Ruang peserta</p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">Dashboard</h1>
            <p className="mt-2 max-w-2xl text-body">
              Ringkasan ini diambil dari assessment yang terkait dengan akun aktif.
            </p>
          </div>
          <button
            type="button"
            onClick={() => loadDashboard(true)}
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 self-start rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-100 disabled:opacity-60 sm:self-auto"
          >
            <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
            Muat ulang
          </button>
        </div>

        {loading && (
          <div role="status" className="mt-8 flex items-center gap-3 rounded-2xl border border-slate-200 bk-surface p-6 text-body">
            <LoaderCircle className="h-5 w-5 animate-spin text-brand" />
            Memuat data dashboardâ€¦
          </div>
        )}

        {!loading && error && (
          <section role="alert" className="mt-8 rounded-2xl border border-rose-200 bg-rose-50 p-6 text-rose-900">
            <h2 className="font-bold">Dashboard belum dapat dimuat</h2>
            <p className="mt-2 text-sm">{error}</p>
            <div className="mt-4 flex flex-wrap gap-3">
              {signedOut ? (
                <Link href="/login" className="rounded-xl bg-brand px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-hover">
                  Masuk
                </Link>
              ) : (
                <button type="button" onClick={() => loadDashboard(true)} className="rounded-xl bg-rose-800 px-4 py-2.5 text-sm font-semibold text-white hover:bg-rose-900">
                  Coba lagi
                </button>
              )}
            </div>
          </section>
        )}

        {!loading && !error && summary && (
          <>
            {activeAttempt ? (
              <section className="mt-8 rounded-3xl bg-brand p-6 text-white shadow-[0_16px_40px_rgba(23,107,91,0.16)] sm:p-8">
                <p className="text-sm font-semibold text-white/80">Assessment sedang berlangsung</p>
                <h2 className="mt-2 text-2xl font-bold">Lanjutkan Career Discovery</h2>
                <p className="mt-2 max-w-xl text-sm leading-6 text-white/80">
                  Ada assessment yang belum selesai. Jawaban yang tersimpan akan dimuat saat kamu melanjutkan.
                </p>
                <Link href="/career-discovery" className="mt-5 inline-flex items-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-bold text-brand hover:bg-[#eaf2ee]">
                  Lanjutkan assessment <ArrowRight className="h-4 w-4" />
                </Link>
              </section>
            ) : completed ? (
              <section className="mt-8 rounded-3xl border border-[#dce7e2] bg-white p-6 shadow-sm sm:p-8">
                <p className="text-sm font-semibold text-brand">Career Discovery selesai</p>
                <h2 className="mt-2 text-2xl font-bold">Hasil terbarumu siap dilihat</h2>
                <p className="mt-2 text-sm text-body">
                  Rekomendasi dan skor di bawah dibaca dari hasil assessment terakhir pada akun ini.
                </p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <a href="#hasil-terbaru" className="inline-flex items-center gap-2 rounded-xl bg-brand px-4 py-3 text-sm font-bold text-white hover:bg-brand-hover">
                    Lihat hasil <ArrowRight className="h-4 w-4" />
                  </a>
                  <Link href="/career-discovery" className="rounded-xl border border-[#b9d0c7] bg-white px-4 py-3 text-sm font-bold text-brand hover:bg-[#f2f8f5]">
                    Mulai assessment baru
                  </Link>
                </div>
              </section>
            ) : (
              <section className="mt-8 rounded-3xl border border-[#dce7e2] bg-white p-6 shadow-sm sm:p-8">
                <p className="text-sm font-semibold text-brand">Langkah pertamamu</p>
                <h2 className="mt-2 text-2xl font-bold">Belum ada Career Discovery selesai</h2>
                <p className="mt-2 max-w-2xl text-sm leading-6 text-body">
                  Mulai assessment untuk menyimpan jawaban dan mendapatkan rekomendasi jalur karier.
                </p>
                <Link href="/career-discovery" className="mt-5 inline-flex items-center gap-2 rounded-xl bg-brand px-4 py-3 text-sm font-bold text-white hover:bg-brand-hover">
                  Mulai Career Discovery <ArrowRight className="h-4 w-4" />
                </Link>
              </section>
            )}

            {completed && (
              <section id="hasil-terbaru" className="mt-9 scroll-mt-6">
                <div className="flex flex-wrap items-end justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold text-brand">Hasil tersimpan</p>
                    <h2 className="mt-1 text-2xl font-bold">Rekomendasi Career Path</h2>
                  </div>
                  <p className="text-sm text-slate-500">Assessment #{completed.id}</p>
                </div>

                <div className="mt-5 grid gap-3 sm:grid-cols-3 lg:grid-cols-6">
                  {dimensions.map((dimension) => (
                    <div key={dimension} className="rounded-2xl border border-slate-200 bg-white p-4 text-center">
                      <p className="text-xs font-bold text-slate-500">{dimension}</p>
                      <p className="mt-1 text-xl font-bold">{Number.isFinite(completed.scores?.[dimension]) ? completed.scores[dimension] : "â€”"}<span className="text-sm font-medium text-slate-400">/30</span></p>
                    </div>
                  ))}
                </div>

                {completed.recommendations.length > 0 ? (
                  <div className="mt-4 grid gap-4 lg:grid-cols-3">
                    {completed.recommendations.map((recommendation) => (
                      <article key={`${completed.id}-${recommendation.careerPathId}`} className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                        <p className="text-xs font-bold uppercase tracking-wide text-brand">Rekomendasi #{recommendation.recommendationRank}</p>
                        <h3 className="mt-2 text-lg font-bold">{recommendation.careerPathName}</h3>
                        <p className="mt-2 text-sm text-body">Kecocokan {recommendation.matchPercent.toFixed(2)}%</p>
                        <div className="mt-5">
                          {recommendation.careerPathActive ? (
                            <Link href={`/career-paths/${encodeURIComponent(recommendation.slug)}`} className="inline-flex items-center gap-2 font-semibold text-brand hover:underline">
                              Buka Career Path <ArrowRight className="h-4 w-4" />
                            </Link>
                          ) : (
                            <span className="text-sm text-slate-500">Career Path ini sedang tidak aktif.</span>
                          )}
                        </div>
                      </article>
                    ))}
                  </div>
                ) : (
                  <p className="mt-4 rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm text-amber-900">
                    Hasil assessment tersimpan, tetapi belum memiliki rekomendasi yang dapat ditampilkan.
                  </p>
                )}
              </section>
            )}

            <section className="mt-10">
              <h2 className="text-2xl font-bold">Jelajahi fitur</h2>
              <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {navigation.map(({ href, title, description, icon: Icon, status }) => (
                  <Link key={href} href={href} className="group rounded-2xl border border-slate-200 bg-white p-5 transition hover:-translate-y-0.5 hover:border-[#9abbb0] hover:shadow-md">
                    <div className="flex items-center justify-between">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#eaf2ee] text-brand"><Icon className="h-5 w-5" /></span>
                      <span className="text-[11px] font-semibold text-slate-500">{status}</span>
                    </div>
                    <h3 className="mt-4 font-bold group-hover:text-brand">{title}</h3>
                    <p className="mt-2 text-sm leading-5 text-body">{description}</p>
                  </Link>
                ))}
              </div>
            </section>
          </>
        )}
      </div>
    </main>
  );
}






