"use client";
/* eslint-disable react-hooks/immutability -- three.js objects are updated every frame inside useFrame, as R3F intends. */

/**
 * 02 · Le bureau, vu du dessus
 * A real top-down photo of a clean light-oak desk (Pexels): keyboard, coffee,
 * wallet, empty wood below. Scrolling drops real A4 sheets onto it, one by one,
 * from above the camera; they settle into one neat pile. The sheets are the
 * scanned paper of Poly Haven's "office_notepads" (CC0), on slightly curled
 * planes, lit to match the photo and casting real shadows onto it.
 * Split layout: the copy sits beside the desk (below it on mobile), never on it.
 */

import { useGLTF } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Suspense, useMemo, useRef } from "react";
import * as THREE from "three";
import { HeroFrame, damp, useHero } from "../shared/frame";
import { GrainGradient } from "../shared/grain";
import { HEADLINE, HeroButtons, INTRO, QuickLinks, seg, useScrollFrame } from "../shared/home";

const PHOTO = "/hero-lab/desk-oak.webp";
const MODEL = "/models/office_notepads/office_notepads.gltf";
/** Width of desk shown in the photo panel, in metres. */
const VIEW_W = 0.6;
/** Where the pile lands, in metres from the centre of the panel (x right, z down). */
const PILE: [number, number] = [0.01, 0.115];

// Each sheet: which scan, where it comes from (x, z), its final turn, its start turn.
const SHEETS: [string, number, number, number, number][] = [
  ["office_notepads_a4_a", -0.7, -0.3, 0.06, -0.9],
  ["office_notepads_a4_b", 0.75, -0.2, -0.04, 0.8],
  ["office_notepads_a4_c", -0.6, 0.6, 0.1, 0.6],
  ["office_notepads_a4_a", 0.7, 0.5, -0.08, -0.7],
  ["office_notepads_a4_b", 0.1, -0.8, 0.03, 0.35],
  ["office_notepads_a4_c", -0.2, 0.9, -0.02, -0.4],
];

/** A slightly curled A4 sheet using the UV area of one scanned sheet of the model. */
function useSheet(name: string) {
  const { scene } = useGLTF(MODEL);
  return useMemo(() => {
    const src = scene.getObjectByName(name) as THREE.Mesh | undefined;
    const geo = new THREE.PlaneGeometry(0.21, 0.29, 16, 1);
    geo.rotateX(-Math.PI / 2);
    if (src) {
      const uv = src.geometry.getAttribute("uv");
      let u0 = Infinity;
      let u1 = -Infinity;
      let v0 = Infinity;
      let v1 = -Infinity;
      for (let i = 0; i < uv.count; i++) {
        u0 = Math.min(u0, uv.getX(i));
        u1 = Math.max(u1, uv.getX(i));
        v0 = Math.min(v0, uv.getY(i));
        v1 = Math.max(v1, uv.getY(i));
      }
      const t = geo.getAttribute("uv");
      for (let i = 0; i < t.count; i++) t.setXY(i, u0 + t.getX(i) * (u1 - u0), v0 + t.getY(i) * (v1 - v0));
    }
    // a gentle curl along the width: real paper never lies perfectly flat
    const pos = geo.getAttribute("position");
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i) / 0.105;
      pos.setY(i, 0.0025 * x * x);
    }
    geo.computeVertexNormals();
    const mat = src ? (src.material as THREE.MeshStandardMaterial).clone() : new THREE.MeshStandardMaterial({ color: "#f4f2ee" });
    mat.side = THREE.DoubleSide;
    mat.roughness = 0.92;
    // the scans are a little grey: lift them to clean white office paper
    mat.color = new THREE.Color("#ffffff");
    mat.emissive = new THREE.Color("#f6f3ee");
    mat.emissiveIntensity = 0.28;
    return { geo, mat };
  }, [scene, name]);
}

/** A soft, blurred rectangle: the sheet's shadow on the desk photo. */
function useShadowTexture() {
  return useMemo(() => {
    const c = document.createElement("canvas");
    c.width = 256;
    c.height = 320;
    const x = c.getContext("2d");
    if (x) {
      x.filter = "blur(14px)";
      x.fillStyle = "rgba(48, 32, 18, 1)";
      x.fillRect(34, 34, 188, 252);
    }
    const t = new THREE.CanvasTexture(c);
    return t;
  }, []);
}

