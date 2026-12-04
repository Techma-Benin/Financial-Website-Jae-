"use client";


/**
 * 02 · Le simulateur en vitrine
 * A big, direct headline (PayUp-style clarity) next to a working instrument:
 * pick a Social Security claiming age, see the other six decisions react.
 * The brass dial behind the card turns with the age and can be turned by hand.
 * Everything is illustrative: no amounts, no advice.
 */

import NumberFlow from "@number-flow/react";
import { useFrame, type ThreeEvent } from "@react-three/fiber";
import { useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { HeroFrame, damp, useHero } from "../shared/frame";
import { HeroLegal } from "../shared/copy";
import { C, Effects, Studio, useBrass, useEnamel } from "../shared/look";

const MIN = 62;
const MAX = 70;

/** Purely illustrative shapes: how much each area "moves" with the claiming age. */
const ROWS: { label: string; f: (t: number) => number; low: string; high: string }[] = [
  { label: "Social Security", f: (t) => 0.25 + 0.7 * t, low: "Smaller checks", high: "Larger checks" },
  { label: "Taxes", f: (t) => 0.75 - 0.45 * t + 0.25 * t * t, low: "Lighter", high: "Heavier" },
  { label: "Moving savings to Roth", f: (t) => 0.2 + 0.7 * t, low: "Less room", high: "More room" },
  { label: "Savings drawn early", f: (t) => 0.15 + 0.75 * t, low: "Drawn less", high: "Drawn more" },
  { label: "Required withdrawals", f: (t) => 0.8 - 0.5 * t, low: "Smaller", high: "Larger" },
  { label: "Medicare premiums", f: (t) => 0.7 - 0.35 * t, low: "Lower risk", high: "Higher risk" },
  { label: "Health coverage", f: (t) => 0.35 + 0.15 * Math.sin(t * 3), low: "Simpler", high: "Busier" },
];

function Dial({ value, onTurn }: { value: number; onTurn: (v: number) => void }) {
  const { reduced, mobile, pointer } = useHero();
  const group = useRef<THREE.Group>(null);
  const face = useRef<THREE.Group>(null);
  const drag = useRef<{ a: number; v: number } | null>(null);
  const gold = useBrass(C.gold, 0.24);
  const brass = useBrass(C.brass, 0.38);
  const navy = useEnamel(C.navy, 0.35);
  const night = useEnamel("#0b1524", 0.5);

  // Stepped bezel profile, turned on a lathe.
  const bezel = useMemo(() => {
    const pts = [
      [2.15, -0.18],
      [2.3, -0.12],
      [2.32, 0.05],
      [2.22, 0.12],
      [2.18, 0.2],
      [2.02, 0.22],
      [1.98, 0.14],
      [1.9, 0.12],
    ].map(([x, y]) => new THREE.Vector2(x, y));
    const g = new THREE.LatheGeometry(pts, 160);
    g.rotateX(Math.PI / 2);
    return g;
  }, []);

  const knurl = useMemo(() => {
    const m = new THREE.Matrix4();
    const list: THREE.Matrix4[] = [];
    for (let i = 0; i < 90; i++) {
      const a = (i / 90) * Math.PI * 2;
      list.push(m.clone().makeRotationZ(a).setPosition(Math.cos(a) * 2.31, Math.sin(a) * 2.31, 0));
    }
    return list;
  }, []);

  const ticks = useMemo(() => {
    const list: { m: THREE.Matrix4; big: boolean }[] = [];
    for (let i = 0; i < 72; i++) {
      const a = (i / 72) * Math.PI * 2;
      const big = i % 9 === 0;
      const r = big ? 1.66 : 1.72;
      const m = new THREE.Matrix4().makeRotationZ(a).setPosition(Math.cos(a) * r, Math.sin(a) * r, 0.06);
      list.push({ m, big });
    }
    return list;
  }, []);

  const knurlRef = useRef<THREE.InstancedMesh>(null);
  const tickRef = useRef<THREE.InstancedMesh>(null);
  const bigRef = useRef<THREE.InstancedMesh>(null);
  const ready = useRef(false);

  useFrame((state, dt) => {
    if (!ready.current && knurlRef.current && tickRef.current && bigRef.current) {
      knurl.forEach((m, i) => knurlRef.current!.setMatrixAt(i, m));
      let a = 0;
      let b = 0;
      ticks.forEach((t) => (t.big ? bigRef.current!.setMatrixAt(a++, t.m) : tickRef.current!.setMatrixAt(b++, t.m)));
      knurlRef.current.instanceMatrix.needsUpdate = true;
      tickRef.current.instanceMatrix.needsUpdate = true;
      bigRef.current.instanceMatrix.needsUpdate = true;
      ready.current = true;
    }
    const t = (value - MIN) / (MAX - MIN);
    const target = -t * Math.PI * 1.5;
    if (face.current) face.current.rotation.z = reduced ? target : damp(face.current.rotation.z, target, 6, dt);
    if (group.current) {
      const px = pointer.current?.x ?? 0;
      const py = pointer.current?.y ?? 0;
      group.current.rotation.y = damp(group.current.rotation.y, -0.42 + px * 0.08, 3, dt);
      group.current.rotation.x = damp(group.current.rotation.x, 0.12 - py * 0.06, 3, dt);
      group.current.position.y = Math.sin(state.clock.elapsedTime * 0.6) * 0.05;
    }
  });

  const angleOf = (e: ThreeEvent<PointerEvent>) => {
    const local = face.current!.parent!.worldToLocal(e.point.clone());
    return Math.atan2(local.y, local.x);
  };
  const onDown = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    (e.target as unknown as Element)?.setPointerCapture?.(e.pointerId);
    drag.current = { a: angleOf(e), v: value };
    document.body.style.cursor = "grabbing";
  };
  const onMove = (e: ThreeEvent<PointerEvent>) => {
    if (!drag.current) return;
    let d = angleOf(e) - drag.current.a;
    if (d > Math.PI) d -= Math.PI * 2;
    if (d < -Math.PI) d += Math.PI * 2;
    const v = drag.current.v - (d / (Math.PI * 1.5)) * (MAX - MIN);
    const clamped = Math.round(Math.min(MAX, Math.max(MIN, v)));
    if (clamped !== value) onTurn(clamped);
  };
  const onUp = () => {
    drag.current = null;
    document.body.style.cursor = "";
  };

  return (
    <group ref={group} position={mobile ? [0, 2.2, -2] : [2.4, -0.2, -1.2]} scale={mobile ? 0.75 : 1.15}>
      {/* back plate */}
      <mesh position-z={-0.25} rotation-x={Math.PI / 2} material={night}>
        <cylinderGeometry args={[2.6, 2.6, 0.2, 128]} />
      </mesh>
      <mesh geometry={bezel} material={gold} />
      <instancedMesh ref={knurlRef} args={[undefined, undefined, 90]} material={brass}>
        <boxGeometry args={[0.035, 0.05, 0.3]} />
      </instancedMesh>
      <group
        ref={face}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerOver={() => (document.body.style.cursor = "grab")}
        onPointerOut={() => !drag.current && (document.body.style.cursor = "")}
      >
        <mesh rotation-x={Math.PI / 2} material={navy}>
          <cylinderGeometry args={[1.9, 1.9, 0.1, 128]} />
        </mesh>
        <instancedMesh ref={tickRef} args={[undefined, undefined, 64]} material={gold}>
          <boxGeometry args={[0.12, 0.018, 0.02]} />
        </instancedMesh>
        <instancedMesh ref={bigRef} args={[undefined, undefined, 8]} material={gold}>
          <boxGeometry args={[0.26, 0.04, 0.03]} />
        </instancedMesh>
        {/* concentric grooves */}
        {[1.35, 1.05].map((r) => (
          <mesh key={r} position-z={0.055} material={brass}>
            <torusGeometry args={[r, 0.008, 8, 160]} />
          </mesh>
        ))}
        {/* the handle */}
        <mesh position-z={0.18} rotation-x={Math.PI / 2} material={gold}>
          <cylinderGeometry args={[0.55, 0.62, 0.26, 96]} />
        </mesh>
        <mesh position={[0, 0, 0.32]} material={brass}>
          <boxGeometry args={[1.5, 0.22, 0.14]} />
        </mesh>
        <mesh position={[0.62, 0, 0.32]} material={gold}>
          <sphereGeometry args={[0.13, 32, 16]} />
        </mesh>
        {/* pointer mark */}
        <mesh position={[0, 1.5, 0.08]} material={gold}>
          <coneGeometry args={[0.07, 0.2, 3]} />
        </mesh>
      </group>
      {/* fixed index at the top */}
      <mesh position={[0, 2.08, 0.25]} rotation-z={Math.PI} material={gold}>
        <coneGeometry args={[0.08, 0.22, 3]} />
      </mesh>
    </group>
  );
}

