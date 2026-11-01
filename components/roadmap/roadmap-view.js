"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, BookOpen, CircleHelp, LoaderCircle, RotateCcw } from "lucide-react";

export default function RoadmapView() {
  const [state, setState] = useState({ loading: true, data: null, error: "" });
  async function fetchRoadmap() {
    try {
      const response = await fetch("/api/roadmap", { credentials: "same-origin", cache: "no-store" });
      const payload = await response.json().catch(() => null);
      if (response.status === 409) return { loading: false, data: null, error: payload?.message || "Selesaikan assessment dan enrollment untuk membuka roadmap." };
      if (!response.ok || !payload?.success) throw new Error(payload?.message || "Roadmap tidak dapat dimuat.");
      return { loading: false, data: payload.data, error: "" };
    } catch (error) { return { loading: false, data: null, error: error.message }; }
  }
  function load() { setState({ loading: true, data: null, error: "" }); fetchRoadmap().then(setState); }
  useEffect(() => { let active = true; fetchRoadmap().then((value) => { if (active) setState(value); }); return () => { active = false; }; }, []);
  return <main className="bk-page"><div className="bk-container max-w-5xl py-8 sm:py-12"><nav className="mb-7 flex gap-4 text-sm font-semibold"><Link href="/dashboard" className="text-brand hover:underline">Dashboard</Link><Link href="/skill-assessment" className="text-brand hover:underline">Skill Assessment</Link><Link href="/learning" className="text-brand hover:underline">Learning</Link></nav>
    <header className="mb-7"><p className="bk-eyebrow">Perjalanan belajar</p><h1 className="mt-2 text-3xl font-bold text-ink">Roadmap</h1><p className="mt-3 max-w-2xl leading-7 text-body">Urutan modul dan prioritas berasal dari enrollment, hasil assessment, skill gap, serta prasyarat yang tersimpan.</p></header>
    {state.loading && <section className="bk-surface flex items-center gap-3 p-6" role="status"><LoaderCircle className="h-5 w-5 animate-spin text-brand" aria-hidden="true" />Memuat roadmap peserta…</section>}
    {!state.loading && state.error && <section className="bk-surface p-6 sm:p-8" role="status"><span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--bk-soft)] text-brand"><CircleHelp className="h-5 w-5" aria-hidden="true" /></span><h2 className="mt-4 text-xl font-bold text-ink">Roadmap belum tersedia</h2><p className="mt-2 max-w-2xl leading-6 text-body">{state.error}</p><div className="mt-5 flex flex-wrap gap-3"><Link href="/skill-assessment" className="bk-button-primary">Buka Skill Assessment <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link><button type="button" onClick={load} className="bk-button-secondary"><RotateCcw className="h-4 w-4" aria-hidden="true" />Coba lagi</button></div></section>}
    {!state.loading && state.data && <><section className="bk-surface mb-5 p-5 sm:p-7"><p className="bk-eyebrow">Career Path aktif</p><h2 className="mt-1 text-xl font-bold text-ink">{state.data.careerPath.name}</h2><p className="mt-2 text-sm text-body">{state.data.modules.length} modul dari roadmap aktif</p></section>{state.data.modules.length ? <ol className="space-y-4">{state.data.modules.map((module) => <li key={module.id} className="bk-surface p-5 sm:p-6"><div className="flex flex-wrap items-start justify-between gap-3"><div><p className="text-xs font-bold uppercase tracking-wide text-brand">Modul {module.position} · {module.skill.name}</p><h3 className="mt-1 text-lg font-bold text-ink">{module.title}</h3>{module.summary && <p className="mt-2 max-w-3xl text-sm leading-6 text-body">{module.summary}</p>}</div><span className="rounded-full bg-[var(--bk-soft)] px-3 py-1 text-xs font-semibold text-brand">{module.progress.status === "COMPLETED" ? "Selesai" : module.progress.status === "IN_PROGRESS" ? "Berlangsung" : module.progress.status === "AVAILABLE" ? "Tersedia" : "Menunggu prasyarat"}</span></div><div className="mt-4 flex flex-wrap gap-3 text-sm text-body"><span>Gap {module.gap}</span><span>Prioritas {module.priority}</span>{module.mastered && <span>Skill sudah memenuhi target assessment</span>}</div>{module.materials.length > 0 ? <details className="mt-5 rounded-xl border border-[var(--bk-border)] p-4"><summary className="flex cursor-pointer items-center gap-2 font-semibold text-ink"><BookOpen className="h-4 w-4 text-brand" aria-hidden="true" />{module.materials.length} materi</summary><ul className="mt-3 space-y-2">{module.materials.map((material) => <li key={material.id} className="rounded-lg bg-[var(--background)] p-3">{material.url ? <a href={material.url} target="_blank" rel="noreferrer" className="text-sm font-semibold text-brand hover:underline">{material.title}</a> : <p className="text-sm font-semibold text-ink">{material.title}</p>}{material.content && <p className="mt-1 whitespace-pre-line text-sm leading-6 text-body">{material.content}</p>}</li>)}</ul></details> : <p className="mt-4 text-sm text-muted">Materi untuk modul ini belum tersedia.</p>}</li>)}</ol> : <p className="bk-surface p-6 text-body">Roadmap aktif belum memiliki modul.</p>}</>}
  </div></main>;
}
