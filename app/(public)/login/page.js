"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  LoaderCircle,
  CheckCircle2,
  AlertCircle,
  Compass,
} from "lucide-react";

export default function LoginPage() {
  const router = useRouter();

  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();

    setError("");
    setSuccess("");

    setLoading(true);
    try {
      const response = await fetch("/api/auth/demo-login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "same-origin",
        body: JSON.stringify({ email, password }),
      });
      const payload = await response.json();
      if (!response.ok || !payload.success) {
        throw new Error(payload.message || "Login demo gagal.");
      }
      setSuccess("Login berhasil. Mengalihkan halaman...");
      router.push("/career-discovery");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login demo gagal.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="bk-page grid min-h-screen lg:grid-cols-[1fr_0.9fr]">
      <section className="flex flex-col px-5 py-6 sm:px-10 lg:px-14 xl:px-20">
        <Link href="/" aria-label="BakatKita, halaman utama" className="inline-flex w-fit items-center gap-3 text-ink"><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand text-lg font-bold text-white">B</span><span className="text-lg font-bold tracking-tight">BakatKita</span></Link>
        <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center py-10">
          <p className="bk-eyebrow">Ruang peserta</p><h1 className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-4xl">Selamat datang!</h1><p className="mt-3 leading-7 text-body">Masuk dan lanjutkan perjalanan menemukan potensi kariermu.</p>
          {process.env.NODE_ENV === "development" && <div className="bk-alert-info mt-6 p-4"><p className="text-xs font-bold uppercase tracking-wide text-brand">Development Demo</p><p className="mt-2 text-sm leading-6">Masukkan email dan password akun demo yang dikonfigurasi di server development. Kredensial tidak ditanam di halaman ini.</p></div>}
          {error && <div role="alert" className="bk-alert-error mt-5 flex items-start gap-3 p-3 text-sm"><AlertCircle className="mt-0.5 h-5 w-5 shrink-0" /><p>{error}</p></div>}
          {success && <div role="status" className="bk-alert-success mt-5 flex items-start gap-3 p-3 text-sm"><CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" /><p>{success}</p></div>}
          <form onSubmit={handleSubmit} className="mt-7 space-y-5">
            <div><label htmlFor="email" className="mb-2 block text-sm font-semibold text-ink">Email</label><div className="flex items-center gap-3 rounded-xl border border-[var(--bk-border)] bg-white px-4 transition focus-within:border-brand focus-within:ring-4 focus-within:ring-cyan-700/10"><Mail size={18} aria-hidden="true" className="shrink-0 text-muted" /><input id="email" name="email" type="email" autoComplete="email" placeholder="nama@email.com" required disabled={loading} value={email} onChange={(event) => { setEmail(event.target.value); setError(""); setSuccess(""); }} className="min-w-0 flex-1 bg-transparent py-3.5 text-sm text-ink outline-none placeholder:text-muted disabled:opacity-60" /></div></div>
            <div><label htmlFor="password" className="mb-2 block text-sm font-semibold text-ink">Password</label><div className="flex items-center gap-3 rounded-xl border border-[var(--bk-border)] bg-white px-4 transition focus-within:border-brand focus-within:ring-4 focus-within:ring-cyan-700/10"><LockKeyhole size={18} aria-hidden="true" className="shrink-0 text-muted" /><input id="password" name="password" type={showPassword ? "text" : "password"} autoComplete="current-password" placeholder="Masukkan password" required disabled={loading} value={password} onChange={(event) => { setPassword(event.target.value); setError(""); setSuccess(""); }} className="min-w-0 flex-1 bg-transparent py-3.5 text-sm text-ink outline-none placeholder:text-muted disabled:opacity-60" /><button type="button" onClick={() => setShowPassword((current) => !current)} aria-label={showPassword ? "Sembunyikan password" : "Tampilkan password"} disabled={loading} className="rounded-md p-1 text-muted hover:text-ink disabled:opacity-50">{showPassword ? <EyeOff size={18} /> : <Eye size={18} />}</button></div></div>
            <button type="submit" disabled={loading} className="bk-button-primary w-full focus-visible:outline-2 focus-visible:outline-offset-2">{loading ? <><LoaderCircle size={18} className="animate-spin" /> Memproses...</> : "Masuk BakatKita"}</button>
          </form>
          <p className="mt-7 text-center text-sm text-body">Belum punya akun? <Link href="/register" className="font-semibold text-brand hover:underline">Daftar sekarang</Link></p><Link href="/" className="mt-6 inline-flex items-center justify-center gap-2 text-sm font-semibold text-muted hover:text-brand">Kembali ke beranda</Link>
        </div>
      </section>
      <aside className="relative hidden overflow-hidden border-l border-[var(--bk-border)] bg-[var(--bk-primary-light)] p-10 lg:flex lg:items-center lg:justify-center xl:p-16"><div className="w-full max-w-lg"><span className="bk-eyebrow">Temukan arah. Bangun kemampuan.</span><h2 className="mt-5 text-4xl font-bold leading-tight tracking-tight text-ink">Mulai dari mengenali minatmu.</h2><p className="mt-5 max-w-md text-lg leading-8 text-body">Career Discovery membantumu melihat profil minat dan mengeksplorasi rekomendasi jalur karier.</p><div className="mt-10 rounded-3xl border border-white bg-white p-6 shadow-[0_18px_55px_rgba(15,23,42,0.08)]"><span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--bk-primary-light)] text-brand"><Compass className="h-6 w-6" aria-hidden="true" /></span><p className="mt-5 text-sm font-bold text-ink">Career Discovery</p><p className="mt-2 text-sm leading-6 text-body">Kenali minat karier, lalu tinjau path yang relevan berdasarkan hasil assessment.</p></div></div></aside>
    </main>
  );
}



