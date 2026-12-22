import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import {
  activities,
  competencies,
  education,
  entrepreneurialExperience,
  languages,
  professionalExperience,
  profile,
  projects,
  referees,
  stats,
  techExperience,
  travelAndAspirations,
} from "./data/portfolio";

const navLinks = [
  { id: "about", label: "Profile" },
  { id: "entrepreneurship", label: "Startups" },
  { id: "technical", label: "GovTech & Engineering" },
  { id: "operations", label: "Operations" },
  { id: "projects", label: "Projects" },
  { id: "cv-sheet", label: "CV Dossier" },
  { id: "aspirations", label: "Travel & Ambition" },
  { id: "contact", label: "Contact" },
];

function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`reveal ${visible ? "is-visible" : ""} ${className}`}
    >
      {children}
    </div>
  );
}

function SectionHeading({
  index,
  eyebrow,
  title,
  subtitle,
}: {
  index: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="mb-12">
      <div className="flex items-center gap-3">
        <span className="font-mono text-xs font-semibold tracking-widest text-accent">{index}</span>
        <span className="h-px w-8 bg-accent" />
        <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-slate-500">
          {eyebrow}
        </span>
      </div>
      <h2 className="mt-3 font-display text-4xl font-extrabold uppercase tracking-tight text-ink sm:text-5xl">
        {title}
      </h2>
      {subtitle && <p className="mt-2 max-w-2xl text-base text-slate-600 font-sans">{subtitle}</p>}
      <div className="mt-4 h-[2px] w-full bg-ink" />
    </div>
  );
}

