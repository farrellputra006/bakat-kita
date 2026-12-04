"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useState, useSyncExternalStore } from "react";
import {
  Award,
  BookOpen,
  CalendarCheck2,
  ChartNoAxesColumnIncreasing,
  Check,
  CircleCheck,
  CircleHelp,
  CircleDot,
  CloudUpload,
  Compass,
  Database,
  Flag,
  FolderOpen,
  Layers,
  LayoutDashboard,
  LoaderCircle,
  Lock,
  LogOut,
  Map,
  Menu,
  MonitorPlay,
  RefreshCw,
  Search,
  Settings,
  Table,
  Target,
  TrendingUp,
  X,
} from "lucide-react";

const primaryNavigation = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/career-discovery", label: "Career Discovery", icon: Compass },
  { href: "/skill-assessment", label: "Skill Assessment", icon: Target },
  { href: "/roadmap", label: "Learning Roadmap", icon: Map },
  { href: "/learning", label: "Learning", icon: BookOpen },
  { href: "/submissions", label: "Project & Submissions", icon: FolderOpen },
  { href: "/achievements", label: "Achievements", icon: Award },
];

async function readJson(response) {
  const payload = await response.json().catch(() => null);
  if (!response.ok || !payload?.success) {
    const error = new Error(payload?.message || "Data belum dapat dimuat.");
    error.status = response.status;
    throw error;
  }
  return payload.data;
}

function getGreeting(hour) {
  if (hour < 11) return "Selamat pagi";
  if (hour < 15) return "Selamat siang";
  if (hour < 18) return "Selamat sore";
  return "Selamat malam";
}

function subscribeToClock() {
  return () => {};
}

function getCurrentGreeting() {
  return getGreeting(new Date().getHours());
}

function getInitials(name) {
  return name.trim().split(/\s+/).slice(0, 2).map((part) => part[0]?.toUpperCase() || "").join("") || "P";
}

function formatDate(value) {
  if (!value) return "";
  const dateValue = typeof value === "string" && /^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/.test(value)
    ? `${value.replace(" ", "T")}Z`
    : value;
  const date = new Date(dateValue);
  if (Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat("id-ID", { dateStyle: "medium" }).format(date);
}

function Avatar({ name }) {
  return <span aria-label={`Avatar ${name}`} className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-cyan-100 bg-cyan-50 text-sm font-bold text-cyan-800">{getInitials(name)}</span>;
}

function NavLinks({ onNavigate, currentPath }) {
  const pathname = usePathname();
  const navigation = [...primaryNavigation.slice(0, 2), {
    href: currentPath?.slug ? `/career-paths/${encodeURIComponent(currentPath.slug)}` : null,
    label: "Career Path",
    icon: Compass,
  }, ...primaryNavigation.slice(2)];

  return <nav aria-label="Navigasi peserta" className="space-y-1">
    {navigation.map(({ href, label, icon: Icon }) => {
      if (!href) return <span key={label} aria-disabled="true" title="Pilih Career Path terlebih dahulu" className="flex min-h-11 w-full cursor-not-allowed items-center gap-3 rounded-xl px-3 text-sm font-semibold text-muted/70"><Icon className="h-[18px] w-[18px] shrink-0" aria-hidden="true" />{label}<span className="sr-only">, belum tersedia</span></span>;
      const isActive = pathname === href || (href !== "/dashboard" && pathname.startsWith(`${href}/`));
      return <Link key={href} href={href} onClick={onNavigate} aria-current={isActive ? "page" : undefined} className={`flex min-h-11 w-full items-center gap-3 rounded-xl px-3 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${isActive ? "bg-[var(--bk-primary-light)] text-brand" : "text-body hover:bg-[var(--bk-primary-light)] hover:text-brand"}`}>
        <Icon className="h-[18px] w-[18px] shrink-0" aria-hidden="true" />{label}{isActive && <span className="ml-auto h-1.5 w-1.5 rounded-full bg-brand" aria-hidden="true" />}
      </Link>;
    })}
  </nav>;
}

function getSkillIcon(skillName = "") {
  const normalized = skillName.toLowerCase();
  if (normalized.includes("sql") || normalized.includes("database") || normalized.includes("basis data")) return Database;
  if (normalized.includes("tabel") || normalized.includes("spreadsheet") || normalized.includes("excel")) return Table;
  if (normalized.includes("visualisasi") || normalized.includes("visualization")) return TrendingUp;
  if (normalized.includes("statistik") || normalized.includes("statistic")) return ChartNoAxesColumnIncreasing;
  if (normalized.includes("data cleaning") || normalized.includes("pembersihan data") || normalized.includes("storytelling")) return Layers;
  if (normalized.includes("data") || normalized.includes("analisis")) return ChartNoAxesColumnIncreasing;
  return Layers;
}

function getCareerImage(item) {
  const identity = `${item.slug || ""} ${item.careerPathName || ""}`.toLowerCase();
  if (identity.includes("data") || identity.includes("analyst")) return "/images/dashboard/career_data_analyst.jpg";
  if (identity.includes("ui") || identity.includes("ux") || identity.includes("design")) return "/images/dashboard/career_uiux_designer.jpg";
  return "/images/dashboard/career_web_developer.jpg";
}

function StatCard({ icon: Icon, label, value, detail, children }) {
  return <article className="bk-surface flex min-h-[132px] min-w-0 items-start justify-between gap-4 p-4 sm:min-h-[146px] sm:p-5">
    <div className="min-w-0"><p className="text-sm font-medium text-muted">{label}</p><p className="mt-2 break-words text-xl font-bold tracking-tight text-ink sm:text-2xl">{value}</p><p className="mt-1 text-xs leading-5 text-muted">{detail}</p>{children}</div>
    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--bk-primary-light)] text-brand"><Icon className="h-5 w-5" aria-hidden="true" /></span>
  </article>;
}

