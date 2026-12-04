"use client";
/* eslint-disable react-hooks/immutability -- three.js materials and uniforms are updated every frame inside useFrame, as R3F intends. */

/**
 * 09 · Le fil d'or tressé
 * Seven silk-gold threads float apart, each with its own rhythm.
 * Scroll (or the three tabs) braids them into one cord: stronger together.
 * The threads are bent on the GPU, so they stay smooth at any speed.
 */

import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { HeroFrame, ScrollCue, damp, range, useHero } from "../shared/frame";
import { HeroLegal } from "../shared/copy";
import { Effects, Studio } from "../shared/look";

const COUNT = 7;
const LENGTH = 14;
const TONES = ["#e9c77a", "#d8b66a", "#c9a24f", "#f1dca8", "#b98d3e", "#e2bd70", "#f4efe4"];

function Strand({ i, mix }: { i: number; mix: React.RefObject<number> }) {
  const uniforms = useMemo(() => ({ uTime: { value: 0 }, uMix: { value: 0 }, uIndex: { value: i } }), [i]);
  const geo = useMemo(() => {
    const path = new THREE.LineCurve3(new THREE.Vector3(-LENGTH / 2, 0, 0), new THREE.Vector3(LENGTH / 2, 0, 0));
    return new THREE.TubeGeometry(path, 420, 0.075, 18, false);
  }, []);
  const mat = useMemo(() => {
    const m = new THREE.MeshPhysicalMaterial({
      color: TONES[i],
      metalness: i === 6 ? 0.2 : 1,
      roughness: i === 6 ? 0.35 : 0.24,
      sheen: 1,
      sheenColor: new THREE.Color("#fff2cf"),
      sheenRoughness: 0.4,
      clearcoat: i === 6 ? 0.8 : 0,
    });
    m.onBeforeCompile = (shader) => {
      Object.assign(shader.uniforms, uniforms);
      shader.vertexShader = shader.vertexShader
        .replace(
          "#include <common>",
          `#include <common>
          uniform float uTime; uniform float uMix; uniform float uIndex;
          vec3 centre(float s){
            float ph = uIndex * 6.2831853 / 7.0;
            // loose: every thread drifts on its own wave
            vec3 loose = vec3(0.0,
              (uIndex - 3.0) * 0.55 + sin(s * (0.35 + uIndex * 0.04) + uTime * (0.4 + uIndex * 0.05) + uIndex) * 0.6,
              cos(s * (0.28 + uIndex * 0.03) + uTime * 0.35 + uIndex * 1.7) * 0.9);
            // braid: a tight seven-strand helix
            float w = 1.9;
            float r = 0.2 + 0.05 * sin(s * 3.0 * w + ph * 3.0);
            vec3 braid = vec3(0.0, cos(s * w + ph + uTime * 0.6) * r, sin(s * w + ph + uTime * 0.6) * r);
            float k = smoothstep(0.0, 1.0, clamp(uMix * 1.5 - (s / ${LENGTH.toFixed(1)} + 0.5) * 0.5, 0.0, 1.0));
            return mix(loose, braid, k);
          }`,
        )
        .replace(
          "#include <begin_vertex>",
          `vec3 transformed = vec3(position);
           transformed += centre(position.x);`,
        );
    };
    return m;
  }, [i, uniforms]);

  useFrame((state) => {
    uniforms.uTime.value = state.clock.elapsedTime;
    uniforms.uMix.value = mix.current ?? 0;
  });

  return <mesh geometry={geo} material={mat} frustumCulled={false} />;
}

function Scene({ target }: { target: React.RefObject<number> }) {
  const { pointer, mobile } = useHero();
  const mix = useRef(0);
  const group = useRef<THREE.Group>(null);
  useFrame((state, dt) => {
    mix.current = damp(mix.current, target.current ?? 0, 2.2, dt);
    const px = pointer.current?.x ?? 0;
    const py = pointer.current?.y ?? 0;
    if (group.current) {
      group.current.rotation.z = damp(group.current.rotation.z, (mobile ? 0.9 : 0.42) + py * 0.05, 3, dt);
      group.current.rotation.y = damp(group.current.rotation.y, -0.35 + px * 0.12, 3, dt);
      group.current.position.x = mobile ? 0 : 3.1;
    }
  });
  return (
    <>
      <color attach="background" args={["#0b1524"]} />
      <Studio intensity={1.5} />
      <spotLight position={[2, 6, 6]} angle={0.7} penumbra={1} intensity={80} color="#fff0d6" />
      <pointLight position={[-4, -3, 2]} intensity={14} color="#6f8fd0" />
      <group ref={group}>
        {Array.from({ length: COUNT }, (_, i) => (
          <Strand key={i} i={i} mix={mix} />
        ))}
      </group>
      <Effects bloom={0.45} threshold={0.88} />
    </>
  );
}

