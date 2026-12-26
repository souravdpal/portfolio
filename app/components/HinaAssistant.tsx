"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { FaEnvelope, FaGithub, FaInstagram, FaLinkedinIn } from "react-icons/fa6";
import { SiFiverr } from "react-icons/si";
import { ArrowUp, Check, Copy, ExternalLink, Mic, Square, X } from "lucide-react";
import { PROJECTS } from "./projects";
import { DioneAvatar } from "./DioneAvatar";

/* ---------- types ---------- */
type HinaAction =
  | { type: "scroll" | "redirect" | "highlight"; target: string }
  | { type: "links"; items: { label: string; url: string; icon: string }[] };
type OrbState = "idle" | "listening" | "thinking" | "speaking";
type Corner = "tl" | "tr" | "bl" | "br";
type Answer = { question: string; text: string; action?: HinaAction; followUps: string[] };
type Hint = { section: string; text: string; question: string };
type ChatMsg = { role: "user" | "assistant"; content: string };
type SRInstance = {
  lang: string;
  interimResults: boolean;
  onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onend: (() => void) | null;
  onerror: (() => void) | null;
  start(): void;
  stop(): void;
};
type SRConstructor = new () => SRInstance;

/* ---------- content ---------- */
const STARTER_PROMPTS = [
  "What projects has Sourav built?",
  "How can I hire him?",
  "Show me his Fiverr",
  "Give me a tour",
];

const HINTS: Record<string, Hint> = {
  work: { section: "work", text: "Want a quick project tour?", question: "What projects has Sourav built?" },
  services: { section: "services", text: "Looking for a particular skill?", question: "What services does Sourav offer?" },
  about: { section: "about", text: "Want to know more about Sourav?", question: "Tell me about Sourav." },
  contact: { section: "contact", text: "Ready to talk through a project?", question: "How can I hire Sourav?" },
  project: { section: "project", text: "Want to explore another project?", question: "What other projects has Sourav built?" },
};

const TOUR = [
  { id: "work", text: "Take a look at Icart, Dione, and Aiova: three different approaches to useful software." },
  { id: "services", text: "He builds full-stack web apps, backend APIs, and AI and automation integrations." },
  { id: "about", text: "Sourav is a full-stack developer based in Delhi, India." },
  { id: "contact", text: "Share a short project description here and he will reply to discuss scope." },
];

const ICONS: Record<string, React.ComponentType<{ size?: number }>> = {
  email: FaEnvelope,
  fiverr: SiFiverr,
  github: FaGithub,
  instagram: FaInstagram,
  linkedin: FaLinkedinIn,
  website: ExternalLink,
};

const ROUTE_LABELS: Record<string, string> = {
  "/": "Home",
  "/hina": "Dione",
  "/work": "Work",
  "/projects": "Projects",
  "/services": "Services",
  "/about": "About",
  "/contact": "Contact",
};

const slugify = (title: string) =>
  title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const wait = (ms: number) => new Promise<void>((resolve) => window.setTimeout(resolve, ms));

function sectionIdForRoute(route: string) {
  if (route.startsWith("/projects/")) return "project-overview";
  if (route === "/projects" || route === "/work") return "work";
  if (route === "/services") return "services";
  if (route === "/about") return "about";
  if (route === "/contact") return "contact";
  if (route === "/hina") return "hina-intro";
  return undefined;
}

function projectNameForRoute(route: string) {
  return PROJECTS.find((p) => `/projects/${slugify(p.title)}` === route)?.title;
}

function followUpsFor(action: HinaAction | undefined, question: string) {
  let list: string[];
  if (action?.type === "links") list = ["How can I hire him?", "What projects has Sourav built?", "Give me a tour"];
  else if (action && (action.target === "/projects" || action.target === "/work"))
    list = ["Tell me about Icart", "Show me his Fiverr", "What technologies does he use?"];
  else if (action?.target === "/contact") list = ["Show me his Fiverr", "What services does he offer?"];
  else list = ["What projects has Sourav built?", "How can I hire him?", "Give me a tour"];
  return list.filter((q) => q.toLowerCase() !== question.toLowerCase()).slice(0, 3);
}

function focusSection(id: string | undefined, reduced: boolean) {
  const el = id ? document.getElementById(id) : null;
  if (!el) return;
  el.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "center" });
  el.classList.add("hx-spotlight");
  window.setTimeout(() => el.classList.remove("hx-spotlight"), 1800);
}

