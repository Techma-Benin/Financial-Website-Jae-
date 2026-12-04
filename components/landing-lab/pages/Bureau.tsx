"use client";
/* eslint-disable react-hooks/immutability -- three.js objects are updated every frame inside useFrame, as R3F intends. */

/**
 * E · Bureau
 * The desk idea from the first hero version, rebuilt properly in 3D.
 * A light oak desk (Poly Haven white_oak_veneer, CC0), an open navy
 * document folder. As you scroll, printed pages fly in from around the desk
 * and slot into the folder one by one: each page is one of the six services,
 * printed with its real title and description. When the last one is in, the
 * cover closes over them: everything in one folder, one plan.
 * Paper: Poly Haven "office_notepads" scan (CC0) for the paper's grain.
 * The rest of the page reuses the sections of version A.
 */

import { useGLTF, useTexture } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import { Suspense, useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { HeroFrame, damp, range, useHero } from "@/components/hero-lab/shared/frame";
import { ButtonLink } from "@/components/ui/Button";
import { hero, links, services, type Insight } from "../data";
import { Band, ExpertiseCards, Faq, HowWeWork, Insights, Meet, ServicesRail } from "./Clarte";

const NAVY = "#1b2f4f";
const A4: [number, number] = [0.21, 0.297];
const PAPER = "/models/office_notepads/office_notepads.gltf";

/* ─────────────────────── Printed pages (canvas textures) ─────────────────────── */

function fontOf(kind: "heading" | "body") {
  const v = getComputedStyle(document.documentElement).getPropertyValue(kind === "heading" ? "--f-heading" : "--f-body");
  return v.trim() || (kind === "heading" ? "Georgia, serif" : "system-ui, sans-serif");
}

function wrap(ctx: CanvasRenderingContext2D, text: string, x: number, y: number, max: number, lh: number) {
  const words = text.split(" ");
  let line = "";
  let yy = y;
  for (const w of words) {
    const t = line ? `${line} ${w}` : w;
    if (ctx.measureText(t).width > max && line) {
      ctx.fillText(line, x, yy);
      line = w;
      yy += lh;
    } else line = t;
  }
  if (line) ctx.fillText(line, x, yy);
  return yy + lh;
}

/** One printed page per service: real title and description, set like a report. */
function usePageTextures() {
  return useMemo(
    () =>
      services.items.map((s, i) => {
        const c = document.createElement("canvas");
        c.width = 840;
        c.height = 1188;
        const x = c.getContext("2d");
        if (x) {
          x.fillStyle = "#fcfbf8";
          x.fillRect(0, 0, c.width, c.height);
          // fine paper grain (a fixed pseudo-random pattern)
          let seed = 7 + i * 13;
          const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
          for (let k = 0; k < 9000; k++) {
            x.fillStyle = `rgba(60,50,40,${rnd() * 0.035})`;
            x.fillRect(rnd() * c.width, rnd() * c.height, 1.2, 1.2);
          }
          const head = fontOf("heading");
          const body = fontOf("body");
          x.fillStyle = "#1b2f4f";
          x.fillRect(80, 80, 44, 44);
          x.fillStyle = "#c9a24f";
          x.font = `600 22px ${body}`;
          x.fillText(`0${i + 1}`, 140, 110);
          x.fillStyle = "rgba(14,26,43,0.45)";
          x.fillText("GH² Investments", 600, 110);
          x.fillStyle = "#0e1a2b";
          x.font = `64px ${head}`;
          let y = wrap(x, s.title, 80, 250, 680, 72);
          x.fillStyle = "#c9a24f";
          x.fillRect(80, y - 20, 120, 4);
          x.fillStyle = "rgba(14,26,43,0.78)";
          x.font = `30px ${body}`;
          y = wrap(x, s.short, 80, y + 50, 660, 44);
          // body copy rendered as fine grey lines, like small print seen from a distance
          x.fillStyle = "rgba(14,26,43,0.16)";
          for (let k = 0; k < 14; k++) {
            const w = 520 + ((k * 97 + i * 41) % 160);
            x.fillRect(80, y + 40 + k * 34, k % 5 === 4 ? w * 0.55 : w, 10);
          }
          // a small table at the foot of the page
          x.strokeStyle = "rgba(14,26,43,0.18)";
          x.lineWidth = 2;
          for (let r = 0; r < 4; r++) {
            x.beginPath();
            x.moveTo(80, 960 + r * 50);
            x.lineTo(760, 960 + r * 50);
            x.stroke();
          }
          x.fillStyle = "rgba(14,26,43,0.4)";
          x.font = `20px ${body}`;
          x.fillText("Illustrative · GH² Investments is not yet active", 80, 1140);
        }
        const t = new THREE.CanvasTexture(c);
        t.colorSpace = THREE.SRGBColorSpace;
        t.anisotropy = 8;
        return t;
      }),
    [],
  );
}

/** A slightly curled A4 sheet geometry, lying flat (y up). */
function useSheetGeometry() {
  return useMemo(() => {
    const g = new THREE.PlaneGeometry(A4[0], A4[1], 20, 2);
    g.rotateX(-Math.PI / 2);
    const p = g.getAttribute("position");
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i) / (A4[0] / 2);
      p.setY(i, 0.0018 * x * x);
    }
    g.computeVertexNormals();
    return g;
  }, []);
}

