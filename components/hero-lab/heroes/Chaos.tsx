"use client";
/* eslint-disable react-hooks/immutability -- three.js materials and uniforms are updated every frame inside useFrame, as R3F intends. */

/**
 * 07 · Le chaos qui se résout
 * A whirlwind of paperwork: statements, notices, forms (no readable text).
 * Scrolling calms the storm: every sheet lands, tile by tile, into one clear
 * path toward the horizon. Seven gold tiles mark the seven decisions.
 */

import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { Beat, HeroFrame, ScrollCue, range, useHero } from "../shared/frame";
import { HeroCopy, LeftLayout } from "../shared/copy";
import { C, Effects, Studio } from "../shared/look";

const N = 1400;
const LANES = 7;
const GOLD = [0.08, 0.22, 0.36, 0.5, 0.64, 0.78, 0.92];

/** A sheet of paper: soft cream with grey "text lines" and a header block. Nothing readable. */
function usePaperTexture() {
  return useMemo(() => {
    const c = document.createElement("canvas");
    c.width = 128;
    c.height = 176;
    const x = c.getContext("2d")!;
    x.fillStyle = "#f4efe4";
    x.fillRect(0, 0, 128, 176);
    x.fillStyle = "#1d3a63";
    x.globalAlpha = 0.55;
    x.fillRect(12, 12, 42, 9);
    x.globalAlpha = 0.22;
    x.fillStyle = "#0e1a2b";
    for (let y = 34; y < 160; y += 9) x.fillRect(12, y, 30 + ((y * 37) % 74), 3);
    x.globalAlpha = 0.3;
    x.fillRect(80, 140, 36, 18);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 4;
    return t;
  }, []);
}

function Sheets() {
  const { progress, reduced, mobile } = useHero();
  const mesh = useRef<THREE.InstancedMesh>(null);
  const tex = usePaperTexture();
  const material = useMemo(
    () => new THREE.MeshStandardMaterial({ map: tex, roughness: 0.75, metalness: 0, side: THREE.DoubleSide, emissive: new THREE.Color("#000000") }),
    [tex],
  );
  const geo = useMemo(() => {
    const g = new THREE.PlaneGeometry(0.26, 0.36, 2, 3);
    // a little curl so sheets catch the light
    const pos = g.attributes.position;
    for (let k = 0; k < pos.count; k++) pos.setZ(k, Math.pow(pos.getX(k) / 0.13, 2) * 0.02);
    g.computeVertexNormals();
    return g;
  }, []);

  // The path: a gentle S curve toward the horizon.
  const path = useMemo(
    () =>
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(0.6, -1.6, 4.5),
        new THREE.Vector3(1.6, -1.6, 1.5),
        new THREE.Vector3(0.2, -1.6, -2),
        new THREE.Vector3(1.8, -1.6, -6),
        new THREE.Vector3(0.8, -1.6, -11),
      ]),
    [],
  );

  const data = useMemo(() => {
    // seeded random, so the storm is the same on every render
    let seed = 7;
    const rnd = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };
    const rows = Math.ceil(N / LANES);
    const items = Array.from({ length: N }, (_, i) => {
      // storm: points on a tall vortex
      const r = 0.6 + Math.pow(rnd(), 0.7) * 2.6;
      const a = rnd() * Math.PI * 2;
      const y = (rnd() - 0.5) * 5.4 + 0.4;
      // path: tiles laid in rows
      const row = Math.floor(i / LANES);
      const lane = i % LANES;
      const s = row / rows;
      const p = path.getPointAt(s);
      const tan = path.getTangentAt(s);
      const side = new THREE.Vector3(-tan.z, 0, tan.x).normalize();
      const off = (lane - (LANES - 1) / 2) * 0.29;
      const target = p.clone().addScaledVector(side, off);
      const yaw = Math.atan2(tan.x, tan.z);
      const isGold = lane === 3 && GOLD.some((g) => Math.abs(g - s) < 0.5 / rows);
      return { r, a, y, spin: new THREE.Vector3(rnd(), rnd(), rnd()).multiplyScalar(2), speed: 0.15 + rnd() * 0.35, target, yaw, delay: s * 0.45 + rnd() * 0.08, isGold };
    });
    return items;
  }, [path]);

  const colors = useMemo(() => {
    const arr = new Float32Array(N * 3);
    const cream = new THREE.Color("#ffffff");
    const gold = new THREE.Color(C.gold).multiplyScalar(1.6);
    data.forEach((d, i) => (d.isGold ? gold : cream).toArray(arr, i * 3));
    return arr;
  }, [data]);

  const o = useMemo(() => new THREE.Object3D(), []);
  const q1 = useMemo(() => new THREE.Quaternion(), []);
  const q2 = useMemo(() => new THREE.Quaternion(), []);
  const e = useMemo(() => new THREE.Euler(), []);
  const ready = useRef(false);

  useFrame((state) => {
    const m = mesh.current;
    if (!m) return;
    if (!ready.current) {
      m.instanceColor = new THREE.InstancedBufferAttribute(colors, 3);
      ready.current = true;
    }
    const t = state.clock.elapsedTime;
    const P = reduced ? 1 : range(progress.current ?? 0, 0.05, 0.85);
    const shift = mobile ? 0 : 2.4;
    for (let i = 0; i < N; i++) {
      const d = data[i];
      const k = THREE.MathUtils.smoothstep(P, d.delay, d.delay + 0.45);
      // storm position
      const a = d.a + t * d.speed;
      const sx = Math.cos(a) * d.r + shift + 0.6;
      const sz = Math.sin(a) * d.r - 1.5;
      const sy = d.y + Math.sin(t * 0.7 + i) * 0.25;
      // arc up a little while landing
      const lift = Math.sin(k * Math.PI) * 1.2;
      o.position.set(
        THREE.MathUtils.lerp(sx, d.target.x + (mobile ? 0 : 0.64), k),
        THREE.MathUtils.lerp(sy, d.target.y + (d.isGold ? 0.03 : 0), k) + lift,
        THREE.MathUtils.lerp(sz, d.target.z, k),
      );
      e.set(d.spin.x * t + i, d.spin.y * t, d.spin.z * t);
      q1.setFromEuler(e);
      e.set(-Math.PI / 2, 0, d.yaw);
      q2.setFromEuler(e);
      o.quaternion.copy(q1).slerp(q2, k);
      o.scale.setScalar(d.isGold ? 1 + k * 0.08 : 1);
      o.updateMatrix();
      m.setMatrixAt(i, o.matrix);
    }
    m.instanceMatrix.needsUpdate = true;
    material.emissive.setRGB(0, 0, 0);
  });

  return <instancedMesh ref={mesh} args={[geo, material, N]} frustumCulled={false} />;
}

