"use client";
/* eslint-disable react-hooks/immutability -- three.js materials and uniforms are updated every frame inside useFrame, as R3F intends. */

/**
 * 10 · La ligne de vie
 * A glowing horizon from 55 to 95. Drag the sun (or scroll) along the years:
 * gold gates mark the ages where the rules change, and they light up as the
 * sun passes. The sky warms as life goes on. Ages are general and illustrative.
 */

import NumberFlow from "@number-flow/react";
import { MeshReflectorMaterial } from "@react-three/drei";
import { useFrame, type ThreeEvent } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { Tag } from "../shared/tags";
import { HeroFrame, damp, range, useHero } from "../shared/frame";
import { HeroLegal } from "../shared/copy";
import { C, Effects } from "../shared/look";

const MIN = 55;
const MAX = 95;
const SPAN = 15; // world units from 55 to 95
const xOf = (age: number) => ((age - MIN) / (MAX - MIN) - 0.5) * SPAN;
const ageOf = (x: number) => THREE.MathUtils.clamp(MIN + (x / SPAN + 0.5) * (MAX - MIN), MIN, MAX);

const GATES = [
  { age: 59.5, label: "59½", note: "Early-withdrawal rules ease" },
  { age: 62, label: "62", note: "Social Security can start" },
  { age: 65, label: "65", note: "Medicare begins" },
  { age: 67, label: "67", note: "Full retirement age, for many" },
  { age: 70, label: "70", note: "Last age to delay Social Security" },
  { age: 73, label: "73", note: "Required withdrawals begin" },
];

type Shared = { age: React.RefObject<number>; target: React.RefObject<number>; dragging: React.RefObject<boolean> };

function Sky({ age }: { age: React.RefObject<number> }) {
  const mat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        side: THREE.BackSide,
        depthWrite: false,
        uniforms: { uT: { value: 0 } },
        vertexShader: `varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }`,
        fragmentShader: `uniform float uT; varying vec3 vP;
          void main(){
            float h = clamp(vP.y, -0.1, 1.0);
            vec3 morningTop = vec3(0.05,0.1,0.2), morningHor = vec3(0.35,0.45,0.6);
            vec3 eveTop = vec3(0.07,0.05,0.12), eveHor = vec3(0.95,0.62,0.32);
            vec3 top = mix(morningTop, eveTop, uT);
            vec3 hor = mix(morningHor, eveHor, uT);
            vec3 col = mix(hor, top, smoothstep(0.0, 0.45, h));
            gl_FragColor = vec4(col, 1.0);
          }`,
      }),
    [],
  );
  useFrame(() => {
    mat.uniforms.uT.value = ((age.current ?? MIN) - MIN) / (MAX - MIN);
  });
  return (
    <mesh material={mat} scale={60}>
      <sphereGeometry args={[1, 48, 24]} />
    </mesh>
  );
}

function Gate({ age, label, note, shared }: { age: number; label: string; note: string; shared: Shared }) {
  const mat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: C.gold, metalness: 1, roughness: 0.25, emissive: new THREE.Color(C.gold), emissiveIntensity: 0 }),
    [],
  );
  const tag = useRef<HTMLDivElement>(null);
  useFrame((_, dt) => {
    const a = shared.age.current ?? MIN;
    const near = 1 - Math.min(1, Math.abs(a - age) / 2.2);
    const passed = a >= age ? 1 : 0;
    mat.emissiveIntensity = damp(mat.emissiveIntensity, 0.15 + passed * 0.5 + near * 2.2, 6, dt);
    if (tag.current) {
      tag.current.style.opacity = String(0.45 + passed * 0.3 + near * 0.25);
      tag.current.style.transform = `translateY(${-near * 6}px)`;
      const n = tag.current.lastElementChild as HTMLElement | null;
      if (n) n.style.opacity = String(range(near, 0.4, 0.9));
    }
  });
  return (
    <group position={[xOf(age), 0, 0]}>
      <mesh material={mat}>
        <torusGeometry args={[0.55, 0.022, 12, 64, Math.PI]} />
      </mesh>
      {[-0.55, 0.55].map((x) => (
        <mesh key={x} position={[x, -0.0, 0]} material={mat}>
          <sphereGeometry args={[0.04, 12, 12]} />
        </mesh>
      ))}
      <Tag position={[0, 0.9, 0]} center>
        <div ref={tag} className="text-center whitespace-nowrap text-[#f4efe4]" style={{ opacity: 0.4 }}>
          <div className="font-heading text-[18px] leading-none text-gold">{label}</div>
          <div className="mt-1 text-[11px] opacity-85">{note}</div>
        </div>
      </Tag>
    </group>
  );
}

