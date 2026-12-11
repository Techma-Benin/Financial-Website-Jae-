"use client";

import { Pause, Play } from "lucide-react";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

/** Time each line stays on screen, the dissolve included (Jae: 9 s, 2 s dissolve). */
const HOLD_MS = 9000;

type RotatorState = {
  lines: readonly string[];
  active: number;
  paused: boolean;
  show: (index: number) => void;
  toggle: () => void;
};

const RotatorContext = createContext<RotatorState | null>(null);

function useRotator() {
  const state = useContext(RotatorContext);
  if (!state) throw new Error("HeroRotator parts must sit inside <HeroRotator>.");
  return state;
}

/**
 * Lines that dissolve into one another on a slow loop. The lines and the
 * controls are separate parts, so the gauges can sit at the bottom of the hero
 * while the lines stay under the title.
 */
export function HeroRotator({ lines, children }: { lines: readonly string[]; children: ReactNode }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = window.setTimeout(
      () => setActive((index) => (index + 1) % lines.length),
      HOLD_MS,
    );
    return () => window.clearTimeout(timer);
  }, [active, paused, lines.length]);

  return (
    <RotatorContext.Provider
      value={{
        lines,
        active,
        paused,
        show: setActive,
        toggle: () => setPaused((value) => !value),
      }}
    >
      {children}
    </RotatorContext.Provider>
  );
}

/** Every line sits in the same grid cell, so the block never changes height. */
export function HeroRotatorLines() {
  const { lines, active, paused } = useRotator();
  return (
    <p className="grid" aria-live={paused ? "polite" : "off"}>
      {lines.map((line, index) => {
        const colon = line.indexOf(":");
        const lead = colon > 0 ? line.slice(0, colon) : "";
        const rest = colon > 0 ? line.slice(colon + 1) : "";
        return (
          <span
            key={line}
            aria-hidden={index !== active}
            data-active={index === active}
            className="hero-rotator__line font-heading text-[clamp(1.35rem,2.6vw,2.1rem)] leading-tight [grid-area:1/1] lg:whitespace-nowrap"
          >
            {rest ? (
              <>
                <span className="text-gold">{lead}:</span>
                {rest}
              </>
            ) : (
              line
            )}
          </span>
        );
      })}
    </p>
  );
}

/** Slim gauges that fill while their line is shown, and a small Pause button. */
export function HeroRotatorControls({ className = "" }: { className?: string }) {
  const { lines, active, paused, show, toggle } = useRotator();
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      {lines.map((line, index) => (
        <button
          key={line}
          type="button"
          onClick={() => show(index)}
          aria-label={`Show message ${index + 1} of ${lines.length}`}
          aria-current={index === active}
          className="grid h-6 w-10 place-items-center"
        >
          <span className="relative h-[2px] w-full overflow-hidden rounded-full bg-white/25">
            {index === active && (
              <span
                key={`${active}-${paused}`}
                data-paused={paused}
                className="hero-rotator__progress absolute inset-y-0 left-0 rounded-full bg-gold"
                style={{ animationDuration: `${HOLD_MS}ms` }}
              />
            )}
          </span>
        </button>
      ))}
      <button
        type="button"
        onClick={toggle}
        aria-label={paused ? "Play the messages" : "Pause the messages"}
        className="ml-1 grid size-7 place-items-center rounded-full text-white/70 transition-colors hover:bg-white/15 hover:text-white focus-visible:bg-white/15"
      >
        {paused ? <Play size={12} aria-hidden /> : <Pause size={12} aria-hidden />}
      </button>
    </div>
  );
}
