import { useEffect, useRef, useState } from "react";

const PROMPT = "abiha@air-uni:~$";
const OUTPUTS: Record<string, string[]> = {
  whoami: ["Syeda Abiha Fatima", "BS Cyber Security student — First Semester"],
  education: ["BS Cyber Security (First Semester)", "Air University, Islamabad — National Cyber Security Academy"],
  skills: ["Currently learning:", "HTML5 · CSS3 · Basic JavaScript · Git & GitHub · C++ · Python"],
  goals: [
    "• Build strong foundations in networking and Linux",
    "• Learn secure web development practices",
    "• Grow toward ethical hacking and network security",
  ],
};
const COMMANDS = ["whoami", "education", "skills", "goals", "clear"];
const HELP = "Command not found. Try: whoami, education, skills, goals, clear";

type Line = { cmd: string; out: string[] };

export function CyberTerminal() {
  const [lines, setLines] = useState<Line[]>([{ cmd: "whoami", out: OUTPUTS["whoami"] ?? [] }]);
  const [input, setInput] = useState("");
  const bodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = bodyRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [lines]);

  const run = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    if (cmd === "clear") return setLines([]);
    if (!cmd) return;
    setLines((l) => [...l, { cmd: raw.trim().slice(0, 60), out: OUTPUTS[cmd] ?? [HELP] }]);
  };

  return (
    <div className="mt-12 overflow-hidden rounded-xl border border-terminal-border bg-terminal font-mono text-sm text-terminal-foreground shadow-lg">
      <div className="flex items-center gap-2 border-b border-terminal-border px-4 py-2.5">
        <span className="size-3 rounded-full bg-destructive" />
        <span className="size-3 rounded-full bg-chart-4" />
        <span className="size-3 rounded-full bg-chart-2" />
        <span className="ml-2 truncate text-xs text-terminal-muted">mini-cyber-terminal</span>
      </div>
      <div ref={bodyRef} className="h-56 overflow-y-auto px-4 py-3 break-words" aria-live="polite">
        {lines.map((l, i) => (
          <div key={i} className="mb-2">
            <p><span className="text-terminal-prompt">{PROMPT}</span> {l.cmd}</p>
            {l.out.map((o, j) => <p key={j} className="text-terminal-muted">{o}</p>)}
          </div>
        ))}
      </div>
      <div className="flex flex-wrap gap-2 border-t border-terminal-border px-4 pt-3">
        {COMMANDS.map((c) => (
          <button key={c} type="button" onClick={() => run(c)} className="rounded border border-terminal-border px-2.5 py-1 text-xs text-terminal-prompt transition-colors hover:bg-terminal-border">
            {c}
          </button>
        ))}
      </div>
      <form onSubmit={(e) => { e.preventDefault(); run(input); setInput(""); }} className="flex min-w-0 items-center gap-2 px-4 py-3">
        <label htmlFor="term-input" className="shrink-0 text-terminal-prompt">{PROMPT}</label>
        <input id="term-input" value={input} maxLength={60} onChange={(e) => setInput(e.target.value)} autoComplete="off" spellCheck={false} placeholder="type a command…" className="min-w-0 flex-1 bg-transparent text-terminal-foreground outline-hidden placeholder:text-terminal-muted" />
      </form>
    </div>
  );
}
