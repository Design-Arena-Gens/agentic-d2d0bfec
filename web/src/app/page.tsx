import Link from "next/link";
import { ArrowUpRight, Mail, Sparkles } from "lucide-react";

const highlights = [
  "UI/UX enthusiast blending product sense with clean code.",
  "Writes component-driven interfaces that feel human.",
  "Facilitates inclusive workshops and product sprints.",
];

const projects = [
  {
    title: "Sadar Journal",
    description:
      "Mindfulness companion that nudges daily reflections with subtle motion and contextual prompts.",
    stack: ["Next.js", "Tailwind CSS", "Supabase", "Framer Motion"],
    link: "https://agentic-d2d0bfec.vercel.app/journal",
  },
  {
    title: "RuangKolaborasi",
    description:
      "Community-led co-working map that surfaces pop-up studios across Indonesia with live availability.",
    stack: ["React", "Mapbox", "tRPC", "PlanetScale"],
    link: "https://agentic-d2d0bfec.vercel.app/ruang",
  },
  {
    title: "CeritaKuliner",
    description:
      "Story-first food discovery experience mixing long-form narratives with quick micro-reviews.",
    stack: ["Next.js", "MDX", "Contentlayer"],
    link: "https://agentic-d2d0bfec.vercel.app/cerita",
  },
];

const timeline = [
  {
    period: "2024 — Now",
    role: "Senior Product Designer at Sentuh",
    summary:
      "Leading discovery-to-delivery squads crafting tools that help small businesses scale without losing their personal touch.",
  },
  {
    period: "2022 — 2024",
    role: "Front-end Engineer at Langganan",
    summary:
      "Shipped reusable design systems and accessibility guidelines powering subscription-first commerce experiences.",
  },
  {
    period: "2019 — 2022",
    role: "Freelance Digital Creator",
    summary:
      "Partnered with NGOs and local brands to tell stories around sustainability, education, and equitable tech.",
  },
];