function Scene({ value, onTurn }: { value: number; onTurn: (v: number) => void }) {
  return (
    <>
      <color attach="background" args={["#0b1524"]} />
      <Studio intensity={1.1} />
      <spotLight position={[-3, 5, 7]} angle={0.6} penumbra={1} intensity={80} color="#ffe2b0" />
      <pointLight position={[5, -2, 2]} intensity={8} color="#6f8fd0" />
      <Dial value={value} onTurn={onTurn} />
      <Effects bloom={0.25} threshold={0.95} />
    </>
  );
}

export default function SimulatorHero() {
  const [age, setAge] = useState(65);
  const t = (age - MIN) / (MAX - MIN);
  return (
    <HeroFrame label="Le simulateur en vitrine" scroll={0} camera={{ position: [0, 0, 10], fov: 34 }} scene={<Scene value={age} onTurn={setAge} />}>
      <div className="pointer-events-none absolute inset-0 flex flex-col justify-end gap-8 px-[var(--gutter)] pt-28 pb-24 md:flex-row md:items-center md:justify-between md:pb-10">
        <div className="pointer-events-auto max-w-[44rem]">
          <p className="mb-5 text-[12px] font-semibold tracking-[0.24em] text-gold uppercase">GH² EDGE · Retirement, connected</p>
          <h1 className="font-heading text-[clamp(2.4rem,6.6vw,6.4rem)] leading-[0.95] tracking-[-0.02em]">
            One choice.
            <br />
            <span className="text-gold">Seven consequences.</span>
          </h1>
          <p className="mt-6 hidden max-w-[30rem] text-[clamp(1.02rem,1.3vw,1.2rem)] leading-relaxed opacity-85 md:block">
            Turn the dial. Claiming Social Security earlier or later quietly reshapes six other decisions.
          </p>
          <div className="mt-9 hidden flex-wrap gap-3 md:flex">
            <a href="/say-hello" className="rounded-full bg-gold px-6 py-3.5 text-[15px] font-semibold text-night transition-colors hover:bg-gold-light">
              Start a conversation →
            </a>
          </div>
        </div>

        <div className="pointer-events-auto w-full max-w-[24rem] rounded-3xl border border-white/12 bg-[#0e1a2b]/55 p-5 shadow-[0_30px_80px_-20px_rgba(0,0,0,.6)] backdrop-blur-2xl md:mr-[4vw]">
          <div className="flex items-baseline justify-between">
            <span className="text-[13px] opacity-75">Claim Social Security at</span>
            <span className="font-heading text-[2.6rem] leading-none text-gold tabular-nums">
              <NumberFlow value={age} />
            </span>
          </div>
          <input
            type="range"
            min={MIN}
            max={MAX}
            step={1}
            value={age}
            onChange={(e) => setAge(Number(e.target.value))}
            aria-label="Claiming age"
            className="mt-3 w-full accent-[#d8b66a]"
          />
          <div className="mt-1 flex justify-between text-[11px] opacity-50">
            <span>{MIN}</span>
            <span>{MAX}</span>
          </div>
          <ul className="mt-4 space-y-2.5">
            {ROWS.map((r, k) => {
              const v = Math.min(1, Math.max(0.05, r.f(t)));
              return (
                <li key={r.label} className={k > 3 ? "hidden md:block" : ""}>
                  <div className="flex justify-between text-[12.5px]">
                    <span>{r.label}</span>
                    <span className="opacity-60">{v > 0.55 ? r.high : r.low}</span>
                  </div>
                  <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-white/10">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#c9a24f] to-[#e9d9b4] transition-[width] duration-700 ease-[cubic-bezier(.22,1,.36,1)]"
                      style={{ width: `${v * 100}%` }}
                    />
                  </div>
                </li>
              );
            })}
          </ul>
          <p className="mt-4 text-[11px] leading-snug opacity-55">
            Illustration only, not advice. EDGE is not an active service or proven tool.
          </p>
        </div>
      </div>
      <div className="absolute bottom-8 left-[var(--gutter)] hidden md:block">
        <HeroLegal />
      </div>
    </HeroFrame>
  );
}