/** Seven glowing markers that rise above the gold tiles once the path is laid. */
function Markers() {
  const { progress, reduced, mobile } = useHero();
  const group = useRef<THREE.Group>(null);
  const path = useMemo(
    () =>
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(0.6, -1.6, 4.5),
        new THREE.Vector3(1.6, -1.6, 1.5),
        new THREE.Vector3(0.2, -1.6, -2),
        new THREE.Vector3(1.8, -1.6, -6),
        new THREE.Vector3(0.8, -1.6, -11),
      ]),
    [],
  );
  useFrame((state) => {
    const P = reduced ? 1 : range(progress.current ?? 0, 0.78, 0.95);
    group.current?.children.forEach((c, i) => {
      const s = (c as THREE.Mesh).scale;
      const v = P * (0.8 + Math.sin(state.clock.elapsedTime * 2 + i) * 0.2);
      s.setScalar(Math.max(0.0001, v));
    });
  });
  return (
    <group ref={group} position-x={mobile ? 0 : 0.64}>
      {GOLD.map((g) => {
        const p = path.getPointAt(g);
        return (
          <mesh key={g} position={[p.x, p.y + 0.35, p.z]}>
            <sphereGeometry args={[0.06, 16, 16]} />
            <meshBasicMaterial color={[2.4, 1.9, 1.1]} toneMapped={false} />
          </mesh>
        );
      })}
    </group>
  );
}

function Scene() {
  const { progress, pointer } = useHero();
  useFrame((state) => {
    const p = range(progress.current ?? 0, 0.3, 1);
    const px = pointer.current?.x ?? 0;
    state.camera.position.set(1.2 + px * 0.3, 0.9 + p * 1.4, 7.5 - p * 0.5);
    state.camera.lookAt(1.2, -0.6 - p * 0.6, -2);
  });
  return (
    <>
      <color attach="background" args={["#0b1524"]} />
      <fog attach="fog" args={["#0b1524", 8, 20]} />
      <Studio intensity={0.7} />
      <ambientLight intensity={0.35} />
      <directionalLight position={[4, 8, 6]} intensity={2.2} color="#fff1d6" />
      <directionalLight position={[-6, 2, -4]} intensity={0.6} color="#7f9bd6" />
      <Sheets />
      <Markers />
      <Effects bloom={0.8} threshold={0.9} />
    </>
  );
}

export default function ChaosHero() {
  return (
    <HeroFrame label="Le chaos qui se résout" scroll={1.6} camera={{ position: [1.2, 0.9, 7.5], fov: 42 }} scene={<Scene />}>
      <LeftLayout>
        <Beat from={0} to={0.55}>
          <HeroCopy
            eyebrow="GH² Investments · Retirement planning"
            title={
              <>
                From a pile of paperwork <span className="text-gold">to one clear path.</span>
              </>
            }
            lead="Statements, notices, forms, deadlines. Retirement arrives as a storm of paper. We turn it into a path you can walk."
            secondary="See GH² EDGE"
          />
        </Beat>
      </LeftLayout>
      <Beat from={0.82} className="pointer-events-none absolute top-[16%] left-[var(--gutter)] max-w-md">
        <p className="text-[12px] font-semibold tracking-[0.24em] text-gold uppercase">GH² EDGE</p>
        <p className="mt-3 font-heading text-[clamp(1.8rem,3.2vw,3rem)] leading-[1.04]">
          Seven decisions, laid out <span className="text-gold">in order.</span>
        </p>
      </Beat>
      <ScrollCue label="Scroll to calm it" />
    </HeroFrame>
  );
}