function Sheet({ i, k }: { i: number; k: React.RefObject<number[]> }) {
  const [name, fx, fz, rot, rot0] = SHEETS[i];
  const { geo, mat } = useSheet(name);
  const ref = useRef<THREE.Mesh>(null);
  const shadow = useRef<THREE.Mesh>(null);
  const shadowTex = useShadowTexture();
  const shadowMat = useMemo(() => new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false, opacity: 0, toneMapped: false }), [shadowTex]);
  useFrame(() => {
    const m = ref.current;
    if (!m) return;
    const t = k.current?.[i] ?? 0;
    const e = 1 - Math.pow(1 - t, 3);
    // falls from above the camera, drifting in from the side, and lands flat on the pile
    m.position.set(
      THREE.MathUtils.lerp(PILE[0] + fx, PILE[0] + (i % 2 ? 0.006 : -0.005) * i, e),
      THREE.MathUtils.lerp(1.4, 0.002 + i * 0.0011, e),
      THREE.MathUtils.lerp(PILE[1] + fz, PILE[1] + (i % 3) * 0.003, e),
    );
    m.rotation.set(Math.sin(t * Math.PI) * 0.35 * (i % 2 ? 1 : -1), THREE.MathUtils.lerp(rot0, rot, e), Math.sin(t * Math.PI) * 0.2);
    m.visible = t > 0.001;
    const sh = shadow.current;
    if (sh) {
      // the shadow is cast by a soft window light from the upper left: it sits
      // down-right of the sheet, grows and fades as the sheet is higher
      const h = m.position.y;
      sh.position.set(m.position.x + 0.012 + h * 0.35, 0.0004 + i * 0.0011, m.position.z + 0.016 + h * 0.25);
      sh.rotation.set(-Math.PI / 2, 0, m.rotation.y);
      sh.scale.setScalar(1.32 + h * 1.6);
      shadowMat.opacity = m.visible ? 0.5 * (1 - Math.min(1, h / 1.3)) : 0;
    }
  });
  return (
    <>
      <mesh ref={shadow} material={shadowMat} renderOrder={-1}>
        <planeGeometry args={[0.21, 0.29]} />
      </mesh>
      <mesh ref={ref} geometry={geo} material={mat} castShadow receiveShadow />
    </>
  );
}

function DeskScene({ drop }: { drop: React.RefObject<number> }) {
  const { reduced } = useHero();
  const { size, camera } = useThree();
  const k = useRef<number[]>(SHEETS.map(() => 0));
  useFrame((_, dt) => {
    const p = drop.current ?? 0;
    SHEETS.forEach((_, i) => {
      const target = seg(p, 0.06 + i * 0.11, 0.2 + i * 0.11);
      k.current[i] = reduced ? target : damp(k.current[i], target, 8, dt);
    });
    const cam = camera as THREE.OrthographicCamera;
    const zoom = size.width / VIEW_W;
    if (Math.abs(cam.zoom - zoom) > 0.01) {
      cam.zoom = zoom;
      cam.updateProjectionMatrix();
    }
  });
  return (
    <>
      <hemisphereLight args={["#fffaf2", "#d9c3a2", 2.2]} />
      {/* soft window light from the upper left, like the photo */}
      <directionalLight
        position={[-1.2, 2.2, -0.9]}
        intensity={2.2}
        color="#fff6ea"
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-1}
        shadow-camera-right={1}
        shadow-camera-top={1}
        shadow-camera-bottom={-1}
        shadow-radius={8}
        shadow-bias={-0.0005}
      />
      <Suspense fallback={null}>
        {SHEETS.map((_, i) => (
          <Sheet key={i} i={i} k={k} />
        ))}
      </Suspense>
    </>
  );
}

useGLTF.preload(MODEL);

function Inner() {
  const drop = useRef(0);
  const photo = useRef<HTMLDivElement>(null);
  const links = useRef<HTMLDivElement>(null);
  useScrollFrame((p) => {
    drop.current = p;
    if (photo.current) photo.current.style.transform = `scale(${1.04 - seg(p, 0, 1) * 0.04})`;
    if (links.current) {
      const e = 1 - seg(p, 0.05, 0.2) + seg(p, 0.85, 0.97);
      links.current.style.opacity = String(Math.min(1, e));
    }
  });
  return (
    <div className="absolute inset-0 flex flex-col-reverse md:flex-row">
      {/* the copy, beside the desk (below it on mobile) */}
      <div className="relative flex flex-1 flex-col justify-between overflow-hidden px-[var(--gutter)] pt-6 pb-6 text-ink md:max-w-[46%] md:pt-32 md:pb-8">
        <GrainGradient colors={["#f6f1e7", "#efe6d4", "#fbf8f2", "#dcc595"]} grain={0.04} speed={0.5} scale={1.4} />
        <div className="relative">
          <h1 className="display" style={{ fontSize: "clamp(2.2rem, 4.4vw, 4.6rem)" }}>
            {HEADLINE}
          </h1>
          <p className="mt-5 max-w-xl text-[16px] leading-relaxed text-ink/75 md:mt-6 md:text-lg">{INTRO}</p>
          <HeroButtons tone="light" className="mt-6 md:mt-8" />
        </div>
        <div ref={links} className="relative mt-6 max-md:hidden">
          <QuickLinks tone="light" narrow />
        </div>
      </div>
      {/* the desk: a real photo, with the 3D sheets on top */}
      <div className="relative h-[44svh] overflow-hidden md:h-auto md:flex-1">
        <div ref={photo} className="absolute inset-0 bg-cover bg-[72%_55%]" style={{ backgroundImage: `url(${PHOTO})` }} />
        <div className="absolute inset-0" aria-hidden="true">
          <Canvas
            shadows="soft"
            dpr={[1, 2]}
            orthographic
            camera={{ position: [0, 5, 0], up: [0, 0, -1], near: 0.1, far: 20, zoom: 800 }}
            gl={{ antialias: true, alpha: true }}
            onCreated={({ camera }) => camera.lookAt(0, 0, 0)}
          >
            <DeskScene drop={drop} />
          </Canvas>
        </div>
      </div>
    </div>
  );
}

export default function DeskTopHero() {
  return (
    <HeroFrame label="Le bureau, vu du dessus" scroll={1.6} background="#f4efe4" tone="light">
      <Inner />
    </HeroFrame>
  );
}
