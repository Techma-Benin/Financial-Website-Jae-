"use client";
/* eslint-disable react-hooks/immutability -- three.js materials and uniforms are updated every frame inside useFrame, as R3F intends. */

/**
 * 06 · La question et la réponse
 * A heavy brass pendulum swings across the headline. Where it passes, the
 * visitor's question turns into GH²'s answer, and back. Grab it to swing it yourself.
 */

import { Trail } from "@react-three/drei";
import { useFrame, useThree, type ThreeEvent } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState, type RefObject } from "react";
import * as THREE from "three";
import { HeroFrame, useHero } from "../shared/frame";
import { HeroLegal } from "../shared/copy";
import { C, Effects, Studio, useBrass } from "../shared/look";

const PAIRS = [
  ["When should I claim Social Security?", "When it fits with everything else."],
  ["Should I move my savings to a Roth?", "Only after we look at your taxes and Medicare."],
  ["How much will I owe in taxes?", "That depends on six other decisions."],
  ["What about my Medicare premiums?", "They follow your income. So we plan both."],
];

const L = 8.2; // cable length
const PIVOT_Y = 7.4;

type Shared = { x: RefObject<number>; swings: RefObject<number> };

function Pendulum({ shared }: { shared: Shared }) {
  const { reduced, mobile } = useHero();
  const { camera, size, pointer, raycaster } = useThree();
  const bob = useRef<THREE.Group>(null);
  const cable = useRef<THREE.Mesh>(null);
  const state = useRef({ th: -0.55, w: 0, drag: false, lastSign: -1 });
  const gold = useBrass(C.gold, 0.32);
  const brass = useBrass(C.brass, 0.38);
  const plane = useMemo(() => new THREE.Plane(new THREE.Vector3(0, 0, 1), 0), []);
  const hit = useMemo(() => new THREE.Vector3(), []);
  const v = useMemo(() => new THREE.Vector3(), []);
  const amp = mobile ? 0.36 : 0.6;

  // A teardrop bob turned on a lathe.
  const bobGeo = useMemo(() => {
    const pts: THREE.Vector2[] = [];
    for (let k = 0; k <= 40; k++) {
      const t = k / 40;
      const y = -t * 1.25;
      const r = Math.sin(Math.pow(t, 0.75) * Math.PI) * 0.42 * (1 - t * 0.25);
      pts.push(new THREE.Vector2(Math.max(0.0001, r), y));
    }
    return new THREE.LatheGeometry(pts, 64);
  }, []);

  useEffect(() => {
    const up = () => {
      state.current.drag = false;
      document.body.style.cursor = "";
    };
    window.addEventListener("pointerup", up);
    return () => window.removeEventListener("pointerup", up);
  }, []);

  useFrame((_, rawDt) => {
    const s = state.current;
    const dt = Math.min(rawDt, 1 / 30);
    if (reduced) {
      s.th = amp; // rest on the answer side
    } else if (s.drag) {
      raycaster.setFromCamera(pointer, camera);
      if (raycaster.ray.intersectPlane(plane, hit)) {
        const target = Math.atan2(hit.x, PIVOT_Y - hit.y);
        const prev = s.th;
        s.th = THREE.MathUtils.clamp(target, -1.1, 1.1);
        s.w = (s.th - prev) / Math.max(dt, 1e-3);
      }
    } else {
      // gravity + a soft drive that keeps the swing at its natural amplitude
      const g = 9.81 / L;
      const energy = 0.5 * s.w * s.w + g * (1 - Math.cos(s.th));
      const target = g * (1 - Math.cos(amp));
      const pump = (target - energy) * 0.9 * Math.sign(s.w || 1);
      s.w += (-g * Math.sin(s.th) + pump) * dt;
      s.th += s.w * dt;
    }
    const sign = Math.sign(s.th);
    if (sign !== s.lastSign && sign < 0 && !s.drag) shared.swings.current = (shared.swings.current ?? 0) + 1;
    if (sign !== 0) s.lastSign = sign;

    const bx = Math.sin(s.th) * L;
    const by = PIVOT_Y - Math.cos(s.th) * L;
    if (bob.current) {
      bob.current.position.set(bx, by, 0);
      bob.current.rotation.z = s.th;
      bob.current.rotation.y += rawDt * 0.4;
    }
    if (cable.current) {
      cable.current.position.set(bx / 2, (PIVOT_Y + by) / 2, 0);
      cable.current.rotation.z = s.th;
    }
    // screen x of the bob, 0 → 1
    v.set(bx, by, 0).project(camera);
    shared.x.current = (v.x + 1) / 2;
    void size;
  });

  const onDown = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    state.current.drag = true;
    document.body.style.cursor = "grabbing";
  };

  return (
    <>
      <mesh ref={cable} material={brass}>
        <cylinderGeometry args={[0.012, 0.012, L, 6]} />
      </mesh>
      <Trail width={1.2} length={5} color={C.gold} attenuation={(t) => t * t * 0.6} decay={1.5}>
        <group
          ref={bob}
          onPointerDown={onDown}
          onPointerOver={() => (document.body.style.cursor = "grab")}
          onPointerOut={() => !state.current.drag && (document.body.style.cursor = "")}
        >
          <mesh geometry={bobGeo} material={gold} position-y={0.1} />
          <mesh position-y={0.12} material={brass}>
            <cylinderGeometry args={[0.08, 0.12, 0.18, 24]} />
          </mesh>
          <mesh visible={false}>
            <sphereGeometry args={[0.9, 8, 8]} />
          </mesh>
        </group>
      </Trail>
      {/* pivot */}
      <mesh position-y={PIVOT_Y} material={gold}>
        <sphereGeometry args={[0.1, 16, 16]} />
      </mesh>
    </>
  );
}

