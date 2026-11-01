import Link from "next/link";
import Image from "next/image";
import { connection } from "next/server";
import {
  ArrowDownRight,
  ArrowRight,
  ChartNoAxesCombined,
  Check,
  Clock3,
  Code2,
  Compass,
  GraduationCap,
  LockKeyhole,
  Minus,
  PenTool,
  Plus,
  Quote,
  Route,
  Target,
} from "lucide-react";
import { query } from "@/lib/db/query";
import LandingHeader from "@/components/landing-page/landing-header";

const features = [
  {
    title: "Kenali Potensi Dirimu",
    description: "Eksplorasi minat melalui Career Discovery. RIASEC bersifat opsional.",
    href: "/career-discovery",
    action: "Mulai eksplorasi",
    icon: Compass,
    iconClass: "bg-cyan-50 text-cyan-700",
    image: "/images/section-02-features/section2_feature_01_potential.png",
  },
  {
    title: "Ketahui Kemampuanmu",
    description: "Tinjau kemampuan pada skill yang terkait dengan Career Path pilihanmu.",
    href: "/skill-assessment",
    action: "Lihat Skill Assessment",
    icon: Target,
    iconClass: "bg-sky-50 text-sky-700",
    image: "/images/section-02-features/section2_feature_02_assessment.png",
  },
  {
    title: "Rencanakan Perjalanan Belajarmu",
    description: "Skill gap membantu memetakan jarak ke target skill path yang dipilih.",
    href: "/roadmap",
    action: "Lihat Roadmap",
    icon: Route,
    iconClass: "bg-teal-50 text-teal-700",
    image: "/images/section-02-features/section2_feature_03_roadmap.png",
  },
  {
    title: "Kembangkan Skill Secara Terarah",
    description: "Materi Learning dapat dibuka saat kelas dan modul tersedia.",
    href: "/learning",
    action: "Buka Learning",
    icon: GraduationCap,
    iconClass: "bg-blue-50 text-blue-700",
    image: "/images/section-02-features/section2_feature_04_elearning.png",
  },
];

const coursePlans = [
  { title: "HTML & CSS Fundamentals", path: "Web Developer", icon: "code", image: "/images/section-04-elearning/section4_course_html_css.png" },
  { title: "JavaScript Programming", path: "Web Developer", icon: "code", image: "/images/section-04-elearning/section4_course_javascript.png" },
  { title: "React.js Development", path: "Web Developer", icon: "code", image: "/images/section-04-elearning/section4_course_react.png" },
  { title: "Backend & Web Deployment", path: "Web Developer", icon: "code", image: "/images/section-04-elearning/section4_course_backend.png" },
  { title: "UI/UX Design Fundamentals", path: "UI/UX Designer", icon: "design", image: "/images/section-04-elearning/section4_course_uiux_fundamentals.png" },
  { title: "Figma & Prototyping", path: "UI/UX Designer", icon: "design", image: "/images/section-04-elearning/section4_course_figma_prototyping.jpg" },
  { title: "Design System & Usability Testing", path: "UI/UX Designer", icon: "design", image: "/images/section-04-elearning/section4_course_design_system.png" },
  { title: "Excel & Spreadsheet for Data Analysis", path: "Data Analyst", icon: "data", image: "/images/section-04-elearning/section4_course_excel.png" },
  { title: "SQL for Data Analytics", path: "Data Analyst", icon: "data", image: "/images/section-04-elearning/section4_course_sql.png" },
  { title: "Data Visualization with Power BI", path: "Data Analyst", icon: "data", image: "/images/section-04-elearning/section4_course_powerbi.png" },
];

const journeySteps = [
  {
    title: "Discover Your Potential",
    description: "Kenali minat lewat Career Discovery jika itu membantu menentukan arah.",
    note: "Opsional",
    href: "/career-discovery",
    image: "/images/how-it-works/how-it-works-01-discover-potential.png",
    imageAlt: "Pelajar mengeksplorasi minat dan potensi diri",
  },
  {
    title: "Choose Your Career Path",
    description: "Bandingkan deskripsi dan skill dari path yang tersedia.",
    note: "Pilih langsung juga bisa",
    href: "#career-paths",
    image: "/images/how-it-works/how-it-works-02-choose-career-path.png",
    imageAlt: "Pelajar memilih arah Career Path",
  },
  {
    title: "Assess Your Skills",
    description: "Selesaikan assessment untuk setiap skill pada path yang dipilih.",
    note: "Wajib sebelum enrollment",
    href: "/skill-assessment",
    image: "/images/how-it-works/how-it-works-03-assess-skills.png",
    imageAlt: "Pelajar mengerjakan Skill Assessment",
  },
  {
    title: "Build Your Learning Roadmap",
    description: "Roadmap menunggu assessment lengkap dan kelas yang dipublikasikan.",
    note: "Ketersediaan kelas diperlukan",
    href: "/roadmap",
    image: "/images/how-it-works/how-it-works-04-build-roadmap-cutout.png",
    imageAlt: "Pelajar menyusun learning roadmap",
  },
  {
    title: "Learn & Grow",
    description: "Buka materi dan pantau modul sesuai enrollment aktif.",
    note: "Materi aktif diperlukan",
    href: "/learning",
    image: "/images/how-it-works/how-it-works-05-learn-grow-cutout.png",
    imageAlt: "Pelajar belajar melalui materi dan proyek",
  },
];

