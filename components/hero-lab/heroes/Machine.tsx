"use client";
/* eslint-disable react-hooks/immutability -- three.js materials and uniforms are updated every frame inside useFrame, as R3F intends. */

/**
 * 11 · La machine à calculer
 * A vintage adding machine, navy enamel and brass. As you scroll, it prints the
 * seven decisions one by one on its paper tape and totals them: "= ONE PLAN".
 * Keys 1–9 press the keys, Enter pulls the crank. Optional sound (off by default).
 * No amounts are ever printed.
 */

import { ContactShadows, RoundedBox } from "@react-three/drei";
import { useFrame, type ThreeEvent } from "@react-three/fiber";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { HeroFrame, ScrollCue, damp, range, useHero } from "../shared/frame";
import { HeroCopy, LeftLayout } from "../shared/copy";
import { C, Effects, Studio, useBrass, useEnamel } from "../shared/look";

const LINES = [
  "+  TAXES",
  "+  EARLY WITHDRAWALS",
  "+  SOCIAL SECURITY",
  "+  ROTH MOVES",
  "+  HEALTH COVERAGE",
  "+  REQUIRED WITHDRAWALS",
  "+  MEDICARE PREMIUMS",
];
const TOTAL_STEPS = LINES.length + 1; // + the total

/* ---------------------------------------------------------------- sound -- */