function Sun({ shared }: { shared: Shared }) {
  const g = useRef<THREE.Group>(null);
  const core = useMemo(() => new THREE.MeshBasicMaterial({ color: new THREE.Color(2.2, 1.7, 1.0), toneMapped: false }), []);
  const halo = useMemo(() => new THREE.MeshBasicMaterial({ color: C.gold, transparent: true, opacity: 0.12, depthWrite: false }), []);
  useFrame(() => {
    const a = shared.age.current ?? MIN;
    const t = (a - MIN) / (MAX - MIN);
    if (g.current) g.current.position.set(xOf(a), 1.6 + Math.sin(t * Math.PI) * 1.4, -0.6);
  });
  const onDown = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    shared.dragging.current = true;
    document.body.style.cursor = "grabbing";
  };
  return (
    <group ref={g} onPointerDown={onDown} onPointerOver={() => (document.body.style.cursor = "grab")} onPointerOut={() => !shared.dragging.current && (document.body.style.cursor = "")}>
      <mesh material={core}>
        <sphereGeometry args={[0.32, 32, 32]} />
      </mesh>
      <mesh material={halo}>
        <sphereGeometry args={[0.6, 32, 32]} />
      </mesh>
      <pointLight intensity={8} distance={8} color="#ffcf8a" />
    </group>
  );
}

function Scene({ shared }: { shared: Shared }) {
  const { progress, reduced, pointer, mobile } = useHero();
  const dragPlane = useRef<THREE.Mesh>(null);
  const lastP = useRef(-1);

  useFrame((state, dt) => {
    const p = progress.current ?? 0;
    // scroll moves the sun, unless the visitor is dragging it
    if (!shared.dragging.current && Math.abs(p - lastP.current) > 0.001) {
      lastP.current = p;
      shared.target.current = reduced ? 67 : MIN + 4 + range(p, 0.02, 0.92) * (MAX - MIN - 6);
    }
    shared.age.current = damp(shared.age.current ?? MIN, shared.target.current ?? MIN, 5, dt);
    const px = pointer.current?.x ?? 0;
    const a = shared.age.current ?? MIN;
    const follow = mobile ? xOf(a) : xOf(a) - 2.2;
    state.camera.position.x = damp(state.camera.position.x, follow + px * 0.3, 2.5, dt);
    state.camera.lookAt(state.camera.position.x, 2.1, 0);
  });

  const onMove = (e: ThreeEvent<PointerEvent>) => {
    if (!shared.dragging.current) return;
    shared.target.current = ageOf(e.point.x);
  };

  useEffect(() => {
    const up = () => {
      shared.dragging.current = false;
      document.body.style.cursor = "";
    };
    window.addEventListener("pointerup", up);
    return () => window.removeEventListener("pointerup", up);
  }, [shared]);

  const line = useMemo(() => new THREE.MeshBasicMaterial({ color: new THREE.Color(1.6, 1.25, 0.75), toneMapped: false }), []);
  const ticks = useMemo(() => Array.from({ length: (MAX - MIN) / 5 + 1 }, (_, k) => MIN + k * 5), []);

  return (
    <>
      <fog attach="fog" args={["#0e1626", 14, 40]} />
      <Sky age={shared.age} />
      <ambientLight intensity={0.25} />
      {/* the horizon */}
      <mesh position={[0, 0.005, 0]} rotation-z={Math.PI / 2} material={line}>
        <cylinderGeometry args={[0.012, 0.012, SPAN + 6, 8]} />
      </mesh>
      {ticks.map((t) => (
        <group key={t} position={[xOf(t), 0, 0.5]}>
          <mesh position-y={0.04} material={line}>
            <boxGeometry args={[0.012, 0.08, 0.012]} />
          </mesh>
          <Tag position={[0, -0.28, 0]} center>
            <span className="text-[11px] text-[#f4efe4]/55 tabular-nums">{t}</span>
          </Tag>
        </group>
      ))}
      {GATES.map((g) => (
        <Gate key={g.label} {...g} shared={shared} />
      ))}
      <Sun shared={shared} />
      <mesh rotation-x={-Math.PI / 2} position-y={-0.01}>
        <planeGeometry args={[80, 80]} />
        <MeshReflectorMaterial blur={[200, 60]} resolution={512} mixBlur={0.8} mixStrength={6} mirror={0.8} color="#0b1322" metalness={0.5} roughness={0.85} depthScale={0} />
      </mesh>
      {/* invisible surface to drag the sun along */}
      <mesh ref={dragPlane} position={[0, 1.5, -0.6]} onPointerMove={onMove} visible={false}>
        <planeGeometry args={[60, 12]} />
      </mesh>
      <Effects bloom={1} threshold={0.7} />
    </>
  );
}

