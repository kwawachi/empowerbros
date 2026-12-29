"use client";
// components/home/NewsPanel.tsx
// Hero "In the news" panel: one verified Malawian news story at a time.
// Advances every 7 s with a thin progress bar; pauses on hover, on focus or with the Pause button.
// With reduced motion there is no auto-advance and no animation.
// Height: every story is also rendered as an invisible "ghost" in the same grid cell, so the box
// is as tall as the longest story at the current width and the controls never jump.
import { useCallback, useEffect, useRef, useState } from "react";
import type { NewsItem } from "@/lib/news";
import { CRISIS_LINES, telHref } from "@/lib/helplines";

const DUR = 7000;
const FADE = 450;
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** "2026-01-18" -> "18 Jan 2026" without time-zone surprises. */
function formatDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  if (!y || !m || !d) return iso;
  return `${d} ${MONTHS[m - 1]} ${y}`;
}

type Phase = "on" | "leave" | "enter";

const META = "text-[0.85rem] text-muted-ink font-medium";
const HEADLINE = "mt-2 !text-[clamp(1.15rem,0.95rem+0.9vw,1.5rem)] leading-[1.25] !font-semibold tracking-[-0.01em] [overflow-wrap:anywhere]";
const QUOTE = "mt-4 pl-3.5 border-l-2 border-line text-[15px] sm:text-base text-muted-ink leading-normal";

export default function NewsPanel({ items }: { items: NewsItem[] }) {
  const n = items.length;
  const [i, setI] = useState(0);
  const [phase, setPhase] = useState<Phase>("on");
  const [paused, setPaused] = useState(false); // Pause button
  const [hold, setHold] = useState(false); // hover or focus inside the panel
  const [reduced, setReduced] = useState(false);

  const iRef = useRef(0);
  const timers = useRef<number[]>([]);
  const barRef = useRef<HTMLElement>(null);
  const animRef = useRef<Animation | null>(null);
  const boxRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => () => timers.current.forEach((t) => clearTimeout(t)), []);

  const go = useCallback(
    (delta: number) => {
      if (n < 2) return;
      const k = (iRef.current + delta + n) % n;
      iRef.current = k;
      timers.current.forEach((t) => clearTimeout(t));
      timers.current = [];
      if (reduced) {
        setI(k);
        setPhase("on");
        return;
      }
      setPhase("leave");
      timers.current.push(
        window.setTimeout(() => {
          setI(k);
          setPhase("enter");
          requestAnimationFrame(() => requestAnimationFrame(() => setPhase("on")));
        }, FADE),
      );
    },
    [n, reduced],
  );

  const goRef = useRef(go);
  useEffect(() => {
    goRef.current = go;
  }, [go]);

  // Progress bar for the current story; when it fills, move on.
  useEffect(() => {
    if (reduced || n < 2) return;
    const el = barRef.current;
    if (!el) return;
    if (typeof el.animate !== "function") {
      const t = window.setTimeout(() => goRef.current(1), DUR);
      return () => clearTimeout(t);
    }
    const a = el.animate([{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }], {
      duration: DUR,
      easing: "linear",
      fill: "forwards",
    });
    a.onfinish = () => goRef.current(1);
    animRef.current = a;
    return () => {
      a.onfinish = null;
      a.cancel();
      animRef.current = null;
    };
  }, [i, reduced, n]);

  const running = !paused && !hold && !reduced;
  useEffect(() => {
    const a = animRef.current;
    if (!a) return;
    if (running) a.play();
    else a.pause();
  }, [running, i]);

  const item = items[i];
  if (!item) return null;

  const storyStyle: React.CSSProperties = reduced
    ? {}
    : {
        opacity: phase === "on" ? 1 : 0,
        transform: phase === "leave" ? "translateY(-10px)" : phase === "enter" ? "translateY(10px)" : "none",
        transition: phase === "enter" ? "none" : `opacity ${FADE}ms ease, transform ${FADE}ms ease`,
      };

  const ctrl =
    "min-h-11 min-w-11 px-1 inline-flex items-center justify-center text-[0.9rem] font-medium text-ink hover:text-forest-700 cursor-pointer bg-transparent border-0";
  const lifeline = CRISIS_LINES.lifeline.phones[0];

  return (
    <aside
      ref={boxRef}
      aria-labelledby="news-h"
      aria-roledescription="carousel"
      className="min-w-0 border-t-2 border-ink pt-4"
      onMouseEnter={() => setHold(true)}
      onMouseLeave={() => setHold(false)}
      onFocus={() => setHold(true)}
      onBlur={(e) => {
        if (!boxRef.current?.contains(e.relatedTarget as Node | null)) setHold(false);
      }}
    >
      <div className="flex justify-between items-baseline">
        <h2 id="news-h" className="!text-[0.85rem] uppercase tracking-[0.1em] !font-medium m-0">
          In the news
        </h2>
        <span className="text-[0.85rem] text-muted-ink tabular-nums">
          {i + 1} / {n}
        </span>
      </div>

      {/* Announce stories only when they change by the reader's hand, not every 7 s. */}
      <div className="grid mt-5">
        {items.map((g) => (
          <div key={g.url} className="invisible [grid-area:1/1]" aria-hidden="true">
            <p className={META}>
              {g.outlet} · {formatDate(g.date)}
            </p>
            <p className={HEADLINE}>{g.headline}</p>
            <p className={QUOTE}>&ldquo;{g.quote}&rdquo;</p>
          </div>
        ))}
        <div className="[grid-area:1/1]" aria-live={running ? "off" : "polite"} aria-atomic="true">
          <article style={storyStyle}>
            <p className={META}>
              {item.outlet} · <time dateTime={item.date}>{formatDate(item.date)}</time>
            </p>
            <h3 className={HEADLINE}>
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-ink no-underline bg-[linear-gradient(currentColor,currentColor)] bg-no-repeat bg-[position:0_100%] bg-[length:0_1px] hover:bg-[length:100%_1px] focus-visible:bg-[length:100%_1px] transition-[background-size] duration-300"
              >
                {item.headline}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </h3>
            <blockquote className={QUOTE}>
              &ldquo;{item.quote}&rdquo;
            </blockquote>
          </article>
        </div>
      </div>

      <div className="flex items-center gap-2 mt-3">
        <span className={`flex-1 h-0.5 bg-line relative overflow-hidden ${reduced ? "invisible" : ""}`} aria-hidden>
          <i ref={barRef} className="absolute inset-0 bg-ink origin-left" style={{ transform: "scaleX(0)" }} />
        </span>
        <button type="button" className={ctrl} aria-label="Previous story" onClick={() => go(-1)}>
          &larr;
        </button>
        {!reduced && (
          <button
            type="button"
            className={ctrl}
            aria-label={paused ? "Play the stories" : "Pause the stories"}
            onClick={() => setPaused((p) => !p)}
          >
            {paused ? "Play" : "Pause"}
          </button>
        )}
        <button type="button" className={ctrl} aria-label="Next story" onClick={() => go(1)}>
          &rarr;
        </button>
      </div>

      <p className="text-[0.9rem] sm:text-[0.8rem] text-muted-ink mt-4 leading-relaxed">
        Headlines and short quotes from Malawian news, linked to the original articles. If this brings up difficult
        feelings, call Lifeline Malawi on{" "}
        <a href={telHref(lifeline)} className="py-3 font-medium text-forest-700 underline underline-offset-2 whitespace-nowrap">
          {lifeline}
        </a>
        .
      </p>
    </aside>
  );
}