/* ─────────────────────────── The desk ─────────────────────────── */

function Desk() {
  const [map, normalMap, roughnessMap] = useTexture(["/textures/white-oak/Diffuse.jpg", "/textures/white-oak/nor_gl.jpg", "/textures/white-oak/Rough.jpg"]);
  useEffect(() => {
    [map, normalMap, roughnessMap].forEach((t) => {
      t.wrapS = t.wrapT = THREE.RepeatWrapping;
      t.repeat.set(2.6, 1.8);
      t.anisotropy = 8;
    });
    map.colorSpace = THREE.SRGBColorSpace;
  }, [map, normalMap, roughnessMap]);
  return (
    <mesh rotation-x={-Math.PI / 2} receiveShadow>
      <planeGeometry args={[3.2, 2.2]} />
      <meshStandardMaterial map={map} normalMap={normalMap} roughnessMap={roughnessMap} />
    </mesh>
  );
}

/* ─────────────────────────── The folder ─────────────────────────── */

const FOLDER: [number, number] = [0.235, 0.32]; // one cover, w × d

function Folder({ close }: { close: React.RefObject<number> }) {
  const cover = useMemo(() => new THREE.MeshPhysicalMaterial({ color: NAVY, roughness: 0.62, sheen: 0.6, sheenRoughness: 0.8, sheenColor: new THREE.Color("#4b6390"), clearcoat: 0.08 }), []);
  const inner = useMemo(() => new THREE.MeshStandardMaterial({ color: "#243a5e", roughness: 0.8 }), []);
  const pocket = useMemo(() => new THREE.MeshStandardMaterial({ color: "#20365a", roughness: 0.75 }), []);
  const foil = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = 512;
    c.height = 512;
    const x = c.getContext("2d");
    if (x) {
      x.clearRect(0, 0, 512, 512);
      x.fillStyle = "#d8b66a";
      x.font = `120px ${fontOf("heading")}`;
      x.textAlign = "center";
      x.fillText("GH²", 256, 300);
    }
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    // the cover is turned over when it closes: mirror the mark so it reads right
    t.wrapS = THREE.RepeatWrapping;
    t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(-1, -1);
    return t;
  }, []);
  const hinge = useRef<THREE.Group>(null);
  useFrame(() => {
    // the left cover turns over the spine to close the folder
    if (hinge.current) hinge.current.rotation.z = -(close.current ?? 0) * Math.PI * 0.995;
  });
  const t = 0.004;
  const H = 0.007;
  return (
    <group>
      {/* right cover (the back of the folder, stays on the desk) */}
      <mesh position={[FOLDER[0] / 2, t / 2, 0]} castShadow receiveShadow material={cover}>
        <boxGeometry args={[FOLDER[0], t, FOLDER[1]]} />
      </mesh>
      <mesh position={[FOLDER[0] / 2, t + 0.0003, 0]} receiveShadow material={inner}>
        <boxGeometry args={[FOLDER[0] - 0.01, 0.0004, FOLDER[1] - 0.01]} />
      </mesh>
      {/* the pocket flap on the right inner side */}
      <mesh position={[FOLDER[0] / 2, t + 0.0035, FOLDER[1] / 2 - 0.05]} castShadow receiveShadow material={pocket}>
        <boxGeometry args={[FOLDER[0] - 0.012, 0.0012, 0.09]} />
      </mesh>
      {/* left cover on its hinge: the hinge sits at the height of the full stack,
          so the closed cover rests on top of the pages */}
      <group ref={hinge} position-y={H}>
        <mesh position={[-FOLDER[0] / 2, -H + t / 2, 0]} castShadow receiveShadow material={cover}>
          <boxGeometry args={[FOLDER[0], t, FOLDER[1]]} />
        </mesh>
        <mesh position={[-FOLDER[0] / 2, -H + t + 0.0003, 0]} receiveShadow material={inner}>
          <boxGeometry args={[FOLDER[0] - 0.01, 0.0004, FOLDER[1] - 0.01]} />
        </mesh>
        {/* gold foil mark, on the outside of the cover (seen once it is closed) */}
        <mesh position={[-FOLDER[0] / 2, -H - 0.0004, 0]} rotation-x={Math.PI / 2}>
          <planeGeometry args={[0.14, 0.14]} />
          <meshStandardMaterial map={foil} transparent metalness={0.9} roughness={0.25} />
        </mesh>
      </group>
      {/* spine */}
      <mesh position={[0, H / 2, 0]} rotation-x={Math.PI / 2} material={cover}>
        <cylinderGeometry args={[H / 1.6, H / 1.6, FOLDER[1], 16]} />
      </mesh>
    </group>
  );
}