// Konten demonstrasi frontend; tidak dimuat dari API atau disimpan di database.
const demoTestimonials = [
  {
    name: "Alya Putri",
    path: "UI/UX Designer",
    quote: "Melalui BakatKita, saya bisa memahami tahapan belajar UI/UX dan mengetahui skill yang perlu saya kembangkan.",
    initials: "AP",
    avatarClass: "bg-cyan-100 text-cyan-800",
  },
  {
    name: "Rizky Pratama",
    path: "Web Developer",
    quote: "Roadmap belajar membantu saya memahami urutan materi yang perlu dipelajari untuk mengembangkan kemampuan web development.",
    initials: "RP",
    avatarClass: "bg-sky-100 text-sky-800",
  },
  {
    name: "Nabila Rahma",
    path: "Data Analyst",
    quote: "Saya jadi lebih memahami kemampuan yang perlu ditingkatkan sebelum mendalami bidang data analytics.",
    initials: "NR",
    avatarClass: "bg-teal-100 text-teal-800",
  },
];

const portfolioCategories = [
  {
    title: "Web Development Projects",
    kind: "web",
    image: "/images/section-06-portfolio/section6_project_web_development.png",
    examples: ["Personal Portfolio Website", "To-Do List Application", "CRUD Management System"],
  },
  {
    title: "UI/UX Design Projects",
    kind: "design",
    image: "/images/section-06-portfolio/section6_project_uiux_design.png",
    examples: ["Mobile Application Design", "Dashboard Interface", "Interactive Figma Prototype"],
  },
  {
    title: "Data Analytics Projects",
    kind: "data",
    image: "/images/section-06-portfolio/section6_project_data_analytics.png",
    examples: ["Sales Performance Dashboard", "Customer Data Analysis", "Business Intelligence Report"],
  },
];

