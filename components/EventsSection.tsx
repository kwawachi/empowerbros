"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { useSession } from "next-auth/react";

type Event = { day: string; month: string; title: string; detail: string };

const fieldLabel = "block text-sm font-medium text-ink mb-1";
const fieldInput =
  "w-full min-w-0 h-11 rounded-lg border border-line bg-white px-3 text-base text-ink placeholder:text-muted-ink/80 outline-none focus:border-forest-700 focus-visible:ring-2 focus-visible:ring-forest-700/30";

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

// Lean modal shell: white card. On open, focus moves to the first field; Tab and Shift+Tab stay
// inside the card; Escape and a backdrop tap close it. The page behind does not scroll while open.
// The caller returns focus to the trigger on close.
function Dialog({
  titleId,
  onClose,
  className = "",
  children,
}: {
  titleId: string;
  onClose: () => void;
  className?: string;
  children: React.ReactNode;
}) {
  const boxRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef(onClose);
  useEffect(() => {
    closeRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    const focusables = () =>
      Array.from(box.querySelectorAll<HTMLElement>(FOCUSABLE)).filter((el) => el.getClientRects().length > 0);

    const first = box.querySelector<HTMLElement>("input, select, textarea, a[href], button:not([data-close])");
    (first ?? box).focus();

    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        e.preventDefault();
        closeRef.current();
        return;
      }
      if (e.key !== "Tab" || !box) return;
      const list = focusables();
      if (list.length === 0) {
        e.preventDefault();
        box.focus();
        return;
      }
      const head = list[0];
      const tail = list[list.length - 1];
      const active = document.activeElement as HTMLElement | null;
      const inside = !!active && box.contains(active);
      if (e.shiftKey && (!inside || active === head || active === box)) {
        e.preventDefault();
        tail.focus();
      } else if (!e.shiftKey && (!inside || active === tail)) {
        e.preventDefault();
        head.focus();
      }
    }
    // If focus escapes some other way (screen reader, browser UI), bring it back.
    function onFocusIn(e: FocusEvent) {
      if (box && !box.contains(e.target as Node)) (focusables()[0] ?? box).focus();
    }
    document.addEventListener("keydown", onKey);
    document.addEventListener("focusin", onFocusIn);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("focusin", onFocusIn);
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center px-4 py-4 bg-black/50 pb-[max(1rem,env(safe-area-inset-bottom))]"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        ref={boxRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        className={`w-full max-h-full overflow-y-auto overscroll-contain bg-white text-ink rounded-lg border border-line p-5 sm:p-7 shadow-lg outline-none ${className}`}
      >
        {children}
      </div>
    </div>
  );
}

function CloseButton({ onClose }: { onClose: () => void }) {
  return (
    <button
      type="button"
      data-close
      aria-label="Close"
      onClick={onClose}
      className="min-h-11 -mr-2 px-2 text-sm font-medium text-muted-ink hover:text-ink hover:underline underline-offset-4"
    >
      Close
    </button>
  );
}

function EventModal({ eventTitle, onClose }: { eventTitle: string; onClose: () => void }) {
  const EVENTS_LIST = [
    "Peer Support Circle",
    "Sports for Mental Health",
    "Mental Health Awareness Month Recap",
    "Opening Applications for Peer Counsellor Training",
  ];

  const uid = useId();
  const titleId = `${uid}-title`;

  const [form, setForm] = useState({
    name: "", surname: "", age: "", contact: "",
    event: eventTitle === "Sponsorship" ? "Sponsorship" : eventTitle,
    sponsorship: eventTitle === "Sponsorship",
  });
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");
  const doneRef = useRef<HTMLButtonElement>(null);

  // The submit button disappears on success: move focus to "Done" so it is not lost.
  useEffect(() => {
    if (done) doneRef.current?.focus();
  }, [done]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/event-register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) {
        const d = await res.json();
        setError(d.error || "Failed. Please try again.");
      } else {
        setDone(true);
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Dialog titleId={titleId} onClose={onClose} className="max-w-md">
      <div className="flex items-start justify-between gap-4 mb-5">
        <div>
          <p className="eyebrow">Register interest</p>
          <h2 id={titleId} className="text-xl font-semibold leading-tight">Join the event</h2>
        </div>
        <CloseButton onClose={onClose} />
      </div>

      {done ? (
        <div className="py-2" role="status">
          <p className="font-medium text-ink mb-1">You are registered.</p>
          <p className="text-sm text-muted-ink mb-5">We will be in touch with details closer to the event.</p>
          <button ref={doneRef} type="button" onClick={onClose} className="btn !h-11">
            Done
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="grid grid-cols-1 min-[400px]:grid-cols-2 gap-3">
            <div>
              <label htmlFor={`${uid}-name`} className={fieldLabel}>First name</label>
              <input
                id={`${uid}-name`}
                required
                autoComplete="given-name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className={fieldInput}
              />
            </div>
            <div>
              <label htmlFor={`${uid}-surname`} className={fieldLabel}>Surname</label>
              <input
                id={`${uid}-surname`}
                required
                autoComplete="family-name"
                value={form.surname}
                onChange={(e) => setForm({ ...form, surname: e.target.value })}
                className={fieldInput}
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor={`${uid}-age`} className={fieldLabel}>Age</label>
              <input
                id={`${uid}-age`}
                type="number"
                min="10"
                max="99"
                value={form.age}
                onChange={(e) => setForm({ ...form, age: e.target.value })}
                className={fieldInput}
              />
            </div>
            <div>
              <label htmlFor={`${uid}-contact`} className={fieldLabel}>Contact</label>
              <input
                id={`${uid}-contact`}
                required
                value={form.contact}
                onChange={(e) => setForm({ ...form, contact: e.target.value })}
                placeholder="Phone or email"
                className={fieldInput}
              />
            </div>
          </div>
          <div>
            <label htmlFor={`${uid}-event`} className={fieldLabel}>Event</label>
            <select
              id={`${uid}-event`}
              value={form.event}
              onChange={(e) => setForm({ ...form, event: e.target.value, sponsorship: e.target.value === "Sponsorship" })}
              className={fieldInput}
            >
              {EVENTS_LIST.map((ev) => <option key={ev} value={ev}>{ev}</option>)}
              <option value="Sponsorship">Interested in Sponsorship</option>
            </select>
          </div>
          <label htmlFor={`${uid}-sponsor`} className="flex items-center gap-3 min-h-11 cursor-pointer text-sm text-ink/85">
            <input
              id={`${uid}-sponsor`}
              type="checkbox"
              checked={form.sponsorship}
              onChange={() =>
                setForm({ ...form, sponsorship: !form.sponsorship, event: !form.sponsorship ? "Sponsorship" : EVENTS_LIST[0] })
              }
              className="h-4 w-4 shrink-0 accent-forest-700"
            />
            I am interested in sponsoring EmpowerBros
          </label>
          {error && (
            <p role="alert" className="text-sm text-crisis border-l-2 border-crisis pl-3">{error}</p>
          )}
          <div>
            <button type="submit" disabled={loading} className="btn !h-11">
              {loading ? "Submitting…" : "Register interest"}
            </button>
          </div>
        </form>
      )}
    </Dialog>
  );
}