function ModuleStatus({ status }) {
  const labels = { LOCKED: "Terkunci", AVAILABLE: "Berikutnya", IN_PROGRESS: "Sedang berjalan", COMPLETED: "Selesai" };
  const color = status === "COMPLETED" ? "bg-emerald-50 text-emerald-700" : status === "IN_PROGRESS" ? "bg-cyan-50 text-cyan-800" : "bg-slate-100 text-slate-600";
  return <span className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-semibold ${color}`}>{status === "COMPLETED" && <Check className="h-3.5 w-3.5" aria-hidden="true" />}{labels[status] || "Belum tersedia"}</span>;
}

function QuickAction({ href, label, icon: Icon }) {
  return <Link href={href} className="group flex min-h-24 flex-col items-center justify-center gap-2 rounded-2xl border border-[var(--bk-border)] bg-white p-3 text-center transition hover:-translate-y-0.5 hover:border-cyan-300 hover:shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand">
    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--bk-primary-light)] text-brand transition group-hover:bg-brand group-hover:text-white"><Icon className="h-5 w-5" aria-hidden="true" /></span><span className="text-xs font-semibold leading-4 text-ink">{label}</span>
  </Link>;
}

export default function DashboardView({ participantName }) {
  const router = useRouter();
  const [summary, setSummary] = useState(null);
  const [roadmap, setRoadmap] = useState(null);
  const [skillGap, setSkillGap] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");
  const [roadmapError, setRoadmapError] = useState("");
  const [signedOut, setSignedOut] = useState(false);
  const [logoutError, setLogoutError] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const greeting = useSyncExternalStore(subscribeToClock, getCurrentGreeting, () => "Selamat datang");

  const loadDashboard = useCallback(async (refresh = false) => {
    await Promise.resolve();
    if (refresh) setRefreshing(true);
    setError("");
    setRoadmapError("");
    setSignedOut(false);
    try {
      const dashboardResponse = await fetch("/api/dashboard", { credentials: "same-origin", cache: "no-store" });
      const dashboardData = await readJson(dashboardResponse);
      setSummary(dashboardData);

      let roadmapData = null;
      try {
        const roadmapResponse = await fetch("/api/roadmap", { credentials: "same-origin", cache: "no-store" });
        roadmapData = await readJson(roadmapResponse);
        setRoadmap(roadmapData);
      } catch (roadmapLoadError) {
        setRoadmap(null);
        if (roadmapLoadError.status !== 409) setRoadmapError(roadmapLoadError.message);
      }

      const pathId = roadmapData?.careerPath?.id || dashboardData.latestCompleted?.recommendations?.[0]?.careerPathId;
      if (pathId) {
        try {
          const gapResponse = await fetch(`/api/skill-gaps?careerPathId=${encodeURIComponent(pathId)}`, { credentials: "same-origin", cache: "no-store" });
          setSkillGap(await readJson(gapResponse));
        } catch {
          setSkillGap(null);
        }
      } else {
        setSkillGap(null);
      }
    } catch (loadError) {
      setSummary(null);
      setRoadmap(null);
      setSkillGap(null);
      setError(loadError.message);
      setSignedOut(loadError.status === 401);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => { void loadDashboard(); }, 0);
    return () => window.clearTimeout(timeoutId);
  }, [loadDashboard]);

  useEffect(() => {
    if (!mobileMenuOpen) return undefined;
    function handleKeyDown(event) { if (event.key === "Escape") setMobileMenuOpen(false); }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen]);

  async function logout() {
    setLogoutError("");
    try {
      const response = await fetch("/api/auth/demo-logout", { method: "POST", credentials: "same-origin" });
      const payload = await response.json().catch(() => null);
      if (!response.ok || !payload?.success) throw new Error(payload?.message || "Logout gagal. Coba lagi.");
      router.push("/login");
      router.refresh();
    } catch (logoutFailure) {
      setLogoutError(logoutFailure.message);
    }
  }

  const completed = summary?.latestCompleted || null;
  const recommendations = completed?.recommendations || [];
  const currentPath = roadmap?.careerPath || (recommendations[0] ? { id: recommendations[0].careerPathId, slug: recommendations[0].slug, name: recommendations[0].careerPathName } : null);
  const modules = useMemo(() => [...(roadmap?.modules || [])].sort((a, b) => Number(a.modulePosition ?? a.position) - Number(b.modulePosition ?? b.position)), [roadmap]);
  const moduleSummary = useMemo(() => {
    const total = modules.length;
    const completedCount = modules.filter((item) => item.progress?.status === "COMPLETED").length;
    const inProgressCount = modules.filter((item) => item.progress?.status === "IN_PROGRESS").length;
    return { total, completedCount, inProgressCount, percent: total ? Math.round((completedCount / total) * 100) : null };
  }, [modules]);
  const assessedSkills = skillGap?.skills || [];
  const assessedCount = assessedSkills.filter((skill) => skill.assessmentLevel !== null).length;
  const recentActivities = useMemo(() => {
    const events = [];
    if (completed?.completedAt) events.push({ key: `discovery-${completed.id}`, title: "Career Discovery diselesaikan", detail: "Hasil dan rekomendasi tersimpan", date: completed.completedAt });
    for (const learningModule of modules) {
      if (learningModule.progress?.completedAt) events.push({ key: `module-${learningModule.id}`, title: `Modul selesai: ${learningModule.title}`, detail: `${learningModule.skill?.name || "Skill"} · ${currentPath?.name || "Career Path"}`, date: learningModule.progress.completedAt });
    }
    return events.sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 4);
  }, [completed, currentPath?.name, modules]);
  const nextModule = modules.find((module) => module.progress?.status === "IN_PROGRESS") || modules.find((module) => module.progress?.status === "AVAILABLE");
  const nextTarget = nextModule || modules.find((module) => module.progress?.status === "LOCKED");

  return <main className="min-h-screen bg-[var(--bk-secondary)] text-ink">
    <header className="sticky top-0 z-30 border-b border-[var(--bk-border)] bg-white">
      <div className="mx-auto flex min-h-[74px] max-w-[1600px] items-center justify-between px-4 sm:px-7 lg:px-9">
        <div className="flex items-center gap-3">
          <button type="button" onClick={() => setMobileMenuOpen((open) => !open)} aria-expanded={mobileMenuOpen} aria-controls="participant-navigation-drawer" aria-label={mobileMenuOpen ? "Tutup navigasi" : "Buka navigasi"} className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--bk-border)] text-ink transition hover:border-brand hover:text-brand min-[1200px]:hidden">{mobileMenuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}</button>
          <Link href="/" className="flex items-center gap-3 text-ink" aria-label="BakatKita, beranda"><span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand text-lg font-bold text-white">B</span><span><span className="block text-lg font-bold leading-5 tracking-tight">BakatKita</span><span className="hidden text-[10px] font-medium uppercase tracking-wide text-muted sm:block">Belajar terarah, karier lebih jelas</span></span></Link>
        </div>
        <div className="flex items-center gap-3">
          <button type="button" onClick={() => loadDashboard(true)} disabled={refreshing || loading} className="inline-flex h-10 items-center gap-2 rounded-xl border border-[var(--bk-border)] bg-white px-3 text-sm font-semibold text-body transition hover:border-brand hover:text-brand disabled:cursor-not-allowed disabled:opacity-60" aria-label="Muat ulang data dashboard"><RefreshCw className={`h-4 w-4 ${refreshing ? "animate-spin" : ""}`} aria-hidden="true" /><span className="hidden sm:inline">Muat ulang</span></button>
          <div className="flex items-center gap-2 rounded-full bg-[var(--bk-primary-light)] p-1 pr-3 sm:gap-3 sm:rounded-2xl sm:border sm:border-[var(--bk-border)] sm:bg-white sm:px-2.5 sm:py-2"><Avatar name={participantName} /><div className="hidden sm:block"><p className="max-w-36 truncate text-sm font-semibold text-ink">{participantName}</p><p className="text-xs text-muted">Peserta</p></div></div>
        </div>
      </div>
    </header>

    <div className="mx-auto flex min-h-[calc(100vh-74px)] max-w-[1600px]">
      <aside className="sticky top-[74px] hidden h-[calc(100vh-74px)] w-[220px] shrink-0 self-start flex-col overflow-y-auto border-r border-[var(--bk-border)] bg-white px-4 py-6 min-[1200px]:flex"><p className="mb-3 px-3 text-[11px] font-bold uppercase tracking-[0.14em] text-muted">Menu peserta</p><NavLinks currentPath={currentPath} /><div className="mt-auto border-t border-[var(--bk-border)] pt-4"><span aria-disabled="true" title="Belum tersedia" className="flex min-h-11 w-full items-center gap-3 rounded-xl px-3 text-sm font-semibold text-muted/75"><Settings className="h-[18px] w-[18px] shrink-0" aria-hidden="true" />Pengaturan<span className="sr-only">, belum tersedia</span></span><div className="mt-4 flex items-center gap-3 px-2"><Avatar name={participantName} /><div className="min-w-0"><p className="truncate text-sm font-semibold text-ink">{participantName}</p><p className="text-xs text-muted">Peserta</p></div></div><button type="button" onClick={logout} className="mt-3 flex min-h-10 w-full items-center gap-3 rounded-xl px-3 text-sm font-semibold text-body transition hover:bg-rose-50 hover:text-rose-700 focus-visible:outline-2 focus-visible:outline-brand"><LogOut className="h-[18px] w-[18px]" aria-hidden="true" />Keluar</button></div></aside>

      {mobileMenuOpen && <><button type="button" aria-label="Tutup navigasi" onClick={() => setMobileMenuOpen(false)} className="fixed inset-0 z-40 cursor-default bg-slate-950/35 min-[1200px]:hidden" /><aside id="participant-navigation-drawer" role="dialog" aria-modal="true" aria-label="Menu peserta" className="fixed inset-y-0 left-0 z-50 flex w-[min(20rem,calc(100vw-2rem))] flex-col overflow-y-auto border-r border-[var(--bk-border)] bg-white p-5 shadow-2xl min-[1200px]:hidden"><div className="mb-5 flex items-center justify-between border-b border-[var(--bk-border)] pb-4"><Link href="/" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-2 font-bold text-ink" aria-label="BakatKita, beranda"><span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand text-white">B</span>BakatKita</Link><button type="button" onClick={() => setMobileMenuOpen(false)} aria-label="Tutup navigasi" className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--bk-border)] text-ink hover:bg-slate-50"><X className="h-5 w-5" aria-hidden="true" /></button></div><p className="mb-3 px-3 text-[11px] font-bold uppercase tracking-[0.14em] text-muted">Menu peserta</p><NavLinks currentPath={currentPath} onNavigate={() => setMobileMenuOpen(false)} /><div className="mt-auto border-t border-[var(--bk-border)] pt-4"><div className="mb-3 flex items-center gap-3 px-2"><Avatar name={participantName} /><div><p className="text-sm font-semibold text-ink">{participantName}</p><p className="text-xs text-muted">Peserta</p></div></div><button type="button" onClick={logout} className="flex min-h-11 w-full items-center gap-3 rounded-xl px-3 text-sm font-semibold text-body transition hover:bg-rose-50 hover:text-rose-700"><LogOut className="h-[18px] w-[18px]" aria-hidden="true" />Keluar</button></div></aside></>}

      <section className="min-w-0 flex-1">
        {logoutError && <p role="alert" className="mx-4 mt-4 rounded-xl border border-rose-200 bg-rose-50 p-3 text-sm text-rose-800 sm:mx-7 lg:mx-9">{logoutError}</p>}
        <div className="px-4 py-6 sm:px-7 sm:py-8 lg:px-9 lg:py-9"><div className="mx-auto max-w-6xl">
          <header className="mb-6 flex flex-wrap items-end justify-between gap-4"><div><p className="bk-eyebrow">Dashboard peserta</p><h1 className="mt-2 text-2xl font-bold tracking-tight text-ink sm:text-3xl">{greeting}, {participantName}!</h1><p className="mt-2 text-sm leading-6 text-body">Lihat perjalanan belajarmu dan lanjutkan langkah berikutnya.</p></div>{summary && (summary.activeAttempt || !completed) && <Link href="/career-discovery" className="bk-button-primary shrink-0">{summary.activeAttempt ? "Lanjutkan Career Discovery" : "Mulai Career Discovery"}</Link>}</header>

          {loading && <section className="bk-surface flex min-h-28 items-center gap-3 p-6" role="status"><LoaderCircle className="h-5 w-5 animate-spin text-brand" aria-hidden="true" />Memuat ringkasan belajar…</section>}
          {!loading && error && <section className="bk-surface flex flex-col items-center gap-5 p-6 text-center sm:flex-row sm:text-left sm:p-8" role="alert"><Image src="/images/dashboard/illustration_empty.jpg" alt="" width={112} height={112} className="h-28 w-36 shrink-0 object-contain" /><div><span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-rose-50 text-rose-700"><CircleHelp className="h-5 w-5" aria-hidden="true" /></span><h2 className="mt-3 text-xl font-bold text-ink">Dashboard belum dapat dimuat</h2><p className="mt-2 text-sm leading-6 text-body">{error}</p><div className="mt-4">{signedOut ? <Link href="/login" className="bk-button-primary">Masuk</Link> : <button type="button" onClick={() => loadDashboard(true)} className="bk-button-primary">Coba lagi</button>}</div></div></section>}

          {!loading && !error && summary && <>
            <div className="grid gap-4 min-[600px]:grid-cols-2 min-[1200px]:grid-cols-3">
              <StatCard icon={ChartNoAxesColumnIncreasing} label="Career Path aktif" value={currentPath?.name || "Belum dipilih"} detail={roadmap ? "Enrollment aktif" : recommendations.length ? "Rekomendasi tersimpan" : "Belum ada path aktif"} />
              <StatCard icon={Layers} label="Progres belajar" value={roadmap && moduleSummary.total ? `${moduleSummary.completedCount} / ${moduleSummary.total}` : "—"} detail={roadmap && moduleSummary.total ? `${moduleSummary.percent}% modul selesai` : "Belum ada roadmap aktif"}>{roadmap && moduleSummary.total && <div className="bk-progress-track mt-3 h-2"><div className="bk-progress-fill" style={{ width: `${moduleSummary.percent}%` }} /></div>}</StatCard>
              <StatCard icon={Award} label="Skill Assessment" value={skillGap ? `${assessedCount} / ${assessedSkills.length}` : "—"} detail={skillGap ? "Skill yang sudah dinilai" : "Belum ada hasil untuk path"} />
            </div>

            <div className="mt-5 grid items-stretch gap-5 min-[1100px]:grid-cols-[minmax(0,1.45fr)_minmax(280px,0.85fr)]">
              <section className="bk-surface min-h-[250px] p-5 sm:p-7" aria-labelledby="continue-title"><p className="bk-eyebrow">Lanjutkan pembelajaran</p><h2 id="continue-title" className="mt-2 text-xl font-bold text-ink">{nextModule ? nextModule.title : "Belum ada modul untuk dilanjutkan"}</h2>{nextModule ? <><p className="mt-2 text-sm text-body">{nextModule.skill?.name || currentPath?.name || "Modul roadmap"} · Modul {nextModule.modulePosition ?? nextModule.position}</p><div className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-[var(--bk-primary-light)] p-4"><div><p className="text-xs font-semibold uppercase tracking-wide text-brand">Status modul</p><div className="mt-2"><ModuleStatus status={nextModule.progress?.status} /></div></div><Link href="/learning" className="bk-button-primary">Lanjut belajar</Link></div></> : <div className="mt-4 flex flex-col items-start gap-4 rounded-2xl border border-dashed border-[var(--bk-border)] bg-slate-50 p-4 sm:flex-row sm:items-center"><Image src="/images/dashboard/illustration_learning.jpg" alt="Ilustrasi buku belajar" width={120} height={120} className="h-24 w-24 shrink-0 object-contain" /><div><p className="text-sm leading-6 text-body">Modul berikutnya akan muncul setelah assessment dan enrollment tersedia untuk akunmu.</p><Link href={currentPath ? `/skill-assessment?path=${encodeURIComponent(currentPath.slug || "")}` : "/career-discovery"} className="mt-3 inline-flex min-h-10 items-center font-bold text-brand hover:underline">{currentPath ? "Buka Skill Assessment" : "Mulai Career Discovery"}</Link></div></div>}</section>
              <div className="grid gap-5"><section className="bk-surface min-h-[132px] p-5 sm:p-6" aria-labelledby="recent-title"><p className="bk-eyebrow">Aktivitas terbaru</p><h2 id="recent-title" className="mt-2 text-lg font-bold text-ink">{recentActivities[0]?.title || "Belum ada aktivitas"}</h2><p className="mt-2 text-sm leading-5 text-body">{recentActivities[0] ? `${recentActivities[0].detail}${recentActivities[0].date ? ` · ${formatDate(recentActivities[0].date)}` : ""}` : "Aktivitas yang tersimpan akan muncul di sini."}</p></section><section className="bk-surface min-h-[108px] p-5 sm:p-6" aria-labelledby="target-title"><p className="bk-eyebrow">Target berikutnya</p><h2 id="target-title" className="mt-2 text-lg font-bold text-ink">{nextTarget ? nextTarget.title : currentPath ? "Roadmap belum aktif" : "Tentukan arah karier"}</h2><p className="mt-1 text-sm leading-5 text-body">{nextTarget ? (nextTarget.progress?.status === "LOCKED" ? "Selesaikan modul sebelumnya untuk membuka target ini." : "Modul ini tersedia dalam roadmap belajarmu.") : currentPath ? "Roadmap tampil setelah assessment dan enrollment aktif." : "Mulai Career Discovery untuk melihat rekomendasi jalur karier."}</p></section></div>
            </div>

            <div className="mt-5 grid gap-5 min-[1100px]:grid-cols-2">
              <section className="bk-surface p-5 sm:p-7" aria-labelledby="assessment-title"><p className="bk-eyebrow">Persiapan belajar</p><h2 id="assessment-title" className="mt-2 text-xl font-bold text-ink">Status assessment</h2>{currentPath ? <><p className="mt-2 text-sm leading-6 text-body">{assessedCount} dari {assessedSkills.length} skill pada <strong>{currentPath.name}</strong> sudah memiliki hasil assessment.</p><div className="mt-4 space-y-2">{assessedSkills.map((skill) => { const SkillIcon = getSkillIcon(skill.skillName); return <div key={skill.skillId} className="flex min-h-11 items-center gap-3 rounded-xl border border-[var(--bk-border)] px-3 py-2"><span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[var(--bk-primary-light)] text-brand"><SkillIcon className="h-4 w-4" aria-hidden="true" /></span><span className="min-w-0 flex-1 text-sm font-medium text-ink">{skill.skillName}</span><span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${skill.assessmentLevel !== null ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-muted"}`}>{skill.assessmentLevel !== null ? `Level ${skill.assessmentLevel}` : "Belum dinilai"}</span></div>; })}</div><Link href={`/skill-assessment?path=${encodeURIComponent(currentPath.slug || "")}`} className="bk-button-secondary mt-4 w-full">{assessedCount === assessedSkills.length && assessedSkills.length ? "Lihat Skill Assessment" : "Lanjutkan assessment"}</Link></> : <div className="mt-4 rounded-xl bg-slate-50 p-4"><p className="text-sm leading-6 text-body">Pilih Career Path atau selesaikan Career Discovery untuk melihat status assessment per skill.</p><Link href="/career-discovery" className="mt-3 inline-flex min-h-10 items-center font-bold text-brand hover:underline">Mulai Career Discovery</Link></div>}</section>

              <section className="bk-surface min-w-0 p-5 sm:p-7" aria-labelledby="roadmap-title"><p className="bk-eyebrow">Progres roadmap</p><h2 id="roadmap-title" className="mt-2 text-xl font-bold text-ink">Learning roadmap</h2><p className="mt-2 text-sm leading-5 text-body">{roadmap ? `Urutan belajar untuk ${roadmap.careerPath.name}.` : "Roadmap tampil setelah assessment dan enrollment tersedia."}</p>{roadmap && modules.length ? <ol className="mt-4 space-y-2">{modules.slice(0, 5).map((module, index) => { const status = module.progress?.status; const Icon = status === "COMPLETED" ? CircleCheck : status === "IN_PROGRESS" ? CircleDot : status === "LOCKED" ? Lock : ChartNoAxesColumnIncreasing; return <li key={module.id} className="flex items-center gap-3 rounded-xl border border-[var(--bk-border)] p-3"><span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${status === "COMPLETED" ? "bg-emerald-50 text-emerald-700" : "bg-[var(--bk-primary-light)] text-brand"}`}><Icon className="h-4 w-4" aria-hidden="true" /></span><div className="min-w-0 flex-1"><p className="truncate text-sm font-semibold text-ink">{module.title}</p><p className="mt-0.5 truncate text-xs text-muted">{module.skill?.name || `Modul ${module.modulePosition ?? module.position ?? index + 1}`}</p></div><ModuleStatus status={status} /></li>; })}</ol> : <div className="mt-4 flex min-h-36 flex-col items-center justify-center rounded-2xl border border-dashed border-[var(--bk-border)] bg-slate-50 p-5 text-center"><Map className="h-9 w-9 text-muted" aria-hidden="true" /><p className="mt-3 font-semibold text-ink">Belum ada roadmap aktif</p><p className="mt-1 max-w-sm text-sm leading-5 text-body">Selesaikan assessment dan enrollment untuk melihat urutan belajar.</p></div>}{roadmap?.modules?.length > 5 && <Link href="/roadmap" className="mt-4 inline-flex min-h-10 items-center text-sm font-bold text-brand hover:underline">Lihat semua modul</Link>}{roadmapError && <p role="status" className="mt-3 text-xs text-muted">Roadmap belum dapat dimuat: {roadmapError}</p>}</section>
            </div>

            <div className="mt-5 grid items-stretch gap-5 min-[1100px]:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
              <section className="bk-surface p-5 sm:p-7" aria-labelledby="activity-title"><p className="bk-eyebrow">Riwayat</p><h2 id="activity-title" className="mt-2 text-xl font-bold text-ink">Aktivitas terbaru</h2>{recentActivities.length ? <ol className="mt-5 space-y-4">{recentActivities.map(({ key, title, detail, date }) => <li key={key} className="flex gap-3"><span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-700"><CircleCheck className="h-4 w-4" aria-hidden="true" /></span><div className="min-w-0"><p className="text-sm font-semibold text-ink">{title}</p><p className="mt-1 text-xs leading-5 text-body">{detail}</p><p className="mt-1 text-xs text-muted">{formatDate(date)}</p></div></li>)}</ol> : <div className="mt-5 rounded-xl bg-slate-50 p-4"><CalendarCheck2 className="h-6 w-6 text-brand" aria-hidden="true" /><h3 className="mt-3 text-sm font-bold text-ink">Belum ada aktivitas tersimpan</h3><p className="mt-1 text-sm leading-5 text-body">Aktivitas assessment dan modul akan muncul di sini.</p></div>}</section>
              <section className="bk-surface p-5 sm:p-7" aria-labelledby="quick-actions-title"><p className="bk-eyebrow">Akses cepat</p><h2 id="quick-actions-title" className="mt-2 text-xl font-bold text-ink">Lanjutkan perjalananmu</h2><div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">{[{ href: "/career-discovery", label: "Career Discovery", icon: Search }, { href: "/skill-assessment", label: "Skill Assessment", icon: Target }, { href: "/roadmap", label: "Learning Roadmap", icon: Map }, { href: "/learning", label: "Learning", icon: MonitorPlay }, { href: "/submissions", label: "Project & Submissions", icon: CloudUpload }, { href: "/achievements", label: "Achievements", icon: Award }].map((action) => <QuickAction key={action.label} {...action} />)}</div></section>
            </div>

            {completed && recommendations.length > 0 && <section className="mt-5 bk-surface p-5 sm:p-7" aria-labelledby="recommendations-title"><div className="flex flex-wrap items-end justify-between gap-3"><div><p className="bk-eyebrow">Career Discovery</p><h2 id="recommendations-title" className="mt-2 text-xl font-bold text-ink">Rekomendasi terbaru</h2></div><p className="text-xs text-muted">Hasil tersimpan · {formatDate(completed.completedAt)}</p></div><div className="mt-5 grid gap-4 min-[900px]:grid-cols-2 min-[1200px]:grid-cols-3">{recommendations.slice(0, 3).map((item) => <article key={`${completed.id}-${item.careerPathId}`} className="overflow-hidden rounded-2xl border border-[var(--bk-border)] bg-white transition hover:border-cyan-200 hover:shadow-sm"><div className="flex h-[100px] items-center justify-center bg-[var(--bk-primary-light)] p-3"><Image src={getCareerImage(item)} alt={`Ilustrasi ${item.careerPathName}`} width={160} height={110} className="h-full w-full max-w-[160px] object-contain" /></div><div className="flex min-h-[140px] flex-col p-4"><p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-brand"><Flag className="h-3.5 w-3.5" aria-hidden="true" />Rekomendasi #{item.recommendationRank}</p><h3 className="mt-2 text-base font-bold text-ink">{item.careerPathName}</h3><p className="mt-1 text-sm text-body">Kecocokan {Number(item.matchPercent).toFixed(2)}%</p>{item.careerPathActive ? <Link href={`/career-paths/${encodeURIComponent(item.slug)}`} className="mt-auto inline-flex min-h-9 items-center pt-3 text-sm font-bold text-brand hover:underline">Lihat Career Path</Link> : <span className="mt-auto block pt-3 text-xs text-muted">Path tidak aktif saat ini</span>}</div></article>)}</div></section>}
            <footer className="mt-8 border-t border-[var(--bk-border)] pt-5 text-xs text-muted">BakatKita · Progres ditampilkan berdasarkan data yang tersedia pada akun ini.</footer>
          </>}
        </div></div>
      </section>
    </div>
  </main>;
}