const TABS = [
  { k: "7", label: "decisions", at: 0, text: "Taxes, Social Security, Roth moves, health coverage, required withdrawals, Medicare premiums, early-withdrawal rules. Each with its own rhythm." },
  { k: "1", label: "picture", at: 0.5, text: "We weave them together, so a choice in one is checked against all the others." },
  { k: "0", label: "in isolation", at: 1, text: "No decision is made alone. That is the idea behind GH² EDGE." },
];

export default function BraidHero() {
  const { progressTarget, tab, setTab } = useBraidState();
  return (
    <HeroFrame label="Le fil d'or tressé" scroll={1.2} camera={{ position: [0, 0, 10], fov: 36 }} scene={<Scene target={progressTarget} />}>
      <ScrollSync target={progressTarget} onTab={setTab} />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0b1524]/85 via-[#0b1524]/30 to-transparent" />
      <div className="pointer-events-none absolute inset-0 flex flex-col justify-end px-[var(--gutter)] pt-28 pb-24 md:justify-center md:pb-10">
        <div className="pointer-events-auto max-w-[36rem]">
          <p className="mb-5 text-[12px] font-semibold tracking-[0.24em] text-gold uppercase">GH² EDGE · Simultaneous resolution</p>
          <h1 className="font-heading text-[clamp(2.6rem,5.6vw,5.4rem)] leading-[0.98] tracking-[-0.02em]">
            Stronger <span className="text-gold">woven together.</span>
          </h1>
          <div role="tablist" aria-label="The idea in three numbers" className="mt-8 flex gap-2">
            {TABS.map((t, k) => (
              <button
                key={t.k}
                role="tab"
                aria-selected={tab === k}
                onClick={() => {
                  setTab(k);
                  progressTarget.current = t.at;
                }}
                className={`rounded-2xl border px-4 py-3 text-left transition-colors ${tab === k ? "border-[#d8b66a]/60 bg-[#d8b66a]/10" : "border-white/12 hover:border-white/30"}`}
              >
                <span className="block font-heading text-[2rem] leading-none text-gold">{t.k}</span>
                <span className="mt-1 block text-[12.5px] opacity-80">{t.label}</span>
              </button>
            ))}
          </div>
          <p className="mt-5 min-h-[4.5em] max-w-[30rem] text-[clamp(1rem,1.25vw,1.12rem)] leading-relaxed opacity-85">{TABS[tab].text}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="/say-hello" className="rounded-full bg-gold px-6 py-3.5 text-[15px] font-semibold text-night transition-colors hover:bg-gold-light">
              Start a conversation →
            </a>
          </div>
        </div>
      </div>
      <div className="absolute bottom-8 left-[var(--gutter)] hidden md:block">
        <HeroLegal />
      </div>
      <ScrollCue />
    </HeroFrame>
  );
}

function useBraidState() {
  const progressTarget = useRef(0);
  const [tab, setTab] = useState(0);
  return { progressTarget, tab, setTab };
}

/** Scroll drives the braid (and the active tab); a tab click overrides it until the next scroll. */
function ScrollSync({ target, onTab }: { target: React.RefObject<number>; onTab: (k: number) => void }) {
  const { progress, reduced } = useHero();
  useEffect(() => {
    let raf = 0;
    let last = -1;
    const loop = () => {
      const p = reduced ? 1 : range(progress.current ?? 0, 0.05, 0.85);
      if (Math.abs(p - last) > 0.002) {
        last = p;
        target.current = p;
        onTab(p < 0.33 ? 0 : p < 0.8 ? 1 : 2);
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [progress, reduced, target, onTab]);
  return null;
}