/* ---------- intro section for /hina ---------- */
export function HinaIntro() {
  return (
    <section id="hina-intro" className="hx-intro" data-hina-section="hina">
      <div className="hx-intro-orb"><DioneAvatar size={76} /></div>
      <div>
        <p className="eyebrow">Made by Sourav</p>
        <h2>I&apos;m <span>Dione</span>.</h2>
        <p>
          Sourav made me to help you get to know his work. Ask me about a project, a skill,
          or whatever you&apos;re curious about. I&apos;ll keep it straight and point you to the good stuff.
          <span className="hx-shortcut-note">I&apos;m around the site too: press <kbd>/</kbd> or <kbd>Ctrl</kbd> + <kbd>K</kbd>.</span>
        </p>
      </div>
    </section>
  );
}

/* ---------- main assistant ---------- */
export function HinaAssistant() {
  const router = useRouter();
  const pathname = usePathname();

  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const [orbState, setOrbState] = useState<OrbState>("idle");
  const [promptIndex, setPromptIndex] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [answer, setAnswer] = useState<Answer | null>(null);
  const [hint, setHint] = useState<Hint | null>(null);
  const [trail, setTrail] = useState("");
  const [corner, setCorner] = useState<Corner>("tr");
  const [offset, setOffset] = useState<{ x: number; y: number } | null>(null);
  const [hovering, setHovering] = useState(false);
  const [tour, setTour] = useState<{ step: number; total: number } | null>(null);
  const [voiceSupported, setVoiceSupported] = useState(false);
  const [listening, setListening] = useState(false);
  const [copied, setCopied] = useState(false);

  const inputRef = useRef<HTMLInputElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<{ sx: number; sy: number; moved: boolean } | null>(null);
  const seenSections = useRef(new Set<string>());
  const currentSection = useRef<string>("");
  const pendingRoute = useRef<string | null>(null);
  const history = useRef<ChatMsg[]>([]);
  const asked = useRef<string[]>([]);
  const askedCursor = useRef(-1);
  const abortRef = useRef<AbortController | null>(null);
  const tourToken = useRef(0);
  const recognizer = useRef<SRInstance | null>(null);
  const reducedRef = useRef(false);

  /* preferences + persisted corner + voice support */
  useEffect(() => {
    const pref = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => { setReducedMotion(pref.matches); reducedRef.current = pref.matches; };
    update();
    pref.addEventListener("change", update);
    try {
      const saved = localStorage.getItem("hina-corner") as Corner | null;
      if (saved && ["tl", "tr", "bl", "br"].includes(saved)) setCorner(saved);
    } catch { /* storage unavailable */ }
    const w = window as unknown as { SpeechRecognition?: SRConstructor; webkitSpeechRecognition?: SRConstructor };
    setVoiceSupported(Boolean(w.SpeechRecognition || w.webkitSpeechRecognition));
    return () => pref.removeEventListener("change", update);
  }, []);

  /* rotating starter prompts */
  useEffect(() => {
    if (reducedMotion || !open) return;
    const t = window.setInterval(() => setPromptIndex((i) => (i + 1) % STARTER_PROMPTS.length), 4000);
    return () => window.clearInterval(t);
  }, [reducedMotion, open]);

  /* section awareness: contextual hints + current section for the API */
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const section = (entry.target as HTMLElement).dataset.hinaSection ?? "";
          currentSection.current = section;
          const s = HINTS[section];
          if (!s || seenSections.current.has(s.section)) return;
          seenSections.current.add(s.section);
          setHint(s);
        });
      },
      { threshold: 0.4 }
    );
    document.querySelectorAll<HTMLElement>("[data-hina-section]").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  /* hints auto-hide */
  useEffect(() => {
    if (!hint) return;
    const t = window.setTimeout(() => setHint(null), 9000);
    return () => window.clearTimeout(t);
  }, [hint]);

  /* focus bar when opened */
  useEffect(() => {
    if (open) window.setTimeout(() => inputRef.current?.focus(), 0);
  }, [open]);

  const closeAll = useCallback(() => {
    tourToken.current += 1;
    abortRef.current?.abort();
    setTour(null);
    setOpen(false);
    setAnswer(null);
    setTrail("");
    setSending(false);
    setOrbState("idle");
  }, []);

  /* keyboard: / and Ctrl+K open, Esc closes */
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const editing =
        target?.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target?.tagName ?? "");
      const combo = (event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k";
      if (combo || (event.key === "/" && !editing && !event.altKey && !event.ctrlKey && !event.metaKey)) {
        event.preventDefault();
        setOpen(true);
        window.setTimeout(() => inputRef.current?.focus(), 0);
      } else if (event.key === "Escape") {
        closeAll();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [closeAll]);

  /* auto-dismiss answer after inactivity (paused on hover/focus, never during tour) */
  useEffect(() => {
    if (!answer || sending || hovering || tour) return;
    const t = window.setTimeout(() => setAnswer(null), 32000);
    return () => window.clearTimeout(t);
  }, [answer, sending, hovering, tour]);

  /* continue navigation after the route actually changed */
  useEffect(() => {
    if (!pendingRoute.current || pendingRoute.current !== pathname) return;
    const route = pendingRoute.current;
    pendingRoute.current = null;
    const t = window.setTimeout(() => {
      focusSection(sectionIdForRoute(route), reducedRef.current);
      window.setTimeout(() => setTrail(""), 1400);
    }, 160);
    return () => window.clearTimeout(t);
  }, [pathname]);

  useEffect(
    () => () => {
      tourToken.current += 1;
      abortRef.current?.abort();
      recognizer.current?.stop();
    },
    []
  );

  /* ---------- actions ---------- */
  const beginNavigation = (action: HinaAction) => {
    if (action.type === "links") return;
    const target = action.target;
    const label = ROUTE_LABELS[target] ?? projectNameForRoute(target) ?? "portfolio";
    const same = pathname === target;
    setTrail(same ? `You’re already on ${label}  →  pointing it out` : `Searching portfolio  →  Opening ${label}`);
    setHint(null);
    if (!same) {
      pendingRoute.current = target;
      router.push(target);
      return;
    }
    window.setTimeout(() => {
      focusSection(target === "/contact" ? "contact-form" : sectionIdForRoute(target), reducedRef.current);
      window.setTimeout(() => setTrail(""), 1400);
    }, 0);
  };

  const startTour = async () => {
    tourToken.current += 1;
    const token = tourToken.current;
    setOpen(false);
    setHint(null);
    setOrbState("speaking");
    if (window.location.pathname !== "/") {
      router.push("/");
      await wait(800);
    }
    for (let i = 0; i < TOUR.length; i++) {
      if (token !== tourToken.current) return;
      setTour({ step: i + 1, total: TOUR.length });
      setAnswer({ question: "Guided tour", text: TOUR[i].text, followUps: [] });
      focusSection(TOUR[i].id, reducedRef.current);
      await wait(5200);
    }
    if (token !== tourToken.current) return;
    setTour(null);
    setOrbState("idle");
    setAnswer({
      question: "Guided tour",
      text: "That’s the tour. Ask me anything else about Sourav.",
      followUps: ["What projects has Sourav built?", "How can I hire him?"],
    });
  };

  const stopTour = () => {
    tourToken.current += 1;
    setTour(null);
    setOrbState("idle");
  };

  const sendQuestion = async (question: string) => {
    const text = question.trim();
    if (!text || sending) return;

    asked.current = [text, ...asked.current.filter((q) => q !== text)].slice(0, 20);
    askedCursor.current = -1;
    setInput("");
    setOpen(false);
    setTrail("");
    setHint(null);

    if (/^(give me a |take me on a |start a )?tour\b/i.test(text)) {
      void startTour();
      return;
    }
    tourToken.current += 1;
    setTour(null);

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setAnswer({ question: text, text: "", followUps: [] });
    setSending(true);
    setOrbState("thinking");

    const messages: ChatMsg[] = [...history.current.slice(-6), { role: "user", content: text }];
    let finalText = "";
    let finalAction: HinaAction | undefined;

    try {
      const response = await fetch("/api/hina", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          messages,
          context: { path: pathname, section: currentSection.current || null },
        }),
      });

      if (!response.ok || !response.body) {
        const data = await response.json().catch(() => ({}));
        throw new Error(data.error || "Dione is busy right now, please try again in a moment.");
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";

      const handleEvent = (raw: string) => {
        const line = raw.split(/\r?\n/).find((l) => l.startsWith("data:"));
        if (!line) return;
        try {
          const event = JSON.parse(line.slice(5).trim());
          if (event.type === "delta" && typeof event.text === "string") {
            finalText += event.text;
            setOrbState("speaking");
            setAnswer((c) => (c ? { ...c, text: c.text + event.text } : c));
          } else if (event.type === "replace" && typeof event.text === "string") {
            finalText = event.text;
            setAnswer((c) => (c ? { ...c, text: event.text, action: undefined } : c));
          } else if (event.type === "done") {
            finalAction = event.action as HinaAction | undefined;
            setAnswer((c) =>
              c ? { ...c, action: finalAction, followUps: followUpsFor(finalAction, text) } : c
            );
            if (finalAction && finalAction.type !== "links") beginNavigation(finalAction);
          }
        } catch { /* ignore malformed frames */ }
      };

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        const frames = buffer.split(/\r?\n\r?\n/);
        buffer = frames.pop() ?? "";
        frames.forEach(handleEvent);
      }
      buffer += decoder.decode();
      if (buffer.trim()) handleEvent(buffer);
      const turn: ChatMsg[] = [
        { role: "user", content: text },
        { role: "assistant", content: finalText },
      ];
      history.current = [...history.current, ...turn].slice(-8);

    } catch (error) {
      if ((error as Error)?.name === "AbortError") return;
      setAnswer((c) =>
        c
          ? {
            ...c,
            text: error instanceof Error && error.message ? error.message : "Dione is busy right now, please try again in a moment.",
            followUps: followUpsFor(undefined, text),
          }
          : c
      );
    } finally {
      if (abortRef.current === controller) {
        setSending(false);
        window.setTimeout(() => setOrbState("idle"), 900);
      }
    }
  };

  const toggleVoice = () => {
    if (listening) {
      recognizer.current?.stop();
      return;
    }
    const w = window as unknown as { SpeechRecognition?: SRConstructor; webkitSpeechRecognition?: SRConstructor };
    const SR = w.SpeechRecognition || w.webkitSpeechRecognition;
    if (!SR) return;
    const rec = new SR();
    rec.lang = "en-IN";
    rec.interimResults = false;
    rec.onresult = (e) => {
      const transcript = e.results[0]?.[0]?.transcript ?? "";
      if (transcript) void sendQuestion(transcript);
    };
    rec.onend = () => { setListening(false); setOrbState((s) => (s === "listening" ? "idle" : s)); };
    rec.onerror = () => setListening(false);
    recognizer.current = rec;
    setListening(true);
    setOrbState("listening");
    rec.start();
  };

  const copyAnswer = async () => {
    if (!answer?.text) return;
    try {
      await navigator.clipboard.writeText(answer.text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1400);
    } catch { /* clipboard blocked */ }
  };

  /* ---------- orb drag / click ---------- */
  const onPointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    dragRef.current = { sx: e.clientX, sy: e.clientY, moved: false };
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    const d = dragRef.current;
    if (!d) return;
    const dx = e.clientX - d.sx;
    const dy = e.clientY - d.sy;
    if (!d.moved && Math.hypot(dx, dy) < 6) return;
    d.moved = true;
    setOffset({ x: dx, y: dy });
  };
  const onPointerUp = () => {
    const d = dragRef.current;
    dragRef.current = null;
    if (!d) return;
    if (d.moved) {
      const r = wrapRef.current?.getBoundingClientRect();
      if (r) {
        const cx = r.left + r.width / 2;
        const cy = r.top + r.height / 2;
        const next = `${cy < window.innerHeight / 2 ? "t" : "b"}${cx < window.innerWidth / 2 ? "l" : "r"}` as Corner;
        setCorner(next);
        try { localStorage.setItem("hina-corner", next); } catch { /* ignore */ }
      }
      setOffset(null);
    } else {
      setOpen((o) => !o);
    }
  };

  const onInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowUp" && asked.current.length) {
      e.preventDefault();
      askedCursor.current = Math.min(askedCursor.current + 1, asked.current.length - 1);
      setInput(asked.current[askedCursor.current]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      askedCursor.current = Math.max(askedCursor.current - 1, -1);
      setInput(askedCursor.current === -1 ? "" : asked.current[askedCursor.current]);
    }
  };

  const stateLabel = tour ? "touring" : listening ? "listening" : orbState;

  return (
    <>
      {/* ORB (draggable, snaps to nearest corner) */}
      <div
        ref={wrapRef}
        className={`hx-orb-wrap hx-${corner} ${offset ? "hx-dragging" : ""}`}
        style={offset ? { transform: `translate(${offset.x}px, ${offset.y}px)` } : undefined}
      >
        {hint && !answer && !open && (
          <div className="hx-hint" role="status">
            <span>{hint.text}</span>
            <button type="button" className="hx-hint-ask" onClick={() => void sendQuestion(hint.question)}>
              Ask Dione
            </button>
            <button type="button" className="hx-icon-btn" onClick={() => setHint(null)} aria-label="Dismiss suggestion">
              <X size={12} />
            </button>
          </div>
        )}
        <button
          type="button"
          className={`hx-orb hx-orb--${orbState}`}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={() => { dragRef.current = null; setOffset(null); }}
          onClick={(e) => { if (e.detail === 0) setOpen((o) => !o); }}
          aria-label={`Dione is ${stateLabel}. Press to ask a question, or drag to move.`}
        >
          <DioneAvatar state={orbState === "thinking" ? "thinking" : orbState === "speaking" ? "speaking" : "idle"} size={62} />
        </button>
        <span className="hx-caption">DIONE <i /> {stateLabel}</span>
      </div>

      {/* ANSWER CARD (floating, never blocks the page) */}
      {answer && (
        <section
          className={`hx-card hx-card--${corner}`}
          aria-live="polite"
          onMouseEnter={() => setHovering(true)}
          onMouseLeave={() => setHovering(false)}
          onFocus={() => setHovering(true)}
          onBlur={() => setHovering(false)}
        >
          <header className="hx-card-head">
            <span className="hx-card-question">{answer.question}</span>
            <span className="hx-card-tools">
              {answer.text && !tour && (
                <button type="button" className="hx-icon-btn" onClick={copyAnswer} aria-label="Copy answer">
                  {copied ? <Check size={14} /> : <Copy size={14} />}
                </button>
              )}
              <button type="button" className="hx-icon-btn" onClick={closeAll} aria-label="Close Dione (Esc)">
                <X size={15} />
              </button>
            </span>
          </header>

          <div className="hx-card-answer">
            {answer.text ? <FormattedAnswer text={answer.text} /> : sending ? <ThinkingDots /> : null}
          </div>

          {trail && <p className="hx-trail" role="status">{trail}</p>}

          {tour && (
            <div className="hx-tour">
              <span>Step {tour.step} / {tour.total}</span>
              <button type="button" className="hx-text-btn" onClick={stopTour}>
                <Square size={11} /> Stop tour
              </button>
            </div>
          )}

          {answer.action && <GenerativeActions action={answer.action} onNavigate={beginNavigation} />}

          {answer.followUps.length > 0 && !sending && (
            <div className="hx-followups" aria-label="Suggested follow-ups">
              {answer.followUps.map((q) => (
                <button type="button" key={q} onClick={() => void sendQuestion(q)}>{q}</button>
              ))}
            </div>
          )}
        </section>
      )}

      {/* COMMAND BAR (appears on demand) */}
      {open && (
        <div
          className="hx-dock"
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget as Node) && !input.trim()) setOpen(false);
          }}
        >
          {!input && (
            <div className="hx-prompts" aria-label="Suggested questions">
              <span>Try asking</span>
              <div className="hx-prompt-window">
                {STARTER_PROMPTS.map((p, i) => (
                  <button
                    type="button"
                    key={p}
                    className={i === promptIndex ? "hx-prompt--active" : ""}
                    tabIndex={i === promptIndex ? 0 : -1}
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => void sendQuestion(p)}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>
          )}
          <form
            className="hx-bar"
            onSubmit={(e) => { e.preventDefault(); void sendQuestion(input); }}
          >
            <span className="hx-bar-dot" aria-hidden="true" />
            <input
              ref={inputRef}
              value={input}
              onChange={(e) => { setInput(e.target.value); setOrbState(e.target.value ? "listening" : "idle"); }}
              onKeyDown={onInputKeyDown}
              placeholder="Ask Dione about Sourav…"
              aria-label="Ask Dione about Sourav"
              disabled={sending}
            />
            <span className="hx-bar-keys" aria-hidden="true">↑ history · Esc close</span>
            {voiceSupported && (
              <button
                type="button"
                className={`hx-bar-btn hx-bar-btn--ghost ${listening ? "hx-bar-btn--live" : ""}`}
                onMouseDown={(e) => e.preventDefault()}
                onClick={toggleVoice}
                aria-label={listening ? "Stop voice input" : "Ask with your voice"}
              >
                <Mic size={16} />
              </button>
            )}
            <button type="submit" className="hx-bar-btn" aria-label="Send question" disabled={!input.trim() || sending}>
              <ArrowUp size={17} />
            </button>
          </form>
        </div>
      )}
    </>
  );
}

