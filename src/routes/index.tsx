import { createFileRoute } from "@tanstack/react-router";
import { Check, Copy } from "lucide-react";
import { useState } from "react";
import { LearningJourney } from "@/components/LearningJourney";
import { ThemeToggle } from "@/components/ThemeToggle";

const TITLE = "Syeda Abiha Fatima — BS Cyber Security Student";
const DESC = "Portfolio of Syeda Abiha Fatima, first-semester BS Cyber Security student at Air University, Islamabad.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const NAV = [
  ["home", "Home"],
  ["about", "About"],
  ["education", "Education"],
  ["skills", "Skills"],
  ["projects", "Projects"],
  ["contact", "Contact"],
] as const;

const FILTERS = ["All", "Web", "Programming", "Tools"] as const;
type Filter = (typeof FILTERS)[number];

const SKILLS: { name: string; category: Exclude<Filter, "All"> }[] = [
  { name: "HTML5", category: "Web" },
  { name: "CSS3", category: "Web" },
  { name: "Basic JavaScript", category: "Web" },
  { name: "C++", category: "Programming" },
  { name: "Python", category: "Programming" },
  { name: "Git & GitHub", category: "Tools" },
  { name: "Linux Basics", category: "Tools" },
  { name: "Networking Fundamentals", category: "Tools" },
];

const INTERESTS = ["Network Security", "Linux", "Web Development", "Ethical Hacking"];
const PROJECTS = [
  {
    title: "Personal Portfolio Website",
    desc: "A responsive portfolio built with HTML, CSS, JavaScript and AI-assisted development, published online via GitHub.",
    tags: ["HTML", "CSS", "JavaScript", "GitHub"],
  },
  {
    title: "Basic Calculator — Programming Lab Task",
    desc: "A console-based calculator program written for my first-semester programming coursework.",
    tags: ["C++", "Python", "Coursework"],
  },
];

// Replace with the real GitHub profile and email.
const GITHUB = "https://github.com/";
const EMAIL = "your.email@example.com";

function SectionTitle({ tag, title }: { tag: string; title: string }) {
  return (
    <div className="mb-10">
      <p className="font-mono text-sm text-primary">// {tag}</p>
      <h2 className="mt-2 text-3xl font-bold sm:text-4xl">{title}</h2>
    </div>
  );
}