export default function LifelineHero() {
  const age = useRef(MIN + 4);
  const target = useRef(MIN + 4);
  const dragging = useRef(false);
  const shared = useMemo(() => ({ age, target, dragging }), []);
  const [shown, setShown] = useState(MIN + 4);

  useEffect(() => {
    let raf = 0;
    const tick = () => {
      const a = Math.round(age.current);
      setShown((s) => (s === a ? s : a));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const gate = [...GATES].reverse().find((g) => shown >= Math.floor(g.age));

  return (
    <HeroFrame label="La ligne de vie" scroll={1.4} background="#0e1626" camera={{ position: [1.4, 1.5, 11], fov: 38 }} scene={<Scene shared={shared} />}>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0e1626]/70 via-transparent to-[#0e1626]/60" />
      <div className="pointer-events-none absolute inset-x-0 top-0 px-[var(--gutter)] pt-28 md:pt-[16vh]">
        <div className="pointer-events-auto max-w-[40rem]">
          <p className="mb-5 text-[12px] font-semibold tracking-[0.24em] text-gold uppercase">GH² Investments · Retirement planning</p>
          <h1 className="font-heading text-[clamp(2.4rem,5vw,4.8rem)] leading-[0.98] tracking-[-0.02em]">
            Your retirement has <span className="text-gold">a timeline.</span>
          </h1>
          <p className="mt-5 max-w-[30rem] text-[clamp(1rem,1.25vw,1.15rem)] leading-relaxed opacity-85">
            Some ages open doors, others close them. Drag the sun across the years and see where the rules change.
          </p>
        </div>
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-24 flex flex-col gap-5 px-[var(--gutter)] md:bottom-20 md:flex-row md:items-end md:gap-10">
        <div className="flex items-end gap-4">
          <div className="font-heading text-[3.6rem] leading-none text-gold tabular-nums">
            <NumberFlow value={shown} />
          </div>
          <div className="pb-1.5 text-[13px] leading-snug opacity-85">
            {gate ? gate.note : "Years before the first milestone"}
            <span className="block text-[11px] opacity-55">General ages for illustration. Rules vary; not advice.</span>
          </div>
        </div>
        <a href="/say-hello" className="pointer-events-auto self-start rounded-full bg-gold px-6 py-3.5 text-[15px] font-semibold text-night transition-colors hover:bg-gold-light md:self-auto">
          Start a conversation →
        </a>
      </div>
      <div className="absolute bottom-8 left-[var(--gutter)] hidden md:block">
        <HeroLegal />
      </div>

    </HeroFrame>
  );
}
