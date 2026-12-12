import { useState } from "react";

type Milestone = {
  id: string;
  label: string;
  title: string;
  body: string;
  points: string[];
};

const MILESTONES: [Milestone, ...Milestone[]] = [
  {
    id: "web",
    label: "Web & ICT Foundations",
    title: "Building pages that work everywhere",
    body: "I am writing my first web pages with HTML5 and CSS3 and adding small JavaScript touches. I practise layouts that stay readable on a phone as well as a laptop, and I keep my work organised with Git.",
    points: [
      "HTML5 & CSS3 page layouts",
      "Basic JavaScript for small interactions",
      "Responsive design for phone screens",
    ],
  },
  {
    id: "programming",
    label: "Programming Basics",
    title: "Learning the building blocks of code",
    body: "My coursework has me writing console programs in C++ and Python. I am practising the fundamentals — variables, conditions, loops and functions — and learning to debug a program step by step.",
    points: [
      "C++ and Python syntax",
      "Variables, conditions, loops and functions",
      "A console calculator built for coursework",
    ],
  },
  {
    id: "security",
    label: "Cyber Security Mindset",
    title: "Understanding systems before protecting them",
    body: "Alongside my core courses I am learning networking fundamentals and Linux basics, plus the everyday habits that keep systems safe: strong passwords, timely updates, and asking how a system could be misused before it is built.",
    points: [
      "Networking fundamentals",
      "Linux basics on the command line",
      "Safe computing habits and careful thinking",
    ],
  },
];

export function LearningJourney() {
  const [activeId, setActiveId] = useState(MILESTONES[0].id);
  const active = MILESTONES.find((m) => m.id === activeId) ?? MILESTONES[0];

  return (
    <div className="mt-8 rounded-xl border border-border bg-card p-6 transition-colors sm:p-8">
      <h3 className="text-lg font-semibold text-card-foreground">Semester 1 Learning Journey</h3>
      <p className="mt-1 text-sm text-muted-foreground">
        Tap a milestone to see what I am learning and practising this semester.
      </p>

      <div
        role="tablist"
        aria-label="Semester 1 learning milestones"
        className="mt-6 grid gap-3 sm:grid-cols-3"
      >
        {MILESTONES.map((m, i) => {
          const selected = m.id === activeId;
          return (
            <button
              key={m.id}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setActiveId(m.id)}
              className={
                "grid min-w-0 grid-cols-[auto_minmax(0,1fr)] items-center gap-3 rounded-lg border px-4 py-3 text-left text-sm transition-colors " +
                (selected
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-background text-muted-foreground hover:border-primary hover:text-foreground")
              }
            >
              <span
                className={
                  "grid size-6 shrink-0 place-items-center rounded-full font-mono text-xs " +
                  (selected ? "bg-primary-foreground/20" : "bg-secondary text-secondary-foreground")
                }
              >
                {i + 1}
              </span>
              <span className="min-w-0 font-medium">{m.label}</span>
            </button>
          );
        })}
      </div>

      <div
        key={active.id}
        role="tabpanel"
        className="mt-6 animate-in fade-in slide-in-from-bottom-2 rounded-lg border border-border bg-background p-5 duration-300"
      >
        <h4 className="font-semibold text-primary">{active.title}</h4>
        <p className="mt-2 leading-relaxed text-muted-foreground">{active.body}</p>
        <ul className="mt-4 space-y-2 text-sm">
          {active.points.map((p) => (
            <li key={p} className="flex min-w-0 items-start gap-2">
              <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-leaf" />
              <span className="min-w-0 text-foreground">{p}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
