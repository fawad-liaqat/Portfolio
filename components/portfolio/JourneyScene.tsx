"use client";

import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from "react";
import { journeyLabels, journeySteps, type JourneyStepId } from "@/data/journey";

/*
 * The opening scene of the home page: one payment, followed in four steps.
 *
 * The steps play in a loop while the scene is on screen, and each one rests for
 * five seconds. The loop waits while the pointer is on the text and links or
 * the keyboard is in use here, and the Pause button stops it. The steps are
 * tabs: choosing one goes there and the loop carries on from it. Without
 * JavaScript the first step is shown. With reduced motion the loop is off.
 *
 * Words and links: data/journey.ts. Figures: public/images/journey. Looks:
 * "Journey scene" in styles/globals.css. Everything is drawn in one SVG,
 * so positions below are in its units.
 */

const GROUND = 262; // where the coin stands
const R = 25;
const HOME = 92; // the phone
const STOPS = [168, 258, 344, 430];
const HOP = 620; // milliseconds from stop to stop
const PAUSE = 5000; // how long each step rests once it has stopped moving
const PIECE = 650; // the new piece lands before the coin leaves
const BEFORE_GAP = STOPS[1];
const ARRIVED = STOPS[3];

/** Where the coin rests in each step, and the way it takes to get there. */
const WAY: Record<JourneyStepId, number[]> = {
  ask: [STOPS[0]],
  follow: [HOME, STOPS[0], BEFORE_GAP],
  find: [BEFORE_GAP],
  suggest: [BEFORE_GAP, STOPS[2], ARRIVED],
};

/** How long a step moves before it rests. */
const travel = (id: JourneyStepId) => (WAY[id].length - 1) * HOP + (id === "suggest" ? PIECE : 0);

const arc = (a: number, b: number, lift = 58) =>
  `M${a} ${GROUND - R} Q${(a + b) / 2} ${GROUND - R - lift * 2} ${b} ${GROUND - R}`;

/** True when the focus came from the keyboard. Older Safari does not know :focus-visible. */
const byKeyboard = (el: Element) => {
  try {
    return el.matches(":focus-visible");
  } catch {
    return false;
  }
};

