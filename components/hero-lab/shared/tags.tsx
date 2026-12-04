"use client";

/**
 * Light HTML labels pinned to 3D points.
 * <Tag> lives inside the canvas and only marks a point; the label itself is
 * rendered in one plain DOM layer above the canvas and moved every frame.
 */

import { useFrame, useThree } from "@react-three/fiber";
import { createContext, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import * as THREE from "three";

type Entry = { id: number; obj: THREE.Object3D; node: ReactNode; center: boolean; el: HTMLDivElement | null };
type Registry = {
  entries: React.RefObject<Map<number, Entry>>;
  add: (e: Omit<Entry, "id" | "el">) => number;
  remove: (id: number) => void;
  version: number;
};

const TagContext = createContext<Registry | null>(null);

export function TagProvider({ children }: { children: ReactNode }) {
  const entries = useRef(new Map<number, Entry>());
  const next = useRef(1);
  const [version, setVersion] = useState(0);
  const value = useMemo<Registry>(
    () => ({
      entries,
      add: (e) => {
        const id = next.current++;
        entries.current.set(id, { ...e, id, el: null });
        setVersion((v) => v + 1);
        return id;
      },
      remove: (id) => {
        entries.current.delete(id);
        setVersion((v) => v + 1);
      },
      version: 0,
    }),
    [],
  );
  return <TagContext.Provider value={{ ...value, version }}>{children}</TagContext.Provider>;
}

/** The DOM layer that holds every label. Place it above the canvas. */
export function TagLayer() {
  const ctx = useContext(TagContext);
  if (!ctx) return null;
  const list = [...ctx.entries.current.values()];
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {list.map((e) => (
        <div
          key={e.id}
          ref={(el) => {
            e.el = el;
          }}
          className="absolute top-0 left-0 will-change-transform"
          style={{ transform: "translate(-9999px,-9999px)" }}
        >
          {e.node}
        </div>
      ))}
    </div>
  );
}

/** Moves the labels. Mounted once inside the canvas. */
export function TagProjector() {
  const ctx = useContext(TagContext);
  const { camera, size } = useThree();
  const v = useMemo(() => new THREE.Vector3(), []);
  useFrame(() => {
    if (!ctx) return;
    ctx.entries.current.forEach((e) => {
      if (!e.el) return;
      e.obj.getWorldPosition(v);
      v.project(camera);
      if (v.z > 1 || v.z < -1) {
        e.el.style.transform = "translate(-9999px,-9999px)";
        return;
      }
      const x = ((v.x + 1) / 2) * size.width;
      const y = ((1 - v.y) / 2) * size.height;
      e.el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) translate(${e.center ? "-50%" : "0"}, -50%)`;
    });
  });
  return null;
}

/** Pins `children` (HTML) to a point of the 3D scene. */
export function Tag({ position = [0, 0, 0], center = false, children }: { position?: [number, number, number]; center?: boolean; children: ReactNode }) {
  const ctx = useContext(TagContext);
  const g = useRef<THREE.Group>(null);
  useEffect(() => {
    if (!ctx || !g.current) return;
    const id = ctx.add({ obj: g.current, node: children, center });
    return () => ctx.remove(id);
    // the label content is set once; animate it through refs
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return <group ref={g} position={position} />;
}