function Scene({ shared }: { shared: Shared }) {
  return (
    <>
      <color attach="background" args={["#0b1524"]} />
      <Studio intensity={1.4} />
      <spotLight position={[0, 6, 8]} angle={0.6} penumbra={1} intensity={90} color="#fff0d6" />
      <group position-z={1.2}>
        <Pendulum shared={shared} />
      </group>
      <Effects bloom={0.3} threshold={0.97} />
    </>
  );
}

export default function PendulumHero() {
  const x = useRef(0.3);
  const swings = useRef(0);
  const shared = useMemo(() => ({ x, swings }), []);
  const answer = useRef<HTMLDivElement>(null);
  const question = useRef<HTMLHeadingElement>(null);
  const [pair, setPair] = useState(0);

  useEffect(() => {
    let raf = 0;
    let seen = 0;
    const tick = () => {
      const px = x.current ?? 0;
      if (answer.current && question.current) {
        const r = answer.current.getBoundingClientRect();
        const local = Math.min(1, Math.max(0, (px * window.innerWidth - r.left) / r.width));
        answer.current.style.clipPath = `inset(-20% ${(1 - local) * 100}% -20% 0)`;
        question.current.style.clipPath = `inset(-20% 0 -20% ${local * 100}%)`;
      }
      // change the question each time the pendulum comes back to the question side
      if ((swings.current ?? 0) !== seen) {
        seen = swings.current ?? 0;
        setPair((p) => (p + 1) % PAIRS.length);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const [q, a] = PAIRS[pair];
  const headline = "font-heading text-[clamp(2.2rem,5.4vw,5.2rem)] leading-[1.02] tracking-[-0.02em] max-w-[16ch] mx-auto";

  return (
    <HeroFrame label="La question et la réponse" scroll={0} camera={{ position: [0, 0, 12], fov: 36 }} scene={<Scene shared={shared} />}>
      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-[var(--gutter)] text-center">
        <p className="mb-6 text-[12px] font-semibold tracking-[0.24em] text-gold uppercase">Your question · Our answer</p>
        <div className="relative w-full">
          <h1 ref={question} className={`${headline} text-[#f4efe4]/90`} aria-label={`${q} ${a}`}>
            {q}
          </h1>
          <div ref={answer} aria-hidden className="absolute inset-0 flex items-center" style={{ clipPath: "inset(0 100% 0 0)" }}>
            <p className={`${headline} w-full text-gold`}>{a}</p>
          </div>
        </div>
        <p className="mt-8 max-w-[32rem] text-[clamp(1rem,1.25vw,1.15rem)] leading-relaxed opacity-80">
          Retirement questions rarely have one-line answers. Each one swings back to the others. Grab the pendulum.
        </p>
        <div className="pointer-events-auto mt-9 flex flex-wrap justify-center gap-3">
          <a href="/say-hello" className="rounded-full bg-gold px-6 py-3.5 text-[15px] font-semibold text-night transition-colors hover:bg-gold-light">
            Ask us yours →
          </a>
          <a href="/gh2-edge" className="rounded-full border border-current/30 px-6 py-3.5 text-[15px] font-semibold transition-colors hover:border-current/70">
            About GH² EDGE
          </a>
        </div>
      </div>
      <div className="absolute bottom-8 left-[var(--gutter)] hidden md:block">
        <HeroLegal />
      </div>
    </HeroFrame>
  );
}