/* ─────────────────────────── Flying pages ─────────────────────────── */

// where each page starts: x, z (desk metres), lift, turn
const STARTS: [number, number, number, number][] = [
  [-0.9, -0.5, 0.5, -1.2],
  [0.95, -0.45, 0.6, 1.0],
  [-0.85, 0.55, 0.45, 0.8],
  [0.9, 0.6, 0.55, -0.9],
  [0.1, -0.9, 0.7, 0.5],
  [-0.2, 0.95, 0.6, -0.6],
];

function Pages({ k }: { k: React.RefObject<number[]> }) {
  const geo = useSheetGeometry();
  const prints = usePageTextures();
  const { scene } = useGLTF(PAPER);
  const normal = useMemo(() => {
    const m = scene.getObjectByName("office_notepads_a4_a") as THREE.Mesh | undefined;
    return (m?.material as THREE.MeshStandardMaterial | undefined)?.normalMap ?? null;
  }, [scene]);
  const mats = useMemo(
    () => prints.map((map) => new THREE.MeshStandardMaterial({ map, normalMap: normal, normalScale: new THREE.Vector2(0.25, 0.25), roughness: 0.9, side: THREE.DoubleSide })),
    [prints, normal],
  );
  const refs = useRef<(THREE.Mesh | null)[]>([]);
  useFrame((state) => {
    refs.current.forEach((m, i) => {
      if (!m) return;
      const t = k.current?.[i] ?? 0;
      const e = 1 - Math.pow(1 - t, 3);
      const [sx, sz, lift, turn] = STARTS[i];
      const arc = Math.sin(t * Math.PI) * (0.18 + lift * 0.2);
      // lands on the right half of the open folder, a little offset each time
      const tx = FOLDER[0] / 2 + (i % 2 ? 0.003 : -0.002);
      const tz = 0.004 * (i % 3) - 0.004;
      m.position.set(THREE.MathUtils.lerp(sx, tx, e), THREE.MathUtils.lerp(lift, 0.0062 + i * 0.0009, e) + arc * (1 - e), THREE.MathUtils.lerp(sz, tz, e));
      const flutter = Math.sin(state.clock.elapsedTime * 2 + i) * 0.08 * (1 - e);
      m.rotation.set(Math.sin(t * Math.PI) * 0.5 * (i % 2 ? 1 : -1) + flutter, THREE.MathUtils.lerp(turn, (i % 2 ? 1 : -1) * 0.015, e), Math.sin(t * Math.PI) * 0.25);
      m.visible = t > 0.002;
    });
  });
  return (
    <>
      {mats.map((mat, i) => (
        <mesh
          key={i}
          ref={(el) => {
            refs.current[i] = el;
          }}
          geometry={geo}
          material={mat}
          castShadow
          receiveShadow
        />
      ))}
    </>
  );
}

/* ─────────────────────────── Scene ─────────────────────────── */