const faqGroups = [
  {
    category: "Umum & Akun",
    questions: [
      {
        question: "Apa itu BakatKita dan siapa yang dapat menggunakannya?",
        answer: "BakatKita adalah platform demo untuk mengeksplorasi Career Path dan mencoba alur pengembangan skill. Fitur yang dapat digunakan bergantung pada data dan modul yang sudah tersedia.",
      },
      {
        question: "Bagaimana cara membuat akun di BakatKita?",
        answer: "Registrasi melalui halaman web belum tersedia. Untuk demo development, gunakan akun peserta yang telah disiapkan dan masuk melalui halaman Login.",
      },
    ],
  },
  {
    category: "Career Discovery & Learning Path",
    questions: [
      {
        question: "Apakah Career Discovery wajib dilakukan?",
        answer: "Tidak. Career Discovery berbasis RIASEC bersifat opsional. Kamu dapat membuka dan memilih Career Path secara langsung.",
      },
      {
        question: "Bagaimana cara memilih Career Path yang sesuai dengan minat dan kemampuan?",
        answer: "Baca deskripsi dan daftar skill pada detail Web Developer (Frontend), UI/UX Designer, atau Data Analyst. Career Discovery dapat menjadi referensi minat tambahan.",
      },
      {
        question: "Apakah saya dapat mengganti Career Path setelah memilihnya?",
        answer: "Kamu dapat menjelajahi path lain sebelum enrollment. Saat enrollment aktif, sistem membatasi peserta pada satu enrollment aktif; penggantian path setelahnya belum tersedia sebagai alur mandiri.",
      },
    ],
  },
  {
    category: "Assessment & Personalized Roadmap",
    questions: [
      {
        question: "Apa itu Skill Assessment dan bagaimana cara kerjanya?",
        answer: "Alur demo menyediakan endpoint untuk membuat attempt, menyimpan jawaban, dan menyimpan hasil. Assessment memerlukan bank soal aktif di database; semua skill pada Career Path harus selesai sebelum enrollment dapat dibuat.",
      },
      {
        question: "Bagaimana BakatKita menentukan Skill Gap pengguna?",
        answer: "Sistem membandingkan target level path dengan effective level peserta. Gap adalah selisih positifnya; prioritas dihitung dari gap dikalikan bobot skill.",
      },
      {
        question: "Apakah hasil Skill Assessment dapat diperbarui jika kemampuan saya bertambah?",
        answer: "Retake tersedia mengikuti cooldown yang diterapkan pada demo. Kebijakan jeda retake masih perlu pengesahan produk, sehingga perlakukan hasil sebagai data demo.",
      },
      {
        question: "Bagaimana Personalized Learning Roadmap dibuat?",
        answer: "Roadmap disusun dari skill gap, prioritas, dan urutan modul. Saat ini roadmap membutuhkan assessment seluruh skill, enrollment aktif, serta kelas dan modul yang dipublikasikan.",
      },
    ],
  },
  {
    category: "Proyek, Progres & Pengembangan Diri",
    questions: [
      {
        question: "Bagaimana cara mengumpulkan tugas atau proyek di BakatKita?",
        answer: "Fitur submission belum tersedia. Halaman Pengumpulan Tugas saat ini hanya menjelaskan status tersebut; belum ada karya yang dapat diunggah atau disimpan.",
      },
      {
        question: "Apakah saya dapat melihat riwayat perkembangan (learning progress) saya?",
        answer: "Progress modul dirancang pada alur Learning/Roadmap, tetapi riwayat belajar baru bermakna setelah enrollment, modul, dan materi aktif tersedia.",
      },
    ],
  },
  {
    category: "AI CV & Resume Builder",
    questions: [
      {
        question: "Apakah saya bisa mengunggah CV untuk dianalisis oleh AI?",
        answer: "Belum. Review CV AI belum tersedia sebagai fitur aktif di aplikasi.",
      },
      {
        question: "Bagaimana BakatKita membantu saya membuat Resume?",
        answer: "Resume Builder belum tersedia. Saat ini BakatKita berfokus pada demo eksplorasi karier dan assessment yang sudah terhubung.",
      },
    ],
  },
];

const iconByKind = {
  code: Code2,
  design: PenTool,
  data: ChartNoAxesCombined,
};

const careerPathImages = {
  "data-analyst": "/images/section-03-career-paths/section3_career_data_analyst.png",
  "ui-ux-designer": "/images/section-03-career-paths/section3_career_uiux_designer.png",
  "web-developer-frontend": "/images/section-03-career-paths/section3_career_web_developer.png",
};

async function getActiveCareerPaths() {
  await connection();

  try {
    const rows = await query(
      `SELECT cp.id career_path_id, cp.slug, cp.name, cp.description,
              s.id skill_id, s.name skill_name, s.description skill_description,
              ps.skill_type, ps.target_level
       FROM career_paths cp
       LEFT JOIN path_skills ps ON ps.career_path_id = cp.id
       LEFT JOIN skills s ON s.id = ps.skill_id
       WHERE cp.is_active = 1
       ORDER BY cp.name ASC,
         CASE ps.skill_type WHEN 'CORE' THEN 0 WHEN 'SUPPORT' THEN 1 ELSE 2 END,
         s.name ASC`
    );

    const paths = new Map();
    for (const row of rows) {
      const key = String(row.career_path_id);
      if (!paths.has(key)) {
        paths.set(key, {
          id: key,
          slug: row.slug,
          name: row.name,
          description: row.description,
          skills: [],
        });
      }
      if (row.skill_id !== null) {
        paths.get(key).skills.push({
          id: String(row.skill_id),
          name: row.skill_name,
          description: row.skill_description,
          type: row.skill_type,
          targetLevel: Number(row.target_level),
        });
      }
    }
    return { data: [...paths.values()], error: false };
  } catch (error) {
    console.error("Failed to load landing Career Paths:", error.message);
    return { data: [], error: true };
  }
}

function SectionHeading({ eyebrow, title, description, align = "left" }) {
  return (
    <div className={`max-w-2xl ${align === "center" ? "mx-auto text-center" : ""}`}>
      <p className="bk-eyebrow">{eyebrow}</p>
      <h2 className="mt-3 text-3xl font-bold leading-tight tracking-[-0.035em] text-ink sm:text-4xl">{title}</h2>
      {description && <p className="mt-4 leading-7 text-body">{description}</p>}
    </div>
  );
}