function useClack(enabled: boolean) {
  const ctx = useRef<AudioContext | null>(null);
  const get = () => {
    if (!enabled) return null;
    ctx.current ??= new AudioContext();
    return ctx.current;
  };
  const clack = useCallback(
    (pitch = 1) => {
      const a = get();
      if (!a) return;
      const len = 0.06;
      const buf = a.createBuffer(1, a.sampleRate * len, a.sampleRate);
      const d = buf.getChannelData(0);
      for (let k = 0; k < d.length; k++) d[k] = (Math.random() * 2 - 1) * Math.pow(1 - k / d.length, 6);
      const src = a.createBufferSource();
      src.buffer = buf;
      const f = a.createBiquadFilter();
      f.type = "bandpass";
      f.frequency.value = 1800 * pitch;
      f.Q.value = 1.2;
      const g = a.createGain();
      g.gain.value = 0.5;
      src.connect(f).connect(g).connect(a.destination);
      src.start();
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [enabled],
  );
  const bell = useCallback(() => {
    const a = get();
    if (!a) return;
    [1, 2.76, 5.4].forEach((m, k) => {
      const o = a.createOscillator();
      const g = a.createGain();
      o.frequency.value = 1320 * m;
      g.gain.setValueAtTime(0.18 / (k + 1), a.currentTime);
      g.gain.exponentialRampToValueAtTime(0.0001, a.currentTime + 1.4);
      o.connect(g).connect(a.destination);
      o.start();
      o.stop(a.currentTime + 1.5);
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enabled]);
  return { clack, bell };
}

/* ---------------------------------------------------------------- tape --- */

function useTape() {
  const canvas = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = 512;
    c.height = 1024;
    return c;
  }, []);
  const texture = useMemo(() => {
    const t = new THREE.CanvasTexture(canvas);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;
    return t;
  }, [canvas]);
  const draw = useCallback(
    (printed: number) => {
      const x = canvas.getContext("2d")!;
      x.fillStyle = "#fbf7ec";
      x.fillRect(0, 0, 512, 1024);
      // faint paper fibres
      x.globalAlpha = 0.05;
      for (let k = 0; k < 600; k++) {
        x.fillStyle = k % 2 ? "#8a7a5a" : "#ffffff";
        x.fillRect(Math.random() * 512, Math.random() * 1024, 1 + Math.random() * 2, 1);
      }
      x.globalAlpha = 1;
      x.font = "600 31px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";
      x.textBaseline = "middle";
      // newest line sits at the bottom edge of the tape (where the print head is)
      const lineH = 76;
      const rows: { text: string; total?: boolean }[] = LINES.slice(0, Math.min(printed, LINES.length)).map((t) => ({ text: t }));
      if (printed > LINES.length) rows.push({ text: "", total: true });
      rows.forEach((r, k) => {
        const y = 1024 - 70 - (rows.length - 1 - k) * lineH;
        if (r.total) {
          x.fillStyle = "#0e1a2b";
          x.fillRect(36, y - 40, 440, 3);
          x.fillStyle = "#7a5a1a";
          x.font = "700 44px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";
          x.fillText("=  ONE PLAN", 40, y + 6);
          x.font = "600 34px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";
          x.fillText("*", 450, y + 6);
          return;
        }
        x.fillStyle = "#1d2a3d";
        x.globalAlpha = 0.9;
        x.fillText(r.text, 40, y);
        x.fillText("✓", 472, y);
        x.globalAlpha = 1;
      });
      texture.needsUpdate = true;
    },
    [canvas, texture],
  );
  return { texture, draw };
}

/** The paper path: from the print head, over the roll, up and curling back. */
function tapeGeometry() {
  const curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 1.08, -0.4),
    new THREE.Vector3(0, 1.3, -0.5),
    new THREE.Vector3(0, 1.62, -0.56),
    new THREE.Vector3(0, 1.95, -0.52),
    new THREE.Vector3(0, 2.2, -0.36),
    new THREE.Vector3(0, 2.3, -0.14),
  ]);
  const segs = 120;
  const w = 0.62;
  const pos: number[] = [];
  const uv: number[] = [];
  const idx: number[] = [];
  for (let k = 0; k <= segs; k++) {
    const t = k / segs;
    const p = curve.getPointAt(t);
    pos.push(-w / 2, p.y, p.z, w / 2, p.y, p.z);
    // v = 0 at the print head (bottom of the canvas = newest line)
    uv.push(0, t * 0.95, 1, t * 0.95);
    if (k < segs) {
      const a = k * 2;
      idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

/* ------------------------------------------------------------- machine --- */

function useDigitTextures() {
  return useMemo(
    () =>
      Array.from({ length: 9 }, (_, k) => {
        const c = document.createElement("canvas");
        c.width = c.height = 128;
        const x = c.getContext("2d")!;
        const g = x.createRadialGradient(64, 54, 10, 64, 64, 64);
        g.addColorStop(0, "#fffaf0");
        g.addColorStop(1, "#e8dfcb");
        x.fillStyle = g;
        x.fillRect(0, 0, 128, 128);
        x.fillStyle = "#1d3a63";
        x.font = "700 64px ui-sans-serif, system-ui, sans-serif";
        x.textAlign = "center";
        x.textBaseline = "middle";
        x.fillText(String(9 - k), 64, 68);
        const t = new THREE.CanvasTexture(c);
        t.colorSpace = THREE.SRGBColorSpace;
        return t;
      }),
    [],
  );
}

type Presses = { key: number; at: number }[];

function Keyboard({ presses, onKey }: { presses: React.RefObject<Presses>; onKey: (digit: number) => void }) {
  const digits = useDigitTextures();
  const caps = useMemo(() => digits.map((t) => new THREE.MeshStandardMaterial({ map: t, roughness: 0.35 })), [digits]);
  const stem = useBrass(C.brass, 0.35);
  const ring = useBrass(C.gold, 0.25);
  const keys = useRef<(THREE.Group | null)[]>([]);
  const COLS = 6;
  const ROWS = 9;

  useFrame(() => {
    const now = performance.now() / 1000;
    keys.current.forEach((k, i) => {
      if (!k) return;
      const row = i % ROWS;
      const digit = 9 - row;
      const recent = presses.current?.filter((p) => p.key === digit && now - p.at < 0.25 && Math.floor(p.at * 7) % COLS === Math.floor(i / ROWS)) ?? [];
      const target = recent.length ? -0.045 : 0;
      k.position.y += (target - k.position.y) * 0.5;
    });
  });

  return (
    <group position={[0, 0.86, -0.02]} rotation-x={0.29}>
      {Array.from({ length: COLS * ROWS }, (_, i) => {
        const col = Math.floor(i / ROWS);
        const row = i % ROWS;
        return (
          <group
            key={i}
            ref={(el) => {
              keys.current[i] = el;
            }}
            position={[(col - (COLS - 1) / 2) * 0.2, 0.02, (row - (ROWS - 1) / 2) * 0.125]}
            onPointerDown={(e: ThreeEvent<PointerEvent>) => {
              e.stopPropagation();
              onKey(9 - row);
            }}
          >
            <mesh material={stem} position-y={-0.04}>
              <cylinderGeometry args={[0.018, 0.018, 0.1, 8]} />
            </mesh>
            <mesh material={ring} position-y={0.012}>
              <cylinderGeometry args={[0.062, 0.064, 0.026, 24]} />
            </mesh>
            <mesh material={caps[row]} position-y={0.027} rotation-x={-Math.PI / 2}>
              <circleGeometry args={[0.054, 24]} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

function Crank({ pull }: { pull: React.RefObject<number> }) {
  const g = useRef<THREE.Group>(null);
  const brass = useBrass(C.brass, 0.25);
  const gold = useBrass(C.gold, 0.18);
  const black = useEnamel("#10161f", 0.3);
  useFrame(() => {
    if (g.current) g.current.rotation.x = -0.4 + (pull.current ?? 0) * 1.3;
  });
  return (
    <group position={[0.86, 0.6, -0.25]}>
      <mesh rotation-z={Math.PI / 2} material={gold}>
        <cylinderGeometry args={[0.11, 0.11, 0.08, 32]} />
      </mesh>
      <group ref={g}>
        <mesh position={[0.06, 0.42, 0]} material={brass}>
          <cylinderGeometry args={[0.022, 0.03, 0.84, 16]} />
        </mesh>
        <mesh position={[0.06, 0.88, 0]} material={black}>
          <sphereGeometry args={[0.07, 24, 24]} />
        </mesh>
      </group>
    </group>
  );
}

function Machine({ printed, presses, pull, onKey }: { printed: number; presses: React.RefObject<Presses>; pull: React.RefObject<number>; onKey: (d: number) => void }) {
  const navy = useEnamel(C.navy, 0.28);
  const night = useEnamel("#0e1a2b", 0.35);
  const gold = useBrass(C.gold, 0.2);
  const brass = useBrass(C.brass, 0.3);
  const chrome = useMemo(() => new THREE.MeshStandardMaterial({ color: "#d9dde4", metalness: 1, roughness: 0.15 }), []);
  const { texture, draw } = useTape();
  const tapeGeo = useMemo(() => tapeGeometry(), []);
  const paper = useMemo(() => new THREE.MeshStandardMaterial({ map: texture, roughness: 0.9, side: THREE.DoubleSide }), [texture]);
  const rollPaper = useMemo(() => new THREE.MeshStandardMaterial({ color: "#f3ecdc", roughness: 0.9 }), []);
  const plate = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = 512;
    c.height = 96;
    const x = c.getContext("2d")!;
    const g = x.createLinearGradient(0, 0, 0, 96);
    g.addColorStop(0, "#f0d58f");
    g.addColorStop(1, "#b98d3e");
    x.fillStyle = g;
    x.fillRect(0, 0, 512, 96);
    x.fillStyle = "#1d3a63";
    x.font = "700 46px Georgia, serif";
    x.textAlign = "center";
    x.textBaseline = "middle";
    x.fillText("GH²  ·  EDGE", 256, 50);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return new THREE.MeshStandardMaterial({ map: t, metalness: 0.8, roughness: 0.3 });
  }, []);

  useEffect(() => draw(printed), [printed, draw]);

  // Wedge-shaped body: a side profile extruded across the width.
  const body = useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(-0.95, 0);
    s.lineTo(0.95, 0);
    s.quadraticCurveTo(1.02, 0, 1.0, 0.08);
    s.lineTo(0.78, 0.48);
    s.quadraticCurveTo(0.7, 0.62, 0.52, 0.66);
    s.lineTo(-0.55, 0.98);
    s.quadraticCurveTo(-0.72, 1.02, -0.8, 0.9);
    s.lineTo(-0.98, 0.1);
    s.quadraticCurveTo(-1.0, 0, -0.95, 0);
    const g = new THREE.ExtrudeGeometry(s, { depth: 1.5, bevelEnabled: true, bevelThickness: 0.05, bevelSize: 0.05, bevelSegments: 6, curveSegments: 24 });
    g.translate(0, 0, -0.75);
    g.rotateY(-Math.PI / 2);
    return g;
  }, []);

  return (
    <group>
      <mesh geometry={body} material={navy} castShadow receiveShadow />
      {/* gold pin-stripe along the sides */}
      {[-0.81, 0.81].map((x) => (
        <mesh key={x} position={[x, 0.08, 0]} material={gold}>
          <boxGeometry args={[0.01, 0.02, 1.9]} />
        </mesh>
      ))}
      {/* base plinth */}
      <RoundedBox args={[1.8, 0.12, 2.2]} radius={0.04} position={[0, -0.04, 0]} material={night} receiveShadow />
      {/* keyboard deck */}
      <mesh position={[0, 0.84, -0.02]} rotation-x={0.29} material={night}>
        <boxGeometry args={[1.32, 0.02, 1.22]} />
      </mesh>
      <Keyboard presses={presses} onKey={onKey} />
      {/* brand plate */}
      <mesh position={[0, 0.28, 0.955]} rotation-x={-0.5} material={plate}>
        <planeGeometry args={[0.8, 0.15]} />
      </mesh>
      {/* roll holder and paper roll */}
      {[-0.42, 0.42].map((x) => (
        <mesh key={x} position={[x, 1.12, -0.72]} material={chrome}>
          <boxGeometry args={[0.03, 0.34, 0.06]} />
        </mesh>
      ))}
      <mesh position={[0, 1.22, -0.78]} rotation-z={Math.PI / 2} material={rollPaper}>
        <cylinderGeometry args={[0.17, 0.17, 0.62, 48]} />
      </mesh>
      <mesh position={[0, 1.22, -0.78]} rotation-z={Math.PI / 2} material={brass}>
        <cylinderGeometry args={[0.03, 0.03, 0.9, 12]} />
      </mesh>
      {/* print head bar */}
      <mesh position={[0, 1.06, -0.36]} rotation-z={Math.PI / 2} material={chrome}>
        <cylinderGeometry args={[0.045, 0.045, 0.8, 24]} />
      </mesh>
      <mesh geometry={tapeGeo} material={paper} castShadow />
      <Crank pull={pull} />
    </group>
  );
}

function Scene(props: { printed: number; presses: React.RefObject<Presses>; pull: React.RefObject<number>; onKey: (d: number) => void }) {
  const { progress, pointer, mobile } = useHero();
  const rig = useRef<THREE.Group>(null);
  useFrame((state, dt) => {
    const p = progress.current ?? 0;
    const px = pointer.current?.x ?? 0;
    const py = pointer.current?.y ?? 0;
    if (rig.current) {
      rig.current.rotation.y = damp(rig.current.rotation.y, -0.55 + p * 0.7 + px * 0.12, 3, dt);
      rig.current.rotation.x = damp(rig.current.rotation.x, 0.05 - py * 0.05, 3, dt);
      rig.current.position.x = damp(rig.current.position.x, mobile ? 0 : 1.9, 3, dt);
      rig.current.position.y = mobile ? 0.1 : -1.0;
    }
    state.camera.lookAt(mobile ? 0 : 0.6, mobile ? -0.6 : 0.4, 0);
  });
  return (
    <>
      <color attach="background" args={["#0b1524"]} />
      <Studio intensity={1.1} />
      <ambientLight intensity={0.15} />
      <spotLight position={[3, 7, 5]} angle={0.55} penumbra={1} intensity={120} color="#fff0d6" castShadow shadow-mapSize={[1024, 1024]} />
      <pointLight position={[-4, 2, -3]} intensity={12} color="#6f8fd0" />
      <group ref={rig} scale={mobile ? 0.8 : 1.15}>
        <Machine {...props} />
        <ContactShadows position={[0, -0.1, 0]} scale={6} blur={2.6} opacity={0.6} far={2} />
      </group>
      <Effects bloom={0.3} threshold={0.92} />
    </>
  );
}

export default function MachineHero() {
  const [sound, setSound] = useState(false);
  const { clack, bell } = useClack(sound);
  const [scrollLines, setScrollLines] = useState(0);
  const [manualLines, setManualLines] = useState(0);
  const presses = useRef<Presses>([]);
  const pull = useRef(0);
  const printed = Math.min(TOTAL_STEPS, Math.max(scrollLines, manualLines));
  const lastPrinted = useRef(0);

  const pressKey = useCallback(
    (digit: number) => {
      presses.current = [...presses.current.slice(-20), { key: digit, at: performance.now() / 1000 }];
      clack(0.9 + Math.random() * 0.2);
    },
    [clack],
  );

  // Each new printed line: press a few keys, pull the crank, clack (and ring at the total).
  useEffect(() => {
    if (printed === lastPrinted.current) return;
    const forward = printed > lastPrinted.current;
    lastPrinted.current = printed;
    if (!forward) return;
    const seq = [3, 7, 1].map((d, k) => setTimeout(() => pressKey(d), k * 70));
    let raf = 0;
    const start = performance.now();
    const anim = () => {
      const t = (performance.now() - start) / 420;
      pull.current = t < 0.5 ? t * 2 : Math.max(0, 2 - t * 2);
      if (t < 1) raf = requestAnimationFrame(anim);
      else pull.current = 0;
    };
    raf = requestAnimationFrame(anim);
    const done = setTimeout(() => (printed === TOTAL_STEPS ? bell() : clack(0.6)), 260);
    return () => {
      seq.forEach(clearTimeout);
      clearTimeout(done);
      cancelAnimationFrame(raf);
    };
  }, [printed, pressKey, bell, clack]);

  // Keyboard: digits press keys, Enter prints the next line.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (/^[1-9]$/.test(e.key)) pressKey(Number(e.key));
      if (e.key === "Enter") setManualLines((m) => Math.min(TOTAL_STEPS, Math.max(m, scrollLines) + 1));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [pressKey, scrollLines]);

  return (
    <HeroFrame
      label="La machine à calculer"
      scroll={1.6}
      shadows
      camera={{ position: [0, 1.6, 8], fov: 34 }}
      scene={<Scene printed={printed} presses={presses} pull={pull} onKey={pressKey} />}
    >
      <ScrollLines onChange={setScrollLines} />
      <LeftLayout>
        <HeroCopy
          eyebrow="GH² EDGE · Simultaneous resolution"
          title={
            <>
              Seven entries. <span className="text-gold">One total.</span>
            </>
          }
          lead="Retirement isn't a single sum. It's seven decisions added up in the right order. Scroll and watch the machine run them."
          secondary="See GH² EDGE"
        >
          <p className="mt-4 text-[12px] opacity-55">Nothing here is a calculation of your money. Illustration only.</p>
        </HeroCopy>
      </LeftLayout>
      <div className="absolute top-24 right-[var(--gutter)] flex items-center gap-2">
        <span className="hidden rounded-full border border-white/12 px-3 py-1.5 text-[11.5px] opacity-75 md:inline">Keys 1–9 · Enter prints</span>
        <button
          onClick={() => setSound((s) => !s)}
          aria-pressed={sound}
          className="rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-[12px] backdrop-blur transition-colors hover:bg-white/10"
        >
          {sound ? "Sound on" : "Sound off"}
        </button>
      </div>
      <ScrollCue label="Scroll to print" />
    </HeroFrame>
  );
}

/** Converts scroll progress into a number of printed lines. */
function ScrollLines({ onChange }: { onChange: (n: number) => void }) {
  const { progress, reduced } = useHero();
  useEffect(() => {
    let raf = 0;
    let last = -1;
    const tick = () => {
      const n = reduced ? TOTAL_STEPS : Math.floor(range(progress.current ?? 0, 0.04, 0.9) * TOTAL_STEPS + 0.0001);
      if (n !== last) {
        last = n;
        onChange(n);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [progress, reduced, onChange]);
  return null;
}