function DownloadCvButton() {
  const handleDownload = () => {
    const lines = [
      profile.name.toUpperCase(),
      `${profile.headline}`,
      `${profile.location} | Phone: ${profile.phone} | Email: ${profile.email}`,
      "=".repeat(72),
      "",
      "PROFESSIONAL SUMMARY & OBJECTIVE",
      profile.summary,
      profile.objective,
      "",
      "=".repeat(72),
      "EDUCATION",
      ...education.map(
        (e) => `• ${e.qualification} — ${e.institution} | ${e.date} | ${e.result}`
      ),
      "",
      "=".repeat(72),
      "ENTREPRENEURIAL & VENTURE EXPERIENCE",
      ...entrepreneurialExperience.flatMap((ent) => [
        `[${ent.role}] ${ent.venture} — ${ent.location} (${ent.period})`,
        `  Focus: ${ent.category}`,
        `  Overview: ${ent.description}`,
        ...ent.achievements.map((a) => `  • ${a}`),
        `  Skills: ${ent.skills.join(", ")}`,
        "",
      ]),
      "=".repeat(72),
      "TECHNICAL & FRONTEND INTERNSHIPS",
      ...techExperience.flatMap((t) => [
        `[${t.role}] ${t.organization} — ${t.location} (${t.period})`,
        t.stack ? `  Tech Stack: ${t.stack.join(", ")}` : "",
        ...t.points.map((p) => `  • ${p}`),
        "",
      ]),
      "=".repeat(72),
      "PROFESSIONAL OPERATIONS EXPERIENCE",
      ...professionalExperience.flatMap((p) => [
        `[${p.role}] ${p.company} — ${p.location} (${p.period})`,
        ...p.points.map((pt) => `  • ${pt}`),
        "",
      ]),
      "=".repeat(72),
      "ACADEMIC & TECHNICAL PROJECTS",
      ...projects.map((p) => `• ${p.title} (${p.focus}): ${p.description}`),
      "",
      "=".repeat(72),
      "CORE COMPETENCIES",
      ...competencies.map((c) => `• ${c.domain}: ${c.items.join(", ")}`),
      "",
      "=".repeat(72),
      "LANGUAGES",
      ...languages.map((l) => `• ${l.language}: ${l.level}`),
      "",
      "=".repeat(72),
      "EXTRACURRICULAR ACTIVITIES & RECOGNITION",
      ...activities.map((a) => `• ${a.title} — ${a.detail}`),
      "",
      "=".repeat(72),
      "ACADEMIC REFEREES",
      ...referees.map((r) => `• ${r.name} — ${r.role} | ${r.email} | ${r.phone}`),
      "",
      `Eleni Sisay Tilahun · Curriculum Vitae & Executive Dossier · ${new Date().getFullYear()}`,
    ];

    const blob = new Blob([lines.join("\n")], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "Eleni-Sisay-Tilahun-Curriculum-Vitae.txt";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <button
      type="button"
      onClick={handleDownload}
      className="inline-flex items-center gap-2 rounded-xs bg-accent px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white shadow-sm transition hover:bg-accent-hover hover:shadow-md"
    >
      <span>↓</span> Download CV
    </button>
  );
}

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      let current = "";
      for (const l of navLinks) {
        const el = document.getElementById(l.id);
        if (el && el.getBoundingClientRect().top <= 140) current = l.id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 no-print ${
        scrolled || open
          ? "bg-white/95 shadow-[0_2px_14px_rgba(15,37,64,0.08)] backdrop-blur-md"
          : "bg-white/80"
      }`}
    >
      <div className="h-1 w-full bg-ink" />
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-3.5">
        <a href="#top" onClick={() => setOpen(false)} className="flex shrink-0 items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center bg-ink font-display text-lg font-bold tracking-wider text-white">
            {profile.initials}
          </span>
          <div className="leading-tight">
            <span className="font-display text-xl font-extrabold uppercase tracking-tight text-ink">
              Eleni Sisay Tilahun
            </span>
            <span className="block text-[10px] font-bold uppercase tracking-widest text-accent">
              Dossier & Portfolio
            </span>
          </div>
        </a>

        <ul className="hidden items-center gap-5 xl:flex">
          {navLinks.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                className={`text-[11px] font-bold uppercase tracking-wider transition ${
                  active === l.id ? "text-accent" : "text-ink/80 hover:text-accent"
                }`}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-3 md:flex">
          <DownloadCvButton />
          <a
            href="#cv-sheet"
            title="Eleni Sisay Tilahun"
            className="flex h-10 w-10 shrink-0 overflow-hidden rounded-xs border-2 border-ink shadow-sm transition hover:border-accent"
          >
            <img
              src={profile.portrait}
              alt="Eleni Sisay Tilahun"
              className="h-full w-full object-cover object-top"
            />
          </a>
        </div>

        <button
          type="button"
          aria-label="Toggle navigation menu"
          onClick={() => setOpen((o) => !o)}
          className="flex h-10 w-10 items-center justify-center border border-ink/20 text-ink xl:hidden"
        >
          <svg
            className="h-5 w-5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
          >
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </nav>

      {open && (
        <div className="border-t border-line bg-white px-6 pb-6 pt-3 xl:hidden">
          <ul className="grid grid-cols-2 gap-y-2.5">
            {navLinks.map((l) => (
              <li key={l.id}>
                <a
                  href={`#${l.id}`}
                  onClick={() => setOpen(false)}
                  className="block py-1 text-xs font-bold uppercase tracking-wide text-ink hover:text-accent"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex items-center gap-3 pt-3 border-t border-line">
            <DownloadCvButton />
            <a
              href={`mailto:${profile.email}`}
              className="text-xs font-bold uppercase tracking-wide text-ink hover:text-accent"
            >
              Get in Touch →
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-white pt-28 pb-20 sm:pt-36 paper-grain">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid items-start gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <div className="inline-flex items-center gap-2 border border-accent/30 bg-accent-soft px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-accent">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              Information Science · Founder · Frontend Builder
            </div>

            <h1 className="mt-6 font-display text-5xl font-extrabold uppercase leading-[0.92] tracking-tight text-ink sm:text-7xl xl:text-8xl">
              Eleni Sisay<br />
              <span className="text-accent">Tilahun</span>
            </h1>

            <p className="mt-5 font-serif text-xl italic text-ink sm:text-2xl">
              Bridging technical systems, citizen-facing engineering, and entrepreneurial execution.
            </p>

            <p className="mt-3 text-xs font-bold uppercase tracking-[0.2em] text-slate-500">
              {profile.location} · {profile.phone} · {profile.email}
            </p>

            <div className="mt-6 h-[2px] w-full max-w-xl bg-ink" />

            <div className="mt-6 space-y-3 max-w-xl text-base leading-relaxed text-slate-700">
              <p>{profile.summary}</p>
              <p className="font-medium text-ink">{profile.objective}</p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#entrepreneurship"
                className="rounded-xs bg-ink px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-ink-deep"
              >
                Startups & Ventures
              </a>
              <a
                href="#technical"
                className="rounded-xs border border-ink px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-ink transition hover:bg-ink hover:text-white"
              >
                Harari PCC GovTech
              </a>
              <a
                href="#cv-sheet"
                className="inline-flex items-center gap-2 rounded-xs bg-paper border border-line px-5 py-3.5 text-xs font-bold uppercase tracking-wider text-ink transition hover:bg-line"
              >
                <span>📄</span> CV Dossier
              </a>
            </div>

            {/* Quick Badges */}
            <div className="mt-10 flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1.5 border border-line bg-paper px-3 py-1 text-xs text-slate-700 font-medium">
                <span className="text-accent">🍪</span> Heaven Cookie Delivery (Founder)
              </span>
              <span className="inline-flex items-center gap-1.5 border border-line bg-paper px-3 py-1 text-xs text-slate-700 font-medium">
                <span className="text-accent">⚡</span> Next.js 16 GovTech Portal (10 Screens)
              </span>
              <span className="inline-flex items-center gap-1.5 border border-line bg-paper px-3 py-1 text-xs text-slate-700 font-medium">
                <span className="text-accent">✈</span> DBA 2027 Aspirant
              </span>
              <span className="inline-flex items-center gap-1.5 border border-line bg-paper px-3 py-1 text-xs text-slate-700 font-medium">
                <span className="text-accent">💬</span> Multilingual Communicator
              </span>
            </div>
          </div>

          {/* Right Corner: Exact Photo Presentation */}
          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div className="relative border-2 border-ink bg-white p-3 shadow-2xl shadow-ink/10">
              {/* Corner decorative accent */}
              <div className="absolute -right-2 -top-2 h-10 w-10 border-r-4 border-t-4 border-accent pointer-events-none" />
              <div className="relative overflow-hidden bg-slate-100">
                <img
                  src={profile.portrait}
                  alt="Eleni Sisay Tilahun"
                  className="aspect-[4/5] w-full object-cover object-top transition duration-500 hover:scale-[1.02]"
                />
              </div>

              <div className="mt-3 flex items-center justify-between border-t border-line pt-2 text-[11px] font-bold uppercase tracking-wider text-slate-700">
                <span>Haramaya University '25</span>
                <span className="text-accent">Addis Ababa, Ethiopia</span>
              </div>
            </div>

            {/* Micro Stats Matrix beneath portrait */}
            <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-px bg-line border border-line">
              {stats.slice(0, 4).map((s) => (
                <div key={s.label} className="bg-white px-3 py-4 text-center">
                  <p className="font-display text-2xl font-extrabold text-ink sm:text-3xl">{s.value}</p>
                  <p className="mt-0.5 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                    {s.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function AmbitionBanner() {
  return (
    <section className="border-y border-line bg-paper-warm">
      <div className="mx-auto max-w-7xl px-6 py-8">
        <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr] items-center">
          <div className="border-l-4 border-accent pl-5">
            <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-accent">
              Personal North Star
            </p>
            <p className="mt-1 font-serif text-xl italic text-ink sm:text-2xl leading-snug">
              “Deeply ambitious, passionate about crossing borders through travel, and driven by a genuine love for communicating with and helping people.”
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 lg:justify-end">
            <a
              href="#aspirations"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-ink underline decoration-accent decoration-2 underline-offset-8 hover:text-accent"
            >
              Explore Travel & Ambitions →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function ProfileSection() {
  return (
    <section id="about" className="scroll-mt-20 bg-white py-24">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <SectionHeading
            index="01"
            eyebrow="Identity & Foundation"
            title="Who I Am & What Drives Me"
            subtitle="An Information Science graduate with an operational mindset, an eye for brand details, and an appetite for global scale."
          />
        </Reveal>

        <div className="grid gap-12 lg:grid-cols-2">
          <Reveal className="space-y-5 text-base leading-relaxed text-slate-700">
            {profile.bio.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
            <div className="border-l-2 border-accent pl-4 py-1 italic text-ink font-serif text-lg">
              “I believe technology is only as successful as the ease and dignity it gives to the human being using it.”
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="border border-line">
              <div className="bg-ink px-6 py-3 text-xs font-bold uppercase tracking-[0.2em] text-white">
                Core Leadership Traits
              </div>
              <ul className="divide-y divide-line bg-white">
                {profile.traits.map((trait, i) => (
                  <li key={trait.title} className="p-5">
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono text-xs font-bold text-accent">0{i + 1}</span>
                      <h4 className="font-display text-lg font-bold uppercase text-ink">
                        {trait.title}
                      </h4>
                    </div>
                    <p className="mt-1 text-sm text-slate-600 pl-7 leading-relaxed">{trait.desc}</p>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function EntrepreneurshipSection() {
  return (
    <section id="entrepreneurship" className="scroll-mt-20 bg-paper py-24">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <SectionHeading
            index="02"
            eyebrow="Venture Leadership"
            title="Entrepreneurial & Project Experience"
            subtitle="Hands-on startup creation, brand marketing, artisanal fulfillment, and digital service workflow architecture."
          />
        </Reveal>

        <div className="grid gap-8 lg:grid-cols-2">
          {entrepreneurialExperience.map((ent, idx) => (
            <Reveal key={ent.venture} delay={idx * 120}>
              <article className="relative flex h-full flex-col border border-line bg-white p-7 sm:p-9 shadow-sm transition duration-300 hover:shadow-lg hover:border-accent">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-4">
                  <span className="inline-block border border-accent/40 bg-accent-soft px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-accent">
                    {ent.badge}
                  </span>
                  <span className="font-mono text-xs text-slate-500">{ent.period}</span>
                </div>

                <div className="mt-4">
                  <h3 className="font-display text-3xl font-extrabold uppercase text-ink leading-tight">
                    {ent.venture}
                  </h3>
                  <p className="mt-1 font-serif text-lg italic text-accent">{ent.role}</p>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    {ent.location} · {ent.category}
                  </p>
                </div>

                <p className="mt-5 text-sm leading-relaxed text-slate-700">{ent.description}</p>

                <div className="mt-5 space-y-2.5">
                  <p className="text-[11px] font-bold uppercase tracking-widest text-ink">
                    Operational Highlights
                  </p>
                  <ul className="space-y-2">
                    {ent.achievements.map((ach) => (
                      <li key={ach} className="flex gap-2.5 text-xs text-slate-600 leading-relaxed">
                        <span className="mt-1 h-1.5 w-1.5 shrink-0 bg-accent" />
                        <span>{ach}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-auto pt-6 border-t border-line">
                  <div className="flex flex-wrap gap-1.5">
                    {ent.skills.map((skill) => (
                      <span
                        key={skill}
                        className="border border-line bg-paper px-2 py-0.5 text-[11px] font-medium text-slate-700"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function TechnicalGovTechSection() {
  return (
    <section id="technical" className="scroll-mt-20 bg-white py-24">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <SectionHeading
            index="03"
            eyebrow="Frontend & GovTech"
            title="Technical Internships & Citizen Systems"
            subtitle="Modern production web development, database integration, network installation, and frontline identity operations."
          />
        </Reveal>

        <div className="space-y-8">
          {techExperience.map((item, i) => (
            <Reveal key={item.role} delay={i * 100}>
              <article className="border border-line border-l-4 border-l-accent bg-white p-7 sm:p-9 transition hover:shadow-lg">
                <div className="flex flex-col gap-2 border-b border-line pb-4 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-accent">
                      {item.category}
                    </span>
                    <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase text-ink">
                      {item.role}
                    </h3>
                    <p className="mt-1 font-semibold text-slate-800">{item.organization}</p>
                  </div>
                  <div className="text-right text-xs font-semibold text-slate-500">
                    <span className="inline-block bg-paper border border-line px-3 py-1 text-ink">
                      {item.period}
                    </span>
                    <p className="mt-1">{item.location}</p>
                  </div>
                </div>

                <ul className="mt-5 space-y-3">
                  {item.points.map((pt) => (
                    <li key={pt} className="flex gap-3 text-sm leading-relaxed text-slate-700">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-accent" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>

                {item.stack && (
                  <div className="mt-6 border-t border-line pt-4">
                    <p className="text-[11px] font-bold uppercase tracking-widest text-slate-500 mb-2">
                      Production Stack & Tools
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {item.stack.map((st) => (
                        <span
                          key={st}
                          className="border border-ink/20 bg-ink/5 px-2.5 py-1 text-xs font-semibold uppercase tracking-wider text-ink"
                        >
                          {st}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function OperationsSection() {
  return (
    <section id="operations" className="scroll-mt-20 bg-paper py-24">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <SectionHeading
            index="04"
            eyebrow="Client Advocacy"
            title="Customer Operations & Service Delivery"
            subtitle="Translating structured communication, empathy, and operational rigor into measurable customer satisfaction."
          />
        </Reveal>

        <div className="grid gap-8 lg:grid-cols-2">
          {professionalExperience.map((p) => (
            <Reveal key={p.role}>
              <div className="border border-line bg-white p-7 sm:p-9 shadow-sm">
                <div className="flex items-center justify-between border-b border-line pb-3">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-accent">
                    {p.category}
                  </span>
                  <span className="font-mono text-xs text-slate-500">{p.period}</span>
                </div>
                <h3 className="mt-3 font-display text-2xl font-bold uppercase text-ink">{p.role}</h3>
                <p className="font-serif italic text-slate-600">{p.location}</p>

                <ul className="mt-4 space-y-2.5">
                  {p.points.map((point) => (
                    <li key={point} className="flex gap-2.5 text-xs sm:text-sm text-slate-700 leading-relaxed">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-accent" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}

          <Reveal delay={120}>
            <div className="flex h-full flex-col justify-between border border-line bg-ink p-7 sm:p-9 text-white">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-accent">
                  Empathetic Service Philosophy
                </p>
                <h4 className="mt-2 font-display text-3xl font-bold uppercase">
                  Helping & Communicating
                </h4>
                <p className="mt-4 text-sm leading-relaxed text-slate-300">
                  “Customer service isn't an afterthought — it's where systems meet human emotion. Every ticket, order status question, or verification delay is an opportunity to listen actively, eliminate friction, and build trust.”
                </p>
              </div>

              <div className="mt-6 border-t border-white/20 pt-4 flex items-center justify-between text-xs text-slate-400">
                <span>Structured feedback escalation</span>
                <span className="text-accent font-bold">100% User Respect</span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function ProjectsAndAcademics() {
  return (
    <section id="projects" className="scroll-mt-20 bg-white py-24">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <SectionHeading
            index="05"
            eyebrow="Academic Research"
            title="Academic & Technical Projects"
            subtitle="Capstone engineering, applied data science, and institutional organizational change research at Haramaya University."
          />
        </Reveal>

        <Reveal>
          <div className="overflow-hidden border border-line bg-white shadow-sm">
            <div className="hidden grid-cols-[1.1fr_1fr_1.9fr] bg-ink text-xs font-bold uppercase tracking-[0.15em] text-white md:grid">
              <div className="border-r border-white/20 px-6 py-3.5">Project / Work</div>
              <div className="border-r border-white/20 px-6 py-3.5">Focus & Metric</div>
              <div className="px-6 py-3.5">Description & Impact</div>
            </div>

            {projects.map((proj) => (
              <div
                key={proj.title}
                className="grid border-t border-line text-sm md:grid-cols-[1.1fr_1fr_1.9fr]"
              >
                <div className="border-b border-line p-6 md:border-b-0 md:border-r">
                  <h3 className="font-display text-xl font-bold uppercase text-ink">{proj.title}</h3>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {proj.tags.map((tag) => (
                      <span
                        key={tag}
                        className="bg-paper px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-slate-600"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="border-b border-line p-6 md:border-b-0 md:border-r">
                  <span className="font-semibold text-accent">{proj.focus}</span>
                  <p className="mt-1 text-xs text-slate-500 font-mono">{proj.metric}</p>
                </div>
                <div className="p-6 text-slate-700 leading-relaxed">{proj.description}</div>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Education Row */}
        <div className="mt-12">
          <h3 className="font-display text-2xl font-bold uppercase text-ink mb-4">
            Education & National Credentials
          </h3>
          <div className="overflow-hidden border border-line bg-white">
            <div className="hidden grid-cols-[1.3fr_1.5fr_0.9fr_0.8fr] bg-ink text-xs font-bold uppercase tracking-wider text-white sm:grid">
              <div className="border-r border-white/20 p-3">Qualification</div>
              <div className="border-r border-white/20 p-3">Institution</div>
              <div className="border-r border-white/20 p-3">Date</div>
              <div className="p-3">Result</div>
            </div>
            {education.map((e) => (
              <div
                key={e.qualification}
                className="grid grid-cols-1 sm:grid-cols-[1.3fr_1.5fr_0.9fr_0.8fr] border-t border-line text-sm"
              >
                <div className="border-b sm:border-b-0 sm:border-r border-line p-4 font-bold text-ink">
                  {e.qualification}
                </div>
                <div className="border-b sm:border-b-0 sm:border-r border-line p-4 text-slate-700">
                  {e.institution}
                </div>
                <div className="border-b sm:border-b-0 sm:border-r border-line p-4 text-slate-600">
                  {e.date}
                </div>
                <div className="p-4 font-bold text-accent">{e.result}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function CvDocumentSection() {
  const [page, setPage] = useState<"both" | "page1" | "page2">("both");

  return (
    <section id="cv-sheet" className="scroll-mt-20 border-y border-line bg-paper py-24">
      <div className="mx-auto max-w-5xl px-6">
        <Reveal>
          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs font-semibold text-accent">06</span>
                <span className="h-px w-8 bg-accent" />
                <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-slate-500">
                  Official Dossier
                </span>
              </div>
              <h2 className="mt-2 font-display text-4xl font-extrabold uppercase text-ink sm:text-5xl">
                Curriculum Vitae Sheet
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Official two-page layout matching the original CV structure, with portrait anchored at the top-right.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex rounded-xs border border-line bg-white p-1 text-xs font-bold uppercase">
                <button
                  type="button"
                  onClick={() => setPage("both")}
                  className={`px-3 py-1.5 transition ${
                    page === "both" ? "bg-ink text-white" : "text-slate-600 hover:text-ink"
                  }`}
                >
                  Full CV
                </button>
                <button
                  type="button"
                  onClick={() => setPage("page1")}
                  className={`px-3 py-1.5 transition ${
                    page === "page1" ? "bg-ink text-white" : "text-slate-600 hover:text-ink"
                  }`}
                >
                  Page 1
                </button>
                <button
                  type="button"
                  onClick={() => setPage("page2")}
                  className={`px-3 py-1.5 transition ${
                    page === "page2" ? "bg-ink text-white" : "text-slate-600 hover:text-ink"
                  }`}
                >
                  Page 2
                </button>
              </div>

              <button
                type="button"
                onClick={() => window.print()}
                className="rounded-xs border border-ink bg-white px-4 py-2 text-xs font-bold uppercase tracking-wider text-ink transition hover:bg-ink hover:text-white"
              >
                Print / Save PDF
              </button>
            </div>
          </div>
        </Reveal>

        <Reveal>
          <div className="relative mx-auto max-w-4xl border border-line bg-white p-7 sm:p-12 shadow-xl shadow-ink/5">
            {/* Page 1 */}
            {(page === "both" || page === "page1") && (
              <div className="space-y-6">
                {/* Header with picture exactly in top-right corner */}
                <div className="flex items-start justify-between gap-6">
                  <div className="flex-1">
                    <h1 className="font-display text-4xl font-extrabold uppercase tracking-tight text-ink sm:text-5xl">
                      {profile.name}
                    </h1>
                    <p className="mt-2 text-xs font-bold text-accent sm:text-sm">
                      {profile.headline}
                    </p>
                    <p className="text-xs font-semibold text-slate-700">
                      {profile.title}
                    </p>
                    <div className="mt-2 text-xs text-slate-600">
                      <p>{profile.location}</p>
                      <p className="mt-0.5">
                        Phone: {profile.phone} &nbsp;|&nbsp; Email: {profile.email}
                      </p>
                    </div>
                  </div>

                  {/* Top-Right Corner Picture */}
                  <div className="shrink-0 text-right">
                    <div className="inline-block border-2 border-ink bg-slate-100 p-0.5 shadow-sm">
                      <img
                        src={profile.portrait}
                        alt="Eleni Sisay Tilahun - Official CV Portrait"
                        className="h-28 w-22 sm:h-36 sm:w-28 object-cover object-top"
                      />
                    </div>
                  </div>
                </div>

                <div className="h-[2px] w-full bg-ink" />

                <div>
                  <h3 className="font-display text-sm font-bold uppercase tracking-wider text-ink">
                    Professional Summary
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-slate-700">
                    {profile.summary} {profile.objective}
                  </p>
                </div>

                <div>
                  <h3 className="font-display text-sm font-bold uppercase tracking-wider text-ink">
                    Education
                  </h3>
                  <div className="mt-2 overflow-hidden border border-line">
                    <div className="grid grid-cols-[1.3fr_1.5fr_0.9fr_0.8fr] bg-ink text-[11px] font-bold uppercase tracking-wider text-white">
                      <div className="border-r border-white/20 p-2">Qualification</div>
                      <div className="border-r border-white/20 p-2">Institution</div>
                      <div className="border-r border-white/20 p-2">Date</div>
                      <div className="p-2">Result</div>
                    </div>
                    {education.map((e) => (
                      <div
                        key={e.qualification}
                        className="grid grid-cols-[1.3fr_1.5fr_0.9fr_0.8fr] border-t border-line text-xs text-slate-700"
                      >
                        <div className="border-r border-line p-2 font-bold text-ink">{e.qualification}</div>
                        <div className="border-r border-line p-2">{e.institution}</div>
                        <div className="border-r border-line p-2">{e.date}</div>
                        <div className="p-2 font-semibold text-accent">{e.result}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-display text-sm font-bold uppercase tracking-wider text-ink">
                    Internship & Practical Experience
                  </h3>
                  <div className="mt-2 space-y-3.5 text-xs sm:text-sm">
                    {techExperience.map((exp) => (
                      <div key={exp.role} className="border-b border-line pb-3 last:border-b-0">
                        <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between">
                          <p className="font-bold text-ink">{exp.role}</p>
                          <span className="text-[11px] text-slate-500 italic">[{exp.period}]</span>
                        </div>
                        <p className="text-xs font-semibold text-accent">
                          {exp.organization} | {exp.location}
                        </p>
                        {exp.stack && (
                          <p className="mt-1 text-[11px] text-slate-500">
                            <span className="font-semibold text-ink">Stack:</span> {exp.stack.join(", ")}
                          </p>
                        )}
                        <ul className="mt-1.5 list-disc space-y-1 pl-4 text-slate-600 text-xs">
                          {exp.points.map((pt) => (
                            <li key={pt}>{pt}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-line pt-3 text-[10px] text-slate-400">
                  <span>Eleni Sisay Tilahun — Curriculum Vitae</span>
                  <span>Page 1 of 2</span>
                </div>
              </div>
            )}

            {page === "both" && <div className="my-8 border-t-2 border-dashed border-line" />}

            {/* Page 2 */}
            {(page === "both" || page === "page2") && (
              <div className="space-y-6">
                <div>
                  <h3 className="font-display text-sm font-bold uppercase tracking-wider text-ink">
                    Entrepreneurial & Project Experience
                  </h3>
                  <div className="mt-2 space-y-3 text-xs sm:text-sm">
                    {entrepreneurialExperience.map((ent) => (
                      <div key={ent.venture} className="border-b border-line pb-2.5 last:border-b-0">
                        <div className="flex justify-between items-baseline">
                          <p className="font-bold text-ink">
                            {ent.role} | <span className="text-accent">{ent.venture}</span>
                          </p>
                          <span className="text-[11px] text-slate-500 italic">{ent.period}</span>
                        </div>
                        <p className="text-[11px] text-slate-500">{ent.location}</p>
                        <ul className="mt-1 list-disc space-y-1 pl-4 text-slate-600 text-xs">
                          {ent.achievements.map((a) => (
                            <li key={a}>{a}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-display text-sm font-bold uppercase tracking-wider text-ink">
                    Professional Experience
                  </h3>
                  <div className="mt-2 text-xs sm:text-sm">
                    {professionalExperience.map((p) => (
                      <div key={p.role}>
                        <div className="flex justify-between items-baseline">
                          <p className="font-bold text-ink">{p.role}</p>
                          <span className="text-[11px] text-slate-500 italic">[{p.period}]</span>
                        </div>
                        <p className="text-xs text-accent font-semibold">{p.location}</p>
                        <ul className="mt-1 list-disc space-y-1 pl-4 text-slate-600 text-xs">
                          {p.points.map((pt) => (
                            <li key={pt}>{pt}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-display text-sm font-bold uppercase tracking-wider text-ink">
                    Academic & Technical Projects
                  </h3>
                  <div className="mt-2 overflow-hidden border border-line">
                    <div className="grid grid-cols-[1fr_1fr_1.8fr] bg-ink text-[11px] font-bold uppercase tracking-wider text-white">
                      <div className="border-r border-white/20 p-2">Project / Work</div>
                      <div className="border-r border-white/20 p-2">Focus Area</div>
                      <div className="p-2">Description & Impact</div>
                    </div>
                    {projects.map((proj) => (
                      <div
                        key={proj.title}
                        className="grid grid-cols-[1fr_1fr_1.8fr] border-t border-line text-xs text-slate-700"
                      >
                        <div className="border-r border-line p-2 font-bold text-ink">{proj.title}</div>
                        <div className="border-r border-line p-2 font-semibold text-accent">{proj.focus}</div>
                        <div className="p-2 leading-relaxed">{proj.description}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-display text-sm font-bold uppercase tracking-wider text-ink">
                    Core Competencies
                  </h3>
                  <div className="mt-2 overflow-hidden border border-line">
                    <div className="grid grid-cols-[0.9fr_2.1fr] bg-ink text-[11px] font-bold uppercase tracking-wider text-white">
                      <div className="border-r border-white/20 p-2">Domain</div>
                      <div className="p-2">Key Capabilities</div>
                    </div>
                    {competencies.map((comp) => (
                      <div
                        key={comp.domain}
                        className="grid grid-cols-[0.9fr_2.1fr] border-t border-line text-xs text-slate-700"
                      >
                        <div className="border-r border-line bg-paper p-2 font-bold text-ink">
                          {comp.domain}
                        </div>
                        <div className="p-2">{comp.items.join(", ")}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-display text-sm font-bold uppercase tracking-wider text-ink">
                    Languages
                  </h3>
                  <ul className="mt-1.5 list-disc space-y-1 pl-4 text-xs text-slate-700">
                    {languages.map((lang) => (
                      <li key={lang.language}>
                        <strong className="text-ink">{lang.language}:</strong> {lang.level}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="font-display text-sm font-bold uppercase tracking-wider text-ink">
                    Academic Referees
                  </h3>
                  <div className="mt-2 border-l-4 border-accent pl-4 space-y-1.5 text-xs text-slate-700">
                    {referees.map((ref) => (
                      <p key={ref.name}>
                        <strong className="text-ink">{ref.name}</strong> — {ref.role} &nbsp;|&nbsp;{" "}
                        <a href={`mailto:${ref.email}`} className="text-accent underline">
                          {ref.email}
                        </a>{" "}
                        &nbsp;|&nbsp; <span>{ref.phone}</span>
                      </p>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-line pt-3 text-[10px] text-slate-400">
                  <span>Eleni Sisay Tilahun — Curriculum Vitae</span>
                  <span>Page 2 of 2</span>
                </div>
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function TravelAndAmbitionSection() {
  return (
    <section id="aspirations" className="scroll-mt-20 bg-white py-24">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <SectionHeading
            index="07"
            eyebrow="Personal Dimension"
            title="Travel, Ambition & Human Connection"
            subtitle="The curiosity, warmth, and global perspective that fuel my work."
          />
        </Reveal>

        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] items-start">
          <Reveal>
            <div className="space-y-6">
              <blockquote className="border-l-4 border-accent pl-6 font-serif text-2xl italic leading-relaxed text-ink">
                {travelAndAspirations.quote}
              </blockquote>

              <p className="text-base leading-relaxed text-slate-700">
                I am naturally ambitious — not just to build efficient software or scale an artisanal startup, but to become a leader who brings diverse people together. Traveling teaches me humility and adaptability: learning how citizens, small business owners, and communities experience the world differently.
              </p>

              <p className="text-base leading-relaxed text-slate-700">
                In every project, my greatest joy is communicating with clarity, mentoring peers, and helping someone solve a problem they thought was impossible.
              </p>

              {/* Languages Box */}
              <div className="mt-8 border border-line bg-paper p-6">
                <p className="text-xs font-bold uppercase tracking-widest text-accent">
                  Language Agility
                </p>
                <div className="mt-3 grid gap-4 sm:grid-cols-2">
                  {languages.map((l) => (
                    <div key={l.language} className="border border-line bg-white p-4">
                      <p className="font-display text-xl font-bold text-ink">{l.language}</p>
                      <p className="text-xs text-slate-600 mt-1">{l.level}</p>
                      <div className="mt-2 flex gap-1">
                        {[1, 2, 3, 4, 5].map((dot) => (
                          <span
                            key={dot}
                            className={`h-2 w-2 rounded-full ${
                              dot <= l.dots ? "bg-accent" : "bg-line"
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="grid gap-4 sm:grid-cols-2">
              {travelAndAspirations.interests.map((item) => (
                <div
                  key={item.title}
                  className="flex flex-col justify-between border border-line bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-accent hover:shadow-md"
                >
                  <div>
                    <span className="flex h-10 w-10 items-center justify-center bg-accent-soft text-lg text-accent">
                      {item.icon}
                    </span>
                    <h4 className="mt-4 font-display text-lg font-bold uppercase leading-snug text-ink">
                      {item.title}
                    </h4>
                    <p className="mt-2 text-xs text-slate-600 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = data.get("name") as string;
    const email = data.get("email") as string;
    const topic = data.get("topic") as string;
    const message = data.get("message") as string;

    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(
      `[Portfolio / Dossier Enquiry] ${topic} from ${name}`
    )}&body=${encodeURIComponent(`${message}\n\nFrom: ${name} (${email})\nTopic: ${topic}`)}`;

    setSent(true);
    e.currentTarget.reset();
  };

  const inputClass =
    "w-full border border-white/20 bg-white/10 px-4 py-3 text-sm text-white placeholder-white/40 outline-none transition focus:border-accent focus:bg-white/15";

  return (
    <section id="contact" className="scroll-mt-20 bg-ink py-24 text-white">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <div className="mb-12">
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs font-semibold text-accent">08</span>
              <span className="h-px w-8 bg-accent" />
              <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-slate-300">
                Direct Dialogue
              </span>
            </div>
            <h2 className="mt-3 font-display text-4xl font-extrabold uppercase text-white sm:text-5xl">
              Let's Connect & Collaborate
            </h2>
            <p className="mt-2 text-slate-300 max-w-xl">
              Always eager to discuss technical roles, startup opportunities, Dubai Business Associates 2027, or creative collaborations.
            </p>
            <div className="mt-4 h-[2px] w-full bg-white/20" />
          </div>
        </Reveal>

        <div className="grid gap-12 lg:grid-cols-2">
          <Reveal>
            <p className="text-base text-slate-300 leading-relaxed max-w-md">
              Whether you are reaching out regarding GovTech engineering, operational workflows, venture discussions, or simply to exchange ideas over coffee in Addis Ababa or globally — my inbox is open.
            </p>

            <div className="mt-8 space-y-4">
              <a
                href={`mailto:${profile.email}`}
                className="flex items-center gap-4 text-white transition hover:text-accent"
              >
                <span className="flex h-11 w-11 items-center justify-center border border-white/20 text-accent font-bold">
                  ✉
                </span>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
                    Direct Email
                  </p>
                  <p className="text-sm font-semibold">{profile.email}</p>
                </div>
              </a>

              <a
                href={`tel:${profile.phone.replace(/\s/g, "")}`}
                className="flex items-center gap-4 text-white transition hover:text-accent"
              >
                <span className="flex h-11 w-11 items-center justify-center border border-white/20 text-accent font-bold">
                  ☎
                </span>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
                    Telephone
                  </p>
                  <p className="text-sm font-semibold">{profile.phone}</p>
                </div>
              </a>

              <div className="flex items-center gap-4 text-white">
                <span className="flex h-11 w-11 items-center justify-center border border-white/20 text-accent font-bold">
                  ⌖
                </span>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
                    Location Base
                  </p>
                  <p className="text-sm font-semibold">{profile.location}</p>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <form onSubmit={handleSubmit} className="space-y-4 border border-white/15 p-7 sm:p-8">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-1.5 block text-xs font-bold uppercase text-slate-300">
                    Your Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    required
                    placeholder="e.g. Sarah Jenkins"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="email" className="mb-1.5 block text-xs font-bold uppercase text-slate-300">
                    Your Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="you@company.com"
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="topic" className="mb-1.5 block text-xs font-bold uppercase text-slate-300">
                  Subject / Topic
                </label>
                <select id="topic" name="topic" className={inputClass} defaultValue="General Collaboration">
                  <option className="bg-ink text-white" value="GovTech & Frontend Engineering">
                    GovTech & Frontend Engineering
                  </option>
                  <option className="bg-ink text-white" value="Venture / Startup Opportunity">
                    Venture / Startup Opportunity
                  </option>
                  <option className="bg-ink text-white" value="Dubai Business Associates 2027">
                    Dubai Business Associates 2027
                  </option>
                  <option className="bg-ink text-white" value="Operations & Service Design">
                    Operations & Service Design
                  </option>
                  <option className="bg-ink text-white" value="General Collaboration">
                    General Collaboration
                  </option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="mb-1.5 block text-xs font-bold uppercase text-slate-300">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  required
                  placeholder="Tell me about your project, team, or idea..."
                  className={inputClass}
                />
              </div>

              <button
                type="submit"
                className="w-full bg-accent py-3.5 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-accent-hover"
              >
                Send Message Directly
              </button>

              {sent && (
                <p className="text-center text-xs text-accent-soft">
                  Thank you! Your email client should open with your message pre-filled.
                </p>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-ink-deep py-10 text-slate-400 no-print">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-6 text-xs sm:flex-row sm:items-center">
        <div>
          <p className="font-display text-lg font-bold uppercase tracking-wide text-white">
            Eleni Sisay Tilahun
          </p>
          <p className="text-slate-400 mt-0.5">
            Information Science Graduate · Founder · GovTech Frontend Builder · Addis Ababa, Ethiopia
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6">
          <a href="#top" className="hover:text-accent font-semibold">
            Back to top ↑
          </a>
          <a href={`mailto:${profile.email}`} className="hover:text-accent font-semibold">
            {profile.email}
          </a>
          <span>© {new Date().getFullYear()}</span>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-white font-sans text-slate-800 antialiased">
      <Navbar />
      <main>
        <Hero />
        <AmbitionBanner />
        <ProfileSection />
        <EntrepreneurshipSection />
        <TechnicalGovTechSection />
        <OperationsSection />
        <ProjectsAndAcademics />
        <CvDocumentSection />
        <TravelAndAmbitionSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