function ThinkingDots() {
  return (
    <span className="hx-dots" aria-label="Dione is thinking"><i /><i /><i /></span>
  );
}

function FormattedAnswer({ text }: { text: string }) {
  const fenced = /(```[\s\S]*?(?:```|$))/g;
  return <>{text.split(fenced).map((part, index) => {
    if (!part.startsWith("```")) return <FormattedText key={`text-${index}`} text={part} />;
    const body = part.slice(3);
    const lineBreak = body.indexOf("\n");
    const language = lineBreak < 0 ? "" : body.slice(0, lineBreak).trim();
    const code = (lineBreak < 0 ? body : body.slice(lineBreak + 1)).replace(/```\s*$/, "");
    return <CodeBlock key={`code-${index}`} language={language} code={code} />;
  })}</>;
}

function FormattedText({ text }: { text: string }) {
  const inlinePattern = /(\*\*[^*]+\*\*|__[^_]+__|`[^`]+`|\*[^*]+\*|_[^_]+_)/g;
  return <>{text.split(/\n/).map((line, lineIndex) => (
    <React.Fragment key={`line-${lineIndex}`}>
      {lineIndex > 0 && !/^\s*[-*]\s+/.test(line) && <br />}
      {(() => {
        const bullet = line.match(/^\s*[-*]\s+(.*)$/);
        const content = bullet ? bullet[1] : line;
        const formatted = content.split(inlinePattern).filter(Boolean).map((part, index) => {
          if ((part.startsWith("**") && part.endsWith("**")) || (part.startsWith("__") && part.endsWith("__")))
            return <strong key={`${lineIndex}-${index}`}>{part.slice(2, -2)}</strong>;
          if ((part.startsWith("*") && part.endsWith("*")) || (part.startsWith("_") && part.endsWith("_")))
            return <em key={`${lineIndex}-${index}`}>{part.slice(1, -1)}</em>;
          if (part.startsWith("`") && part.endsWith("`"))
            return <code key={`${lineIndex}-${index}`} className="hx-inline-code">{part.slice(1, -1)}</code>;
          return <React.Fragment key={`${lineIndex}-${index}`}>{part.replace(/\\([*_`])/g, "$1")}</React.Fragment>;
        });
        return bullet ? <span className="hx-answer-bullet">{formatted}</span> : formatted;
      })()}
    </React.Fragment>
  ))}</>;
}

function CodeBlock({ language, code }: { language: string; code: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="hx-code-block">
      <div className="hx-code-head">
        <span>{language || "Code"}</span>
        <button type="button" className="hx-code-copy" onClick={() => void copy()} aria-label="Copy code">
          {copied ? <Check size={13} /> : <Copy size={13} />}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <pre><code>{code}</code></pre>
    </div>
  );
}

function GenerativeActions({ action, onNavigate }: { action: HinaAction; onNavigate: (action: HinaAction) => void }) {
  if (action.type === "links") {
    return (
      <div className="hx-actions">
        {action.items.map((item) => {
          const Icon = ICONS[item.icon];
          const external = item.url.startsWith("http");
          return (
            <a
              key={`${item.label}-${item.url}`}
              className="hx-chip"
              href={item.url}
              target={external ? "_blank" : undefined}
              rel={external ? "noopener noreferrer" : undefined}
            >
              {Icon && <Icon size={15} aria-hidden="true" />}
              {item.label}
              <ExternalLink size={11} aria-hidden="true" />
            </a>
          );
        })}
      </div>
    );
  }

  if (action.target === "/projects" || action.target === "/work") {
    return (
      <div className="hx-projects" aria-label="Featured projects">
        {PROJECTS.slice(0, 4).map((p) => (
          <Link className="hx-project" href={`/projects/${slugify(p.title)}`} key={p.title}>
            <span><strong>{p.title}</strong><small>{p.status}</small></span>
            <ArrowUp size={13} />
          </Link>
        ))}
      </div>
    );
  }

  const dest = action.target;
  const label =
    dest === "/contact" ? "Start a project enquiry" :
      dest === "/services" ? "Explore services" :
        dest.startsWith("/projects/") ? "View project details" :
          dest === "/about" ? "More about Sourav" :
            "Open " + (ROUTE_LABELS[dest] ?? "page");

  return (
    <div className="hx-actions">
      <button type="button" className="hx-cta" onClick={() => onNavigate(action)}>{label}<ArrowUp size={14} /></button>
    </div>
  );
}