export default function Home() {
  return (
    <div className="relative min-h-screen bg-zinc-950 text-zinc-50">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-1/2 top-16 h-[28rem] w-[28rem] -translate-x-1/2 rounded-full bg-emerald-500/20 blur-[140px]" />
        <div className="absolute bottom-32 left-24 h-[18rem] w-[18rem] rounded-full bg-sky-500/10 blur-[120px]" />
        <div className="absolute right-12 top-24 h-[22rem] w-[22rem] rounded-full bg-fuchsia-500/10 blur-[120px]" />
      </div>

      <main className="relative mx-auto flex min-h-screen w-full max-w-5xl flex-col gap-24 px-6 pb-24 pt-32 sm:px-12 lg:px-16">
        <section className="flex flex-col gap-10">
          <div className="flex flex-wrap items-center justify-between gap-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium tracking-wide text-white/80 backdrop-blur">
              <Sparkles className="h-4 w-4 text-emerald-300" />
              Hai, nama saya Fikri
            </span>
            <Link
              href="mailto:halo@fikri.studio"
              className="group inline-flex items-center gap-2 rounded-full border border-transparent bg-white px-5 py-2 text-sm font-semibold text-zinc-900 transition hover:shadow-lg hover:shadow-emerald-500/20"
            >
              <Mail className="h-4 w-4" />
              Ajak ngobrol
              <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>

          <div className="max-w-3xl space-y-6">
            <h1 className="text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
              Membuat pengalaman digital yang terasa hangat dan penuh cerita.
            </h1>
            <p className="text-lg leading-relaxed text-white/70 sm:text-xl">
              Aku memadukan strategi produk, desain, dan engineering untuk
              membantu tim merilis produk yang bertumbuh tanpa melupakan rasa.
              Fokusku ada pada keseimbangan antara estetika, kecepatan, dan
              inklusivitas.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            {highlights.map((item) => (
              <div
                key={item}
                className="rounded-2xl border border-white/10 bg-white/5 p-5 text-sm text-white/70 backdrop-blur transition hover:border-white/20 hover:bg-white/10"
              >
                {item}
              </div>
            ))}
          </div>
        </section>

        <section className="grid gap-12 lg:grid-cols-[1fr,1.2fr]">
          <div className="space-y-6">
            <h2 className="text-lg font-semibold uppercase tracking-[0.3em] text-white/60">
              Tentang
            </h2>
            <p className="text-lg leading-relaxed text-white/70">
              Dari komunitas kreatif hingga ruang kerja startup, perjalananku
              selalu bertemu dengan cerita manusia. Aku senang memetakan
              alur—dari insight, prototipe, sampai rilis—dan mengajak tim bergerak
              sebagai satu ekosistem.
            </p>
            <p className="text-lg leading-relaxed text-white/70">
              Ketika tidak sedang membangun produk, aku memfasilitasi sesi
              mentoring dan lokakarya desain, atau menulis catatan seputar
              kebiasaan digital yang mindful.
            </p>
          </div>
          <div className="grid gap-4">
            {timeline.map((entry) => (
              <div
                key={entry.role}
                className="rounded-2xl border border-white/10 bg-zinc-900/60 p-6 transition hover:border-white/20"
              >
                <p className="text-sm uppercase tracking-[0.25em] text-white/50">
                  {entry.period}
                </p>
                <p className="mt-3 text-xl font-semibold text-white">
                  {entry.role}
                </p>
                <p className="mt-2 text-base text-white/65">{entry.summary}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold uppercase tracking-[0.3em] text-white/60">
              Proyek Pilihan
            </h2>
            <Link
              href="https://www.figma.com/@fikri"
              className="inline-flex items-center gap-1 text-sm font-semibold text-emerald-300 transition hover:text-emerald-200"
            >
              Lihat arsip
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {projects.map((project) => (
              <Link
                key={project.title}
                href={project.link}
                className="group flex flex-col gap-4 rounded-3xl border border-white/10 bg-white/[0.04] p-6 transition hover:border-white/20 hover:bg-white/[0.08]"
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-semibold text-white">
                    {project.title}
                  </h3>
                  <ArrowUpRight className="h-5 w-5 text-white/50 transition group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-emerald-200" />
                </div>
                <p className="text-sm leading-relaxed text-white/65">
                  {project.description}
                </p>
                <ul className="flex flex-wrap gap-2 text-xs font-medium text-white/50">
                  {project.stack.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-full border border-white/10 px-3 py-1"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </Link>
            ))}
          </div>
        </section>

        <section className="grid gap-8 rounded-3xl border border-white/10 bg-gradient-to-br from-emerald-500/20 via-emerald-500/10 to-transparent p-10 backdrop-blur-lg md:grid-cols-[1.2fr,1fr]">
          <div className="space-y-4">
            <h2 className="text-3xl font-semibold text-white">
              Sedang mencari kolaborasi?
            </h2>
            <p className="text-base leading-relaxed text-white/75">
              Aku terbuka untuk diskusi seputar produk digital, strategi
              storytelling, dan edukasi komunitas. Ceritakan idemu, kita
              jelajahi bersama.
            </p>
          </div>
          <div className="flex flex-col gap-3 text-sm text-white/70">
            <Link
              href="mailto:halo@fikri.studio"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 font-semibold transition hover:border-white/40 hover:bg-white/20"
            >
              <Mail className="h-4 w-4" />
              halo@fikri.studio
            </Link>
            <Link
              href="https://www.linkedin.com"
              className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 font-semibold transition hover:border-white/30 hover:bg-white/10"
            >
              <ArrowUpRight className="h-4 w-4" />
              LinkedIn
            </Link>
            <Link
              href="https://dribbble.com"
              className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 font-semibold transition hover:border-white/30 hover:bg-white/10"
            >
              <ArrowUpRight className="h-4 w-4" />
              Dribbble
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
