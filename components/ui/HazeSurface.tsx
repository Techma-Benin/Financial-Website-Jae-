import type { ReactNode } from "react";
import VelvetHaze, { type HazeParams } from "@/components/ui/velvet-haze";

// Calmer than the stock palette so white text stays readable on top.
export const calmHaze: Partial<HazeParams> = {
  exposure: 0.58,
  bloom: 0.9,
  ember: 0.72,
  vignette: 0.6,
  grain: 0.075,
  // Navy light and gold glow for shared hero and callout backgrounds.
  inkColor: "#070f1a",
  shadowColor: "#02060c",
  emberColor: "#f7c59f",
  violetColor: "#2f5a92",
  lavenderColor: "#9db8d8",
  silverColor: "#c9d3e2",
};

type HazeSurfaceProps = {
  children?: ReactNode;
  className?: string;
  params?: Partial<HazeParams>;
  interactive?: boolean;
  as?: "section" | "div";
};

/**
 * A container with the Velvet Haze shader behind its content. Content stays
 * clickable; the empty space reacts to the pointer.
 */
export function HazeSurface({
  children,
  className = "",
  params,
  interactive = true,
  as: Tag = "div",
}: HazeSurfaceProps) {
  return (
    <Tag className={`relative isolate overflow-hidden bg-[#070f1a] text-white ${className}`}>
      <div className="absolute inset-0 -z-10">
        <VelvetHaze
          height="100%"
          interactive={interactive}
          params={{ ...calmHaze, ...params }}
        />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgb(0_0_0/0.45),transparent_70%)]"
      />
      <div className="pointer-events-none relative [&_a]:pointer-events-auto [&_button]:pointer-events-auto [&_input]:pointer-events-auto [&_textarea]:pointer-events-auto [&_label]:pointer-events-auto [&_form]:pointer-events-auto [&_select]:pointer-events-auto">
        {children}
      </div>
    </Tag>
  );
}