export default function JourneyScene() {
  const [step, setStep] = useState<JourneyStepId>("ask");
  const [playing, setPlaying] = useState(true); // the Pause button
  const [held, setHeld] = useState(false); // someone is reading the panel or using the keyboard
  const [onScreen, setOnScreen] = useState(false);
  const scene = useRef<HTMLElement>(null);
  const coin = useRef<SVGGElement>(null);
  const frame = useRef(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const place = useCallback((x: number, up = 0, turn = 0) => {
    coin.current?.setAttribute("transform", `translate(${x} ${GROUND - R - up}) rotate(${turn})`);
  }, []);

  /** Shows a step and moves the coin along its way, hop by hop. */
  const show = useCallback(
    (id: JourneyStepId, delay = 0) => {
      cancelAnimationFrame(frame.current);
      setStep(id);
      const way = WAY[id];
      const end = way[way.length - 1];
      if (way.length === 1 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        place(end);
        return;
      }
      place(way[0]);
      const begin = performance.now() + delay;
      const tick = (now: number) => {
        const t = Math.max(0, now - begin) / HOP;
        const i = Math.floor(t);
        if (i >= way.length - 1) {
          place(end);
          return;
        }
        const p = t - i;
        const e = p < 0.5 ? 2 * p * p : 1 - 2 * (1 - p) * (1 - p);
        place(way[i] + (way[i + 1] - way[i]) * e, 58 * 4 * e * (1 - e), 0);
        frame.current = requestAnimationFrame(tick);
      };
      frame.current = requestAnimationFrame(tick);
    },
    [place],
  );

  // Reduced motion: nothing moves by itself. Play still walks through the steps.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPlaying(false);
    return () => cancelAnimationFrame(frame.current);
  }, []);

  // The loop only runs while the scene is on screen.
  useEffect(() => {
    const el = scene.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const go = useCallback((id: JourneyStepId) => show(id, id === "suggest" ? PIECE : 0), [show]);

  // The loop: each step finishes moving, rests for PAUSE, then the next one starts.
  useEffect(() => {
    if (!playing || held || !onScreen) return;
    const i = journeySteps.findIndex((s) => s.id === step);
    const next = journeySteps[(i + 1) % journeySteps.length].id;
    const timer = window.setTimeout(() => go(next), travel(step) + PAUSE);
    return () => window.clearTimeout(timer);
  }, [step, playing, held, onScreen, go]);

  const onKey = (e: KeyboardEvent, i: number) => {
    const n = journeySteps.length;
    const to = { ArrowRight: i + 1, ArrowLeft: i - 1 + n, Home: 0, End: n - 1 }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    tabs.current[to % n]?.focus();
    go(journeySteps[to % n].id);
  };

  const now = journeySteps.find((s) => s.id === step) ?? journeySteps[0];
  const at = journeySteps.indexOf(now);

  return (
    <figure
      className="journey"
      data-step={step}
      ref={scene}
      aria-label={journeyLabels.caption}
      onFocus={(e) => setHeld(byKeyboard(e.target))}
      onBlur={() => setHeld(false)}
    >
      <figcaption>
        <span className="eyebrow">{journeyLabels.caption}</span>
        <button type="button" className="journey-play" onClick={() => setPlaying((p) => !p)}>
          <svg viewBox="0 0 12 12" aria-hidden="true">
            <path d={playing ? "M2 1h3v10H2zM7 1h3v10H7z" : "M2 1l9 5-9 5z"} />
          </svg>
          {playing ? journeyLabels.pause : journeyLabels.play}
        </button>
      </figcaption>

      <svg className="journey-scene" viewBox="14 36 572 258" role="img" aria-label={now.picture}>
        {/* The payment line: the part before the gap, the part that can go missing, the part after. */}
        <g className="jy-line">
          <rect x="24" y="258" width="272" height="22" rx="4" />
          <rect x="386" y="258" width="86" height="22" rx="4" className="jy-far" />
          <rect x="294" y="258" width="94" height="22" className="jy-mid" />
        </g>
        <g className="jy-stops">
          {STOPS.map((x, i) => (
            <rect key={x} x={x - 26} y="254" width="52" height="8" rx="4" className={`jy-stop jy-stop-${i}`} />
          ))}
        </g>
        <g className="jy-ends">
          <rect x="292" y="252" width="7" height="30" rx="2" />
          <rect x="383" y="252" width="7" height="30" rx="2" />
        </g>
        <g className="jy-piece">
          <rect x="299" y="254" width="85" height="28" rx="4" />
        </g>

        <g className="jy-done">
          <path d={arc(HOME, STOPS[0])} />
          <path d={arc(STOPS[0], STOPS[1])} />
        </g>
        <g className="jy-ahead">
          <path d={arc(STOPS[1], STOPS[2])} />
          <path d={arc(STOPS[2], STOPS[3])} />
        </g>

        <image href="/images/journey/phone.webp" x="30" y="150" width="58" height="110" />
        <image href="/images/journey/cash.webp" x="252" y="88" width="300" height="200" className="jy-cash" />
        <text className="jy-name jy-from" x="24" y="136">
          {journeyLabels.from}
        </text>
        <g className="jy-person">
          <text className="jy-name" x="576" y="56" textAnchor="end">
            {journeyLabels.to}
          </text>
          <image href="/images/journey/her.webp" x="484" y="72" width="88" height="209" className="jy-wait" />
          <image href="/images/journey/tick.webp" x="484" y="72" width="88" height="209" className="jy-tick" />
        </g>

        <g ref={coin} transform={`translate(${STOPS[0]} ${GROUND - R})`}>
          <image href="/images/journey/coin.webp" x={-R} y={-R} width={R * 2} height={R * 2} />
        </g>

        <text className="jy-name jy-proposal" x="341" y="160" textAnchor="middle">
          {journeyLabels.proposal}
        </text>
        <g className="jy-mark">
          <text className="jy-name" x="341" y="160" textAnchor="middle">
            {journeyLabels.gap}
          </text>
          <circle cx="341" cy="196" r="24" />
          <path d="M341 184v14" />
          <path d="M341 206.5v.5" />
        </g>
      </svg>

      <div className="journey-steps" role="tablist" aria-label={journeyLabels.steps}>
        {journeySteps.map((s, i) => (
          <button
            key={s.id}
            type="button"
            role="tab"
            id={`journey-tab-${s.id}`}
            aria-selected={s.id === step}
            aria-controls={`journey-panel-${s.id}`}
            tabIndex={s.id === step ? 0 : -1}
            className={`journey-step${i < at ? " is-past" : ""}`}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            onClick={() => go(s.id)}
            onKeyDown={(e) => onKey(e, i)}
          >
            <span className="journey-dot" aria-hidden="true" />
            {s.label}
          </button>
        ))}
      </div>

      {/* All four panels share one place, so the height never changes between steps. */}
      <div
        className="journey-panels"
        onPointerEnter={(e) => e.pointerType === "mouse" && setHeld(true)}
        onPointerLeave={(e) => e.pointerType === "mouse" && setHeld(false)}
      >
        {journeySteps.map((s) => (
          <div
            key={s.id}
            className={`journey-panel${s.id === step ? " is-shown" : ""}`}
            id={`journey-panel-${s.id}`}
            role="tabpanel"
            aria-labelledby={`journey-tab-${s.id}`}
          >
            <p>{s.text}</p>
            <a href={s.link.href}>
              {s.link.label} <span aria-hidden="true">→</span>
            </a>
          </div>
        ))}
      </div>
    </figure>
  );
}