function AuthGateModal({ onClose }: { onClose: () => void }) {
  const titleId = `${useId()}-title`;
  return (
    <Dialog titleId={titleId} onClose={onClose} className="max-w-sm">
      <div className="flex items-start justify-between gap-4 mb-2">
        <h2 id={titleId} className="text-xl font-semibold leading-tight">Sign in to register</h2>
        <CloseButton onClose={onClose} />
      </div>
      <p className="text-sm text-muted-ink mb-5 leading-relaxed">
        Create a free account or sign in to register your interest for this event.
      </p>
      <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
        <Link href="/register" className="btn !h-11">
          Sign up free
        </Link>
        <Link href="/login" className="go min-h-11">
          Sign in
        </Link>
      </div>
      <button
        type="button"
        onClick={onClose}
        className="mt-3 min-h-11 text-sm text-muted-ink hover:text-ink hover:underline underline-offset-4"
      >
        Maybe later
      </button>
    </Dialog>
  );
}

export default function EventsSection({
  events,
  requireAuth,
  title = "Events this year",
  className = "",
}: {
  events: Event[];
  requireAuth?: boolean;
  /** Small heading above the list. Pass null when the page already has its own heading. */
  title?: string | null;
  /** Outer spacing; the homepage section already has its own padding. */
  className?: string;
}) {
  const [activeEvent, setActiveEvent] = useState<string | null>(null);
  const [showAuthGate, setShowAuthGate] = useState(false);
  const triggerRef = useRef<HTMLElement | null>(null);
  const { data: session, status } = useSession();

  function handleInterested(eventTitle: string, trigger: HTMLElement) {
    triggerRef.current = trigger;
    if (requireAuth && status !== "loading" && !session) {
      setShowAuthGate(true);
    } else {
      setActiveEvent(eventTitle);
    }
  }

  function closeAndRestoreFocus(close: () => void) {
    close();
    const el = triggerRef.current;
    if (el) requestAnimationFrame(() => el.focus());
  }

  return (
    <section className={className}>
      {activeEvent !== null && (
        <EventModal eventTitle={activeEvent} onClose={() => closeAndRestoreFocus(() => setActiveEvent(null))} />
      )}
      {showAuthGate && (
        <AuthGateModal onClose={() => closeAndRestoreFocus(() => setShowAuthGate(false))} />
      )}

      {title && <h3 className="text-lg font-medium mt-8 mb-2">{title}</h3>}

      <ul className="mt-6 border-t border-line">
        {events.map((event) => (
          <li
            key={event.title}
            className="grid grid-cols-[3.25rem_1fr] min-[560px]:grid-cols-[4rem_1fr_auto] gap-x-4 items-start min-[560px]:items-center pt-4 pb-1 min-[560px]:py-4 border-b border-line"
          >
            <span className="row-span-2 min-[560px]:row-span-1 text-xs font-medium uppercase leading-tight text-muted-ink">
              <span className="block text-2xl font-semibold normal-case text-ink">{event.day}</span>
              {event.month}
            </span>
            <div className="min-w-0">
              <h3 className="text-base font-medium text-ink leading-snug">{event.title}</h3>
              <p className="text-[15px] text-muted-ink">{event.detail}</p>
            </div>
            <button
              type="button"
              onClick={(e) => handleInterested(event.title, e.currentTarget)}
              className="go min-h-11 col-start-2 min-[560px]:col-start-auto justify-self-start min-[560px]:justify-self-end !items-start min-[560px]:!items-center pt-1 min-[560px]:pt-0 bg-transparent border-0 px-0 pb-0 cursor-pointer text-[15px]"
            >
              I&apos;m interested
            </button>
          </li>
        ))}
      </ul>

      <div className="mt-3">
        <button
          type="button"
          onClick={(e) => handleInterested("Sponsorship", e.currentTarget)}
          className="go min-h-11 bg-transparent border-0 p-0 cursor-pointer text-[15px]"
        >
          Interested in sponsoring EmpowerBros?
        </button>
      </div>
    </section>
  );
}