function HeroAssetCard({ image, label, className }) {
  return (
    <div className={`absolute z-10 hidden items-center gap-2 rounded-2xl border border-white bg-white/95 p-2.5 shadow-[0_12px_30px_rgba(15,23,42,0.12)] sm:flex ${className}`}>
      <Image src={image} alt="" width={60} height={60} sizes="60px" className="h-12 w-12 shrink-0 rounded-xl object-contain" />
      <span className="max-w-28 text-xs font-bold leading-4 text-ink">{label}</span>
    </div>
  );
}

export default async function Home() {
  const { data: careerPaths, error: careerPathError } = await getActiveCareerPaths();

  return (
    <main id="top" className="min-h-screen overflow-hidden bg-background text-foreground">
      <LandingHeader />

      <section className="relative isolate bg-[var(--bk-primary-light)]">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute -left-24 top-16 h-64 w-64 rounded-full bg-cyan-100/80 blur-3xl" />
          <div className="absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-sky-100/70 blur-3xl" />
        </div>
        <div className="bk-container grid grid-cols-1 items-center gap-8 py-12 sm:py-16 lg:grid-cols-[1fr_1fr] lg:gap-10 lg:py-20">
          <div className="relative z-10 w-full min-w-0 max-w-2xl">
            <p className="bk-eyebrow inline-flex max-w-full items-center gap-2 rounded-full border border-cyan-200 bg-white px-3.5 py-2">
              <span aria-hidden="true" className="h-2 w-2 shrink-0 rounded-full bg-brand" />
              <span className="min-w-0">Kenali. Kembangkan. Raih masa depan.</span>
            </p>
            <h1 className="mt-6 max-w-full break-words text-3xl font-bold leading-[1.1] tracking-[-0.045em] text-ink sm:text-5xl lg:text-[3.75rem]">
              Kembangkan Skill,
              <span className="mt-2 block text-brand">Siapkan Masa Depanmu!</span>
            </h1>
            <p className="mt-6 w-full max-w-xl break-words text-base leading-7 text-body sm:text-lg sm:leading-8">
              BakatKita membantu kamu mengenali potensi, mengukur kemampuan, memperoleh pembelajaran yang terarah, dan membangun karya nyata untuk masa depan karier yang lebih baik.
            </p>
            <div className="mt-8 flex w-full max-w-xl flex-col gap-3 sm:flex-row sm:items-center">
              <Link href="/login" className="bk-button-primary min-h-12 w-full px-6 shadow-sm sm:w-auto">
                Mulai Sekarang <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
              <a href="#career-paths" className="bk-button-secondary min-h-12 w-full px-6 sm:w-auto">
                Jelajahi Career Path <ArrowDownRight aria-hidden="true" className="h-4 w-4" />
              </a>
            </div>
            <p className="mt-4 text-sm leading-6 text-muted">Career Discovery berbasis RIASEC bersifat opsional.</p>
          </div>

          <div className="relative mx-auto w-full min-w-0 max-w-[38rem] py-4 sm:py-8 lg:ml-auto">
            <div className="relative mx-auto aspect-[1.1] w-full max-w-[31rem] overflow-hidden rounded-[2rem] bg-white shadow-[0_22px_60px_rgba(14,116,144,0.12)] ring-1 ring-white">
              <Image
                src="/images/section-01-hero/hero-main-illustration.jpg"
                alt="Peserta belajar menggunakan laptop untuk mengembangkan keterampilan"
                fill
                fetchPriority="high"
                sizes="(max-width: 1023px) 90vw, 42vw"
                className="object-contain"
              />
            </div>
            <HeroAssetCard className="-left-1 top-[9%] sm:left-0" image="/images/section-01-hero/hero-card-discovery.jpg" label="Career Discovery" />
            <HeroAssetCard className="-right-1 top-[34%] sm:right-0" image="/images/section-01-hero/hero-card-skills.jpg" label="Skill Assessment" />
            <HeroAssetCard className="bottom-[5%] left-[4%]" image="/images/section-01-hero/hero-card-career.jpg" label="Career Path" />
          </div>
        </div>
      </section>

      <section id="about" className="scroll-mt-24 border-b border-[var(--bk-border)] bg-white">
        <div className="bk-container py-12 sm:py-14 lg:py-16">
          <SectionHeading eyebrow="Mengapa BakatKita?" title="Solusi untuk perjalanan kariermu" description="Mulai dari memahami minat dan kemampuan, lalu lanjutkan ke langkah belajar yang tersedia." align="center" />
          <div className="mt-9 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <Link key={feature.title} href={feature.href} className="group overflow-hidden rounded-3xl border border-[var(--bk-border)] bg-white transition duration-200 hover:-translate-y-1 hover:border-cyan-300 hover:shadow-[0_14px_35px_rgba(15,23,42,0.08)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand">
                  <div className="relative flex h-44 items-center justify-center bg-[var(--bk-primary-light)] px-5 pt-3 sm:h-48">
                    <Image src={feature.image} alt="" width={427} height={320} sizes="(max-width: 639px) 90vw, (max-width: 1279px) 42vw, 24vw" className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.03]" />
                  </div>
                  <div className="p-5 sm:p-6">
                    <span className={`flex h-11 w-11 items-center justify-center rounded-2xl ${feature.iconClass}`}><Icon aria-hidden="true" className="h-5 w-5" /></span>
                    <h3 className="mt-4 text-lg font-bold leading-snug text-ink">{feature.title}</h3>
                    <p className="mt-2 min-h-16 text-sm leading-6 text-body">{feature.description}</p>
                    <span className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-brand">{feature.action}<ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section id="career-paths" className="scroll-mt-24 bg-[var(--bk-secondary)]">
        <div className="bk-container py-12 sm:py-14 lg:py-16">
          <SectionHeading eyebrow="Pilihan karier" title="Temukan bidang yang sesuai dengan minatmu" description="Buka detail Career Path untuk melihat deskripsi dan skill yang terhubung dari data aplikasi." />
          {careerPathError ? (
            <div role="status" className="bk-alert-info mt-8 p-5 text-sm leading-6">Career Path belum dapat dimuat. Periksa koneksi database development, lalu muat ulang halaman.</div>
          ) : careerPaths.length === 0 ? (
            <div className="bk-surface mt-8 p-6 text-sm leading-6 text-body">Belum ada Career Path aktif untuk ditampilkan.</div>
          ) : (
            <div className="mt-8 grid gap-5 lg:grid-cols-3">
              {careerPaths.map((path) => {
                const image = careerPathImages[path.slug];
                return (
                  <article key={path.id} className="group overflow-hidden rounded-3xl border border-[var(--bk-border)] bg-white shadow-[0_8px_26px_rgba(15,23,42,0.04)] transition duration-200 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(15,23,42,0.10)]">
                    <div className="relative flex h-52 items-center justify-center overflow-hidden bg-[var(--bk-primary-light)] px-4 pt-3 sm:h-56">
                      {image ? <Image src={image} alt={`Ilustrasi ${path.name}`} width={556} height={313} sizes="(max-width: 1023px) 90vw, 30vw" className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.03]" /> : <div className="h-24 w-24 rounded-full bg-white/70" aria-hidden="true" />}
                    </div>
                    <div className="p-5 sm:p-6">
                      <div className="flex items-center justify-between gap-3">
                        <span className="bk-eyebrow">Career Path</span>
                        <span className="rounded-full bg-[var(--bk-primary-light)] px-3 py-1 text-xs font-bold text-brand">{path.skills.length} skill</span>
                      </div>
                      <h3 className="mt-2 text-xl font-bold text-ink">{path.name}</h3>
                      <p className="mt-2 min-h-12 text-sm leading-6 text-body">{path.description || "Deskripsi jalur karier belum tersedia."}</p>
                      {path.skills.length > 0 ? (
                        <ul className="mt-4 flex flex-wrap gap-2" aria-label={`Skill untuk ${path.name}`}>
                          {path.skills.slice(0, 6).map((skill) => <li key={skill.id} className="rounded-lg border border-[var(--bk-border)] bg-[var(--bk-secondary)] px-2.5 py-1.5 text-xs font-medium text-body">{skill.name}</li>)}
                        </ul>
                      ) : <p className="mt-4 text-xs text-muted">Skill pada jalur ini belum terdaftar.</p>}
                      <Link href={`/career-paths/${path.slug}`} className="bk-button-secondary mt-5 w-full">
                        Detail Career Path <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
          <p className="mt-4 text-xs text-muted">{careerPaths.length === 3 ? "Tiga jalur yang tersedia berasal dari data Career Path aktif." : "Daftar jalur mengikuti data aktif yang tersedia."}</p>
        </div>
      </section>

      <section id="e-learning" className="scroll-mt-24 border-y border-[var(--bk-border)] bg-white">
        <div className="bk-container py-12 sm:py-14 lg:py-16">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <SectionHeading eyebrow="Program belajar" title="Belajar skill yang dibutuhkan industri" description="Daftar berikut adalah rancangan nama kursus untuk katalog BakatKita, bukan kelas yang sudah dipublikasikan." />
            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-3 py-2 text-xs font-semibold text-amber-800"><Clock3 className="h-4 w-4" aria-hidden="true" />Katalog direncanakan</span>
          </div>
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {coursePlans.map((course) => {
              const Icon = iconByKind[course.icon];
              return (
                <article key={course.title} className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--bk-border)] bg-white shadow-[0_6px_20px_rgba(15,23,42,0.035)] transition duration-200 hover:-translate-y-1 hover:border-cyan-200 hover:shadow-[0_14px_30px_rgba(15,23,42,0.08)]">
                  <div className="relative aspect-[1.7] overflow-hidden bg-[var(--bk-secondary)] sm:aspect-[1.55] xl:aspect-[1.7]">
                    <Image src={course.image} alt="" fill sizes="(max-width: 639px) 90vw, (max-width: 1279px) 44vw, 24vw" className="object-contain transition-transform duration-300 group-hover:scale-[1.03]" />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide text-brand"><Icon className="h-3.5 w-3.5" aria-hidden="true" />{course.path}</span>
                    <h3 className="mt-2 min-h-14 text-base font-bold leading-6 text-ink">{course.title}</h3>
                    <p className="mt-3 flex items-start gap-2 text-sm leading-5 text-muted"><LockKeyhole className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />Kelas dan materi belum dipublikasikan.</p>
                    <button type="button" disabled className="bk-button-secondary mt-auto w-full cursor-not-allowed pt-3 text-sm opacity-60" aria-label={`${course.title}: kelas belum tersedia`}>
                      Belum tersedia
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section id="how-it-works" className="scroll-mt-24 bg-[var(--bk-primary-light)]">
        <div className="bk-container py-12 sm:py-14 lg:py-16">
          <SectionHeading eyebrow="How BakatKita Works" title="Perjalanan kariermu dimulai dari sini!" description="Langkah bertahap untuk mengenali minat, memilih arah, menilai skill, dan belajar saat kelas tersedia." align="center" />
          <ol className="relative mt-8 grid gap-4 before:absolute before:bottom-8 before:left-[2.375rem] before:top-8 before:w-px before:bg-cyan-200 sm:grid-cols-2 sm:before:hidden xl:grid-cols-5 xl:gap-4 xl:before:bottom-auto xl:before:left-[9%] xl:before:right-[9%] xl:before:top-11 xl:before:block xl:before:h-px xl:before:w-auto">
            {journeySteps.map((step, index) => {
              return (
                <li key={step.title} className="relative z-10 flex h-full gap-4 rounded-2xl border border-cyan-100 bg-white p-4 shadow-[0_8px_24px_rgba(15,23,42,0.04)] transition duration-200 hover:-translate-y-1 hover:shadow-[0_14px_30px_rgba(15,23,42,0.08)] sm:flex-col sm:p-5">
                  <div className="flex shrink-0 flex-col items-center sm:flex-row sm:justify-between xl:justify-center">
                    <span className="flex h-11 w-11 items-center justify-center rounded-full border-4 border-[var(--bk-primary-light)] bg-white text-sm font-extrabold text-brand shadow-sm xl:h-12 xl:w-12">0{index + 1}</span>
                  </div>
                  <div className="min-w-0 flex-1 sm:flex sm:flex-1 sm:flex-col">
                    <div className="relative mx-auto mb-3 aspect-square w-full max-w-[8rem] sm:mb-4 sm:max-w-none">
                      <Image src={step.image} alt={step.imageAlt} fill sizes="(max-width: 639px) 32vw, (max-width: 1279px) 36vw, 18vw" className="object-contain" />
                    </div>
                    <h3 className="text-base font-bold leading-6 text-ink">{step.title}</h3>
                    <p className="mt-2 flex-1 text-sm leading-6 text-body">{step.description}</p>
                    <span className="mt-3 block border-t border-[var(--bk-border)] pt-3 text-xs font-semibold leading-5 text-brand">{step.note}</span>
                    <Link href={step.href} className="mt-2 inline-flex min-h-10 items-center gap-1.5 text-sm font-bold text-brand transition-colors hover:text-brand-hover focus-visible:rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand">
                      Lihat langkah <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </li>
              );
            })}
          </ol>
          <p className="mt-5 text-center text-xs leading-5 text-body">Career Discovery opsional. Assessment setiap skill wajib sebelum enrollment; roadmap dan Learning memerlukan kelas serta modul yang tersedia.</p>
        </div>
      </section>

      <section id="portfolio" className="scroll-mt-24 bg-white">
        <div className="bk-container py-12 sm:py-14 lg:py-16">
          <SectionHeading eyebrow="Learn. Practice. Build." title="Belajar skill, bangun karya nyata!" description="Contoh kategori proyek berikut adalah arah konten yang direncanakan. Pengumpulan karya belum aktif." />
          <div className="mt-8 grid gap-5 lg:grid-cols-3">
            {portfolioCategories.map((category) => (
              <article key={category.title} className="rounded-3xl border border-[var(--bk-border)] bg-white p-4 shadow-[0_8px_24px_rgba(15,23,42,0.04)] sm:p-5">
                <div className="relative aspect-[1.12] overflow-hidden rounded-2xl bg-[var(--bk-secondary)]">
                  <Image src={category.image} alt={`Ilustrasi ${category.title}`} fill sizes="(max-width: 1023px) 90vw, 30vw" className="object-cover transition-transform duration-300 hover:scale-[1.02]" />
                </div>
                <h3 className="mt-4 text-lg font-bold text-ink">{category.title}</h3>
                <p className="mt-1 text-xs text-muted">Contoh proyek yang direncanakan</p>
                <ul className="mt-4 space-y-2.5">
                  {category.examples.map((example) => <li key={example} className="flex items-start gap-2.5 text-sm leading-5 text-body"><Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />{example}</li>)}
                </ul>
                <div className="mt-5 grid grid-cols-2 gap-2">
                  <details className="group relative">
                    <summary className="bk-button-secondary w-full cursor-pointer px-2 text-xs list-none [&::-webkit-details-marker]:hidden">Keterangan proyek</summary>
                    <div className="absolute bottom-full left-0 z-10 mb-2 w-64 rounded-xl border border-[var(--bk-border)] bg-white p-4 text-xs leading-5 text-body shadow-lg">
                      Contoh ini belum menjadi tugas aktif dan belum memiliki mekanisme penilaian atau pengumpulan di aplikasi.
                    </div>
                  </details>
                  <Link href="/submissions" className="bk-button-primary w-full px-2 text-xs">Status pengumpulan</Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="testimonials" className="scroll-mt-24 border-y border-[var(--bk-border)] bg-[var(--bk-secondary)]">
        <div className="bk-container py-12 sm:py-14 lg:py-16">
          <SectionHeading eyebrow="Student stories · Demo" title="Cerita perjalanan menuju karier" description="Contoh tampilan testimonial untuk keperluan demo. Nama dan kutipan di bawah ini bukan pengalaman peserta yang terverifikasi." align="center" />
          <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {demoTestimonials.map((item) => (
              <article key={item.name} className="flex h-full flex-col rounded-2xl border border-[var(--bk-border)] bg-white p-5 shadow-[0_8px_24px_rgba(15,23,42,0.04)] transition duration-200 hover:-translate-y-1 hover:shadow-[0_14px_30px_rgba(15,23,42,0.08)] sm:p-6">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-3">
                    <span aria-hidden="true" className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-sm font-extrabold ${item.avatarClass}`}>{item.initials}</span>
                    <div className="min-w-0">
                      <h3 className="truncate font-bold text-ink">{item.name}</h3>
                      <p className="mt-0.5 text-sm text-muted">{item.path}</p>
                    </div>
                  </div>
                  <span className="shrink-0 rounded-full border border-cyan-200 bg-[var(--bk-primary-light)] px-2.5 py-1 text-[10px] font-extrabold tracking-wide text-cyan-800">DEMO USER</span>
                </div>
                <Quote aria-hidden="true" className="mt-5 h-5 w-5 fill-cyan-100 text-brand" />
                <blockquote className="mt-2 flex-1 text-sm leading-6 text-body">“{item.quote}”</blockquote>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="scroll-mt-24 bg-white">
        <div className="bk-container grid gap-8 py-12 sm:py-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12 lg:py-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading eyebrow="FAQ" title="Punya pertanyaan tentang BakatKita?" description="Temukan jawaban dari pertanyaan yang sering diajukan agar kamu lebih memahami cara kerja platform BakatKita." />
            <div className="relative mt-6 aspect-[1.12] overflow-hidden rounded-3xl bg-[var(--bk-primary-light)]">
              <Image src="/images/section-08-faq/section8_faq_mascot.png" alt="Ilustrasi peserta mencari jawaban tentang pembelajaran" fill sizes="(max-width: 1023px) 90vw, 32vw" className="object-cover" />
            </div>
            <div className="mt-6 rounded-2xl border border-cyan-100 bg-[var(--bk-primary-light)] p-4 text-sm leading-6 text-body">
              <p className="font-bold text-ink">Perlu bantuan?</p>
              <p className="mt-1">Kontak dukungan belum tersedia di demo ini.</p>
            </div>
          </div>
          <div className="space-y-6">
            {faqGroups.map((group) => (
              <section key={group.category}>
                <h3 className="mb-2 text-base font-bold text-ink">{group.category}</h3>
                <div className="overflow-hidden rounded-2xl border border-[var(--bk-border)] bg-white px-4 sm:px-5">
                  {group.questions.map((item) => (
                    <details key={item.question} className="group border-b border-[var(--bk-border)] last:border-b-0">
                      <summary className="flex min-h-[3.5rem] cursor-pointer list-none items-center justify-between gap-4 py-3 text-left text-sm font-semibold leading-6 text-ink marker:hidden focus-visible:rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand [&::-webkit-details-marker]:hidden">
                        <span>{item.question}</span>
                        <span aria-hidden="true" className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--bk-primary-light)] text-brand transition-colors group-hover:bg-cyan-100">
                          <Plus className="h-4 w-4 group-open:hidden" /><Minus className="hidden h-4 w-4 group-open:block" />
                        </span>
                      </summary>
                      <p className="max-w-3xl pb-4 pr-9 text-sm leading-6 text-body">{item.answer}</p>
                    </details>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </section>

      <section id="final-cta" className="scroll-mt-24 bg-[var(--bk-primary-light)]">
        <div className="bk-container grid grid-cols-1 items-center gap-6 py-12 sm:py-16 lg:grid-cols-[1fr_0.85fr] lg:py-20">
          <div className="max-w-2xl">
            <p className="bk-eyebrow">Mulai sekarang</p>
            <h2 className="mt-3 text-3xl font-bold tracking-[-0.04em] text-ink sm:text-4xl">Siap Mengembangkan Potensimu?</h2>
            <p className="mt-4 max-w-xl leading-7 text-body">Mulai perjalananmu bersama BakatKita dan persiapkan keterampilan untuk masa depan karier yang lebih baik.</p>
            <Link href="/login" className="bk-button-primary mt-7 min-h-12 px-6 shadow-sm">Mulai Perjalananmu <ArrowRight aria-hidden="true" className="h-4 w-4" /></Link>
            <p className="mt-3 text-xs text-muted">Login demo tersedia untuk akun development. Pendaftaran mandiri belum aktif.</p>
          </div>
          <div className="relative mx-auto aspect-square w-full max-w-[27rem] overflow-hidden rounded-[2rem] bg-[var(--bk-primary-light)]" style={{ aspectRatio: "3 / 4" }}>
            <Image
              src="/images/section-09-final-cta/section9_final_cta_career_illustration.png"
              alt="Ilustrasi peserta mengembangkan karier dan meraih tujuan belajar"
              fill
              sizes="(max-width: 639px) 220vw, (max-width: 1023px) 150vw, 85vw"
              className="object-cover object-[45%_50%]"
            />
          </div>
        </div>
      </section>

      <footer className="border-t border-[var(--bk-border)] bg-white">
        <div className="bk-container grid gap-8 py-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr] lg:gap-10 lg:py-12">
          <div>
            <Link href="/" className="inline-flex items-center gap-2.5" aria-label="BakatKita, halaman utama">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand text-base font-bold text-white">B</span>
              <span className="text-lg font-bold tracking-tight text-ink">BakatKita</span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-6 text-body">Platform demo untuk mengenali potensi, mengeksplorasi Career Path, dan meninjau perjalanan pengembangan skill.</p>
          </div>
          <FooterLinks title="Navigasi" links={[
            ["Beranda", "#top"], ["Career Path", "#career-paths"], ["E-Learning", "#e-learning"], ["Tentang Kami", "#about"],
          ]} />
          <FooterLinks title="Informasi" links={[
            ["FAQ", "#faq"], ["Skill Assessment", "/skill-assessment"], ["Learning", "/learning"], ["Status pendaftaran", "/register"],
          ]} />
          <div>
            <h3 className="text-sm font-bold text-ink">Kontak</h3>
            <p className="mt-3 text-sm leading-6 text-body">Email bantuan dan akun media sosial resmi belum tersedia.</p>
          </div>
        </div>
        <div className="border-t border-[var(--bk-border)]">
          <div className="bk-container flex flex-col gap-2 py-4 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
            <span>© 2026 BakatKita. All rights reserved.</span>
            <span>Dibuat untuk membantu langkah karier lebih terarah.</span>
          </div>
        </div>
      </footer>
    </main>
  );
}

export const instant = false;

function FooterLinks({ title, links }) {
  return (
    <div>
      <h3 className="text-sm font-bold text-ink">{title}</h3>
      <ul className="mt-3 space-y-2">
        {links.map(([label, href]) => (
          <li key={label}><Link href={href} className="text-sm text-body transition-colors hover:text-brand focus-visible:rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand">{label}</Link></li>
        ))}
      </ul>
    </div>
  );
}
