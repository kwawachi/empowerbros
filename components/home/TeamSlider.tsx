"use client";
// components/home/TeamSlider.tsx
// One team profile at a time. The current profile fades out quickly, then the next slides in.
// Arrow keys work inside the slider. Reduced motion: profiles swap without sliding.
// The stage takes the height of the active profile only (the others are absolutely positioned),
// so there is no reserved empty space under a short profile.
import { useEffect, useRef, useState } from "react";
import Image from "next/image";

export type TeamMember = { photo: string; name: string; role: string; bio: string; link: string };

export default function TeamSlider({ members }: { members: TeamMember[] }) {
  const n = members.length;
  const [i, setI] = useState(0);
  const refs = useRef<(HTMLElement | null)[]>([]);
  const reduced = useRef(false);

  useEffect(() => {
    reduced.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }, []);

  function show(next: number, dir: 1 | -1) {
    if (n < 2 || next === i) return;
    const out = refs.current[i];
    const inc = refs.current[next];
    if (!reduced.current) {
      out?.animate?.(
        [
          { opacity: 1, transform: "none" },
          { opacity: 0, transform: `translateX(${-dir * 24}px)` },
        ],
        { duration: 180, easing: "ease" },
      );
      inc?.animate?.(
        [
          { opacity: 0, transform: `translateX(${dir * 40}px)` },
          { opacity: 1, transform: "none" },
        ],
        { duration: 500, delay: 160, easing: "ease", fill: "backwards" },
      );
    }
    setI(next);
  }

  const next = () => show((i + 1) % n, 1);
  const prev = () => show((i - 1 + n) % n, -1);

  const btn =
    "min-h-11 min-w-11 px-1 inline-flex items-center justify-center gap-1.5 font-medium text-ink hover:text-forest-700 cursor-pointer bg-transparent border-0";

  return (
    <div
      className="mt-7 max-w-[44rem]"
      role="region"
      aria-roledescription="carousel"
      aria-label="Team"
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") {
          e.preventDefault();
          next();
        } else if (e.key === "ArrowLeft") {
          e.preventDefault();
          prev();
        }
      }}
    >
      <div className="relative overflow-hidden" aria-live="polite">
        {members.map((m, k) => {
          const on = k === i;
          const isLinkedIn = m.link.includes("linkedin");
          return (
            <article
              key={m.name}
              ref={(el) => {
                refs.current[k] = el;
              }}
              aria-roledescription="slide"
              aria-label={`${k + 1} of ${n}: ${m.name}`}
              aria-hidden={!on}
              inert={!on}
              className={`grid grid-cols-1 sm:grid-cols-[132px_1fr] gap-4 sm:gap-7 items-start ${
                on ? "relative" : "absolute inset-x-0 top-0 opacity-0 pointer-events-none"
              }`}
            >
              <Image
                src={m.photo}
                alt={m.name}
                width={132}
                height={132}
                sizes="(max-width: 639px) 96px, 132px"
                className="w-24 h-24 sm:w-[132px] sm:h-[132px] rounded-full object-cover object-top grayscale-[.15]"
              />
              <div className="min-w-0">
                <h3 className="text-[1.08rem]">{m.name}</h3>
                <p className="text-[0.85rem] text-muted-ink font-medium mt-1 mb-2.5 uppercase tracking-[0.06em]">{m.role}</p>
                <p className="text-muted-ink text-base sm:text-[0.98rem]">{m.bio}</p>
                <a href={m.link} target="_blank" rel="noopener noreferrer" className="go mt-1 min-h-11">
                  {isLinkedIn ? "LinkedIn" : "Profile"}
                  <span className="sr-only"> of {m.name} (opens in a new tab)</span>
                </a>
              </div>
            </article>
          );
        })}
      </div>

      <div className="flex items-center gap-3 sm:gap-4 mt-5 pt-2 border-t border-line">
        <span className="text-[0.85rem] text-muted-ink mr-auto tabular-nums">
          {i + 1} / {n}
        </span>
        <span className="w-16 sm:w-24 h-0.5 bg-line relative" aria-hidden>
          <i
            className="absolute left-0 top-0 h-0.5 bg-ink transition-[width] duration-400 ease-out"
            style={{ width: `${((i + 1) / n) * 100}%` }}
          />
        </span>
        <button type="button" className={btn} aria-label="Previous team member" onClick={prev}>
          &larr;
        </button>
        <button type="button" className={btn} aria-label="Next team member" onClick={next}>
          Next &rarr;
        </button>
      </div>
    </div>
  );
}