export function Index() {
  const [open, setOpen] = useState(false);
  const [filter, setFilter] = useState<Filter>("All");
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState({ name: "", message: "" });

  const shown = SKILLS.filter((s) => filter === "All" || s.category === filter);

  const send = (e: React.FormEvent) => {
    e.preventDefault();
    const name = form.name.trim().slice(0, 100);
    const msg = form.message.trim().slice(0, 1000);
    if (!name || !msg) return;
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent("Portfolio message from " + name)}&body=${encodeURIComponent(msg)}`;
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = EMAIL;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-background/85 backdrop-blur-md">
        <nav className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 py-3.5">
          <a href="#home" className="shrink-0 font-mono font-semibold text-primary">&lt;SAF /&gt;</a>
          <ul className="hidden items-center gap-4 text-sm md:flex lg:gap-6">
            {NAV.map(([id, label]) => (
              <li key={id} className="min-w-0">
                <a href={`#${id}`} className="whitespace-nowrap text-muted-foreground transition-colors hover:text-primary">{label}</a>
              </li>
            ))}
          </ul>
          <div className="flex shrink-0 items-center gap-2">
            <ThemeToggle />
            <button
              className="rounded-md border border-border px-3 py-1.5 text-sm md:hidden"
              aria-expanded={open}
              aria-label="Toggle menu"
              onClick={() => setOpen(!open)}
            >
              {open ? "Close" : "Menu"}
            </button>
          </div>
        </nav>
        {open && (
          <ul className="border-t border-border px-5 py-3 md:hidden">
            {NAV.map(([id, label]) => (
              <li key={id}>
                <a href={`#${id}`} onClick={() => setOpen(false)} className="block py-2 text-muted-foreground hover:text-primary">{label}</a>
              </li>
            ))}
          </ul>
        )}
      </header>

      <main className="mx-auto max-w-6xl px-5">
        <section id="home" className="flex min-h-screen flex-col justify-center pt-20">
          <p className="font-mono text-primary">Hello, I'm</p>
          <h1 className="mt-3 text-5xl font-bold tracking-tight sm:text-7xl">Syeda Abiha Fatima</h1>
          <p className="mt-4 text-xl text-muted-foreground sm:text-2xl">BS Cyber Security Student</p>
          <p className="mt-6 max-w-2xl leading-relaxed text-muted-foreground">
            Welcome to my portfolio! I'm in my first semester at Air University, Islamabad, learning how systems, networks and the web work — and how to keep them secure.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="rounded-md bg-primary px-5 py-2.5 font-medium text-primary-foreground transition-opacity hover:opacity-90">View Projects</a>
            <a href="#contact" className="rounded-md border border-primary px-5 py-2.5 font-medium text-primary transition-colors hover:bg-primary/10">Contact Me</a>
          </div>
        </section>

        <section id="about" className="py-20">
          <SectionTitle tag="about" title="About Me" />
          <div className="grid gap-10 md:grid-cols-[2fr_1fr]">
            <p className="leading-relaxed text-muted-foreground">
              I am a first-semester BS Cyber Security student at Air University, Islamabad. I am especially interested in understanding how networks and operating systems like Linux can be protected against attacks. Alongside security, I enjoy learning web technologies and building small projects to practise what I learn.
            </p>
            <div>
              <h3 className="mb-3 font-semibold">Interests</h3>
              <ul className="flex flex-wrap gap-2">
                {INTERESTS.map((i) => <li key={i} className="rounded-full bg-secondary px-3 py-1 text-sm text-secondary-foreground">{i}</li>)}
              </ul>
            </div>
          </div>
        </section>

        <section id="education" className="py-20">
          <SectionTitle tag="education" title="Education" />
          <div className="rounded-xl border border-border bg-card p-6 transition-colors sm:p-8">
            <p className="font-mono text-sm text-primary">Currently enrolled · First Semester</p>
            <h3 className="mt-2 text-xl font-semibold">BS Cyber Security</h3>
            <p className="mt-1 text-muted-foreground">Air University, Islamabad — National Cyber Security Academy</p>
          </div>
          <LearningJourney />
        </section>

        <section id="skills" className="py-20">
          <SectionTitle tag="skills" title="Technical Skills" />
          <p className="mb-6 text-muted-foreground">Foundational skills I am currently learning:</p>
          <div className="mb-6 flex flex-wrap gap-2">
            {FILTERS.map((f) => (
              <button
                key={f}
                type="button"
                aria-pressed={filter === f}
                onClick={() => setFilter(f)}
                className={
                  "rounded-full border px-4 py-1.5 text-sm transition-colors " +
                  (filter === f
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-card text-muted-foreground hover:border-primary hover:text-foreground")
                }
              >
                {f}
              </button>
            ))}
          </div>
          <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {shown.map((s) => (
              <li key={s.name} className="animate-in fade-in rounded-lg border border-border bg-card px-4 py-4 text-center font-medium transition-colors hover:border-primary">{s.name}</li>
            ))}
          </ul>
        </section>

        <section id="projects" className="py-20">
          <SectionTitle tag="projects" title="Projects" />
          <div className="grid gap-6 md:grid-cols-2">
            {PROJECTS.map((p) => (
              <article key={p.title} className="flex flex-col rounded-xl border border-border bg-card p-6 transition-all hover:-translate-y-1 hover:border-primary hover:shadow-lift">
                <h3 className="text-lg font-semibold">{p.title}</h3>
                <p className="mt-3 flex-1 leading-relaxed text-muted-foreground">{p.desc}</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {p.tags.map((t) => <li key={t} className="rounded bg-leaf px-2 py-0.5 font-mono text-xs text-leaf-foreground">{t}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" className="py-20">
          <SectionTitle tag="contact" title="Get in Touch" />
          <div className="grid gap-10 md:grid-cols-2">
            <div className="space-y-4 text-muted-foreground">
              <p>Have a question or want to connect? Send me a message or find me on GitHub.</p>
              <p>Email: <a href={`mailto:${EMAIL}`} className="text-primary hover:underline">{EMAIL}</a></p>
              <p>GitHub: <a href={GITHUB} target="_blank" rel="noreferrer" className="text-primary hover:underline">github.com</a></p>
              <div className="relative inline-flex pt-2">
                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex items-center gap-2 rounded-md border border-primary px-4 py-2 text-sm font-medium text-primary transition-colors hover:bg-primary/10"
                >
                  {copied ? <Check className="size-4" aria-hidden /> : <Copy className="size-4" aria-hidden />}
                  Copy Email
                </button>
                {copied && (
                  <span
                    role="status"
                    className="absolute -bottom-10 left-0 animate-in fade-in slide-in-from-top-1 rounded-md bg-primary px-2.5 py-1 text-xs font-medium text-primary-foreground shadow-lift"
                  >
                    Copied!
                  </span>
                )}
              </div>
            </div>
            <form onSubmit={send} className="space-y-4">
              <label className="block text-sm">Name
                <input required maxLength={100} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="mt-1 w-full rounded-md border border-input bg-card px-3 py-2 outline-hidden transition-colors focus:border-primary" />
              </label>
              <label className="block text-sm">Message
                <textarea required maxLength={1000} rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="mt-1 w-full rounded-md border border-input bg-card px-3 py-2 outline-hidden transition-colors focus:border-primary" />
              </label>
              <button type="submit" className="rounded-md bg-primary px-5 py-2.5 font-medium text-primary-foreground hover:opacity-90">Send Message</button>
            </form>
          </div>
        </section>
      </main>

      <footer className="border-t border-border py-6 text-center text-sm text-muted-foreground">© Syeda Abiha Fatima · BS Cyber Security, Air University</footer>
    </div>
  );
}