function Scene() {
  const { progress, reduced, mobile, pointer } = useHero();
  const { camera } = useThree();
  const k = useRef<number[]>(STARTS.map(() => 0));
  const close = useRef(0);
  const group = useRef<THREE.Group>(null);
  useFrame((_, dt) => {
    const p = reduced ? 1 : progress.current ?? 0;
    STARTS.forEach((_, i) => {
      const target = range(p, 0.04 + i * 0.1, 0.18 + i * 0.1);
      k.current[i] = reduced ? target : damp(k.current[i], target, 7, dt);
    });
    const c = range(p, 0.72, 0.92);
    close.current = reduced ? c : damp(close.current, c, 6, dt);
    // camera: a calm three-quarter view, sliding toward the closed folder at the end
    const px = pointer.current?.x ?? 0;
    const end = range(p, 0.7, 1);
    const fx = mobile ? 0 : 0.2;
    camera.position.x = damp(camera.position.x, fx + px * 0.03 + THREE.MathUtils.lerp(0.05, 0.02, end), 3, dt);
    camera.position.y = damp(camera.position.y, THREE.MathUtils.lerp(mobile ? 1.05 : 0.78, mobile ? 0.9 : 0.62, end), 3, dt);
    camera.position.z = damp(camera.position.z, THREE.MathUtils.lerp(mobile ? 0.55 : 0.5, mobile ? 0.45 : 0.4, end), 3, dt);
    camera.lookAt(fx, 0, THREE.MathUtils.lerp(0.02, 0, end));
    if (group.current) group.current.rotation.y = damp(group.current.rotation.y, -0.18 + px * 0.02, 3, dt);
  });
  return (
    <>
      <hemisphereLight args={["#fff8ee", "#c9b08a", 0.9]} />
      <directionalLight
        position={[-1.2, 2.4, -1.0]}
        intensity={2.6}
        color="#fff3e2"
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-1.2}
        shadow-camera-right={1.2}
        shadow-camera-top={1.2}
        shadow-camera-bottom={-1.2}
        shadow-bias={-0.0004}
        shadow-normalBias={0.01}
      />
      <Desk />
      <group ref={group} position={[mobile ? 0 : 0.2, 0, 0]}>
        <Folder close={close} />
        <Suspense fallback={null}>
          <Pages k={k} />
        </Suspense>
      </group>
    </>
  );
}

useGLTF.preload(PAPER);

function HeroCopy() {
  return (
    <div className="pointer-events-none absolute inset-0 flex flex-col justify-end px-[var(--gutter)] pt-28 pb-24 md:justify-center md:pb-10">
      <div className="absolute inset-y-0 left-0 w-full bg-[linear-gradient(90deg,rgb(251_249_244/0.92)_0%,rgb(251_249_244/0.6)_32%,transparent_58%)] max-md:bg-[linear-gradient(0deg,rgb(251_249_244/0.95)_0%,rgb(251_249_244/0.7)_45%,transparent_70%)]" />
      <div className="pointer-events-auto relative max-w-[34rem] text-ink">
        <h1 className="font-heading text-[clamp(2.8rem,5.8vw,5.8rem)] leading-[0.98] tracking-[-0.035em]">
          {hero.lines[0]}
          <br />
          {hero.lines[1]}
        </h1>
        <p className="mt-6 max-w-md text-[16.5px] leading-relaxed text-ink/75">{hero.intro}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href={links.hello} variant="primary" arrow>
            {hero.primary}
          </ButtonLink>
          <ButtonLink href={links.services} variant="secondary">
            {hero.secondary}
          </ButtonLink>
        </div>
        <p className="mt-5 text-[13px] text-ink/50">{hero.note}</p>
      </div>
    </div>
  );
}

export default function Bureau({ insights }: { insights: Insight[] }) {
  return (
    <div className="bg-white">
      <HeroFrame
        label="Le bureau"
        scroll={1.6}
        background="#d9c3a2"
        tone="light"
        shadows="soft"
        camera={{ position: [0.25, 0.78, 0.5], fov: 34, near: 0.01, far: 20 }}
        scene={<Scene />}
      >
        <HeroCopy />
      </HeroFrame>
      <ServicesRail />
      <ExpertiseCards />
      <HowWeWork />
      <Meet />
      <Insights insights={insights} />
      <Faq />
      <Band />
    </div>
  );
}
