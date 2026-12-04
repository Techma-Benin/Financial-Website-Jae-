"use client";
/* eslint-disable react-hooks/immutability -- three.js materials and uniforms are updated every frame inside useFrame, as R3F intends. */

/**
 * 01 · Le mobile en équilibre
 * A Calder-style hanging mobile in brass. Seven weights, one per retirement decision.
 * Grab any weight and pull: the whole mobile rebalances (Rapier physics).
 * Libraries: @react-three/fiber, @react-three/drei, @react-three/rapier, postprocessing.
 */

import { useFrame, useThree, type ThreeEvent } from "@react-three/fiber";
import {
  interactionGroups,
  Physics,
  RigidBody,
  CuboidCollider,
  BallCollider,
  useSphericalJoint,
  type RapierRigidBody,
} from "@react-three/rapier";
import { createContext, useContext, useMemo, useRef, type RefObject } from "react";
import * as THREE from "three";
import { Tag } from "../shared/tags";
import { Beat, HeroFrame, ScrollCue, damp, useHero } from "../shared/frame";
import { HeroCopy, LeftLayout } from "../shared/copy";
import { C, Effects, Studio, useBrass, useEnamel } from "../shared/look";

type Weight = { kind: "weight"; label: string; r: number; color: "gold" | "cream" | "navy" | "brass"; wire: number };
type Bar = { kind: "bar"; len: number; wire: number; left: Hung; right: Hung };
type Hung = Weight | Bar;

const w = (label: string, r: number, color: Weight["color"], wire = 0.55): Hung => ({ kind: "weight", label, r, color, wire });
const bar = (len: number, wire: number, left: Hung, right: Hung): Hung => ({ kind: "bar", len, wire, left, right });

// The tree: each bar holds one decision on the left and the rest of the mobile on the right.
const TREE: Hung = bar(
  3.2,
  0.55,
  bar(1.9, 0.75, w("Taxes", 0.42, "gold", 0.55), bar(1.3, 0.5, w("Social Security", 0.3, "navy", 0.45), w("Moving savings to Roth", 0.26, "cream", 0.6))),
  bar(
    2.2,
    0.5,
    w("Health coverage", 0.3, "cream", 0.75),
    bar(1.6, 0.5, w("Required withdrawals", 0.27, "brass", 0.45), bar(1.1, 0.45, w("Medicare premiums", 0.21, "navy", 0.4), w("Early-withdrawal rules", 0.19, "gold", 0.55))),
  ),
);

const BAR_MASS = 0.04;
const massOf = (n: Hung): number => (n.kind === "weight" ? n.r * n.r * 6 : BAR_MASS + massOf(n.left) + massOf(n.right));
/** Where a bar must hang from so that it balances its two sides. */
const pivotOf = (b: Bar) => {
  const mL = massOf(b.left);
  const mR = massOf(b.right);
  return (b.len / 2) * ((mR - mL) / (mL + mR));
};

const NO_COLLISIONS = interactionGroups([1], []);

type Grab = { body: RapierRigidBody | null; z: number };
const GrabContext = createContext<RefObject<Grab> | null>(null);

function Materials() {
  return null;
}

function useMaterial(color: Weight["color"]) {
  const gold = useBrass(C.gold, 0.42);
  const brass = useBrass(C.brass, 0.48);
  const cream = useEnamel(C.cream, 0.28);
  const navy = useEnamel(C.navy, 0.25);
  return { gold, brass, cream, navy }[color];
}

/** A node hanging from `parent` at `parentAnchor` (in the parent's local space). */
function Hanging({
  node,
  parent,
  parentAnchor,
  at,
}: {
  node: Hung;
  parent: RefObject<RapierRigidBody | null>;
  parentAnchor: [number, number, number];
  at: [number, number, number];
}) {
  return node.kind === "weight" ? (
    <WeightBody node={node} parent={parent} parentAnchor={parentAnchor} at={at} />
  ) : (
    <BarBody node={node} parent={parent} parentAnchor={parentAnchor} at={at} />
  );
}

function Wire({ from, to }: { from: THREE.Vector3Tuple; to: THREE.Vector3Tuple }) {
  const len = Math.hypot(to[0] - from[0], to[1] - from[1]);
  return (
    <mesh position={[(from[0] + to[0]) / 2, (from[1] + to[1]) / 2, 0]}>
      <cylinderGeometry args={[0.0045, 0.0045, len, 6]} />
      <meshStandardMaterial color="#2a2a2a" metalness={0.6} roughness={0.4} />
    </mesh>
  );
}

function BarBody({
  node,
  parent,
  parentAnchor,
  at,
}: {
  node: Bar;
  parent: RefObject<RapierRigidBody | null>;
  parentAnchor: [number, number, number];
  at: [number, number, number];
}) {
  const self = useRef<RapierRigidBody>(null);
  const p = pivotOf(node);
  // `at` is the world point the wire hangs from. The bar centre sits below it.
  const centre: [number, number, number] = [at[0] - p, at[1] - node.wire, at[2]];
  useSphericalJoint(parent as RefObject<RapierRigidBody>, self as RefObject<RapierRigidBody>, [
    parentAnchor,
    [p, node.wire, 0],
  ]);
  const brass = useBrass(C.brass, 0.25);
  const half = node.len / 2;
  return (
    <>
      <RigidBody ref={self} position={centre} colliders={false} linearDamping={1.2} angularDamping={2.2}>
        <CuboidCollider args={[half, 0.02, 0.02]} mass={BAR_MASS} collisionGroups={NO_COLLISIONS} />
        <mesh rotation-z={Math.PI / 2} material={brass}>
          <cylinderGeometry args={[0.016, 0.016, node.len, 12]} />
        </mesh>
        {/* little curled ends */}
        <mesh position={[-half, 0.02, 0]} material={brass}>
          <torusGeometry args={[0.035, 0.009, 8, 20, Math.PI * 1.3]} />
        </mesh>
        <mesh position={[half, 0.02, 0]} rotation-y={Math.PI} material={brass}>
          <torusGeometry args={[0.035, 0.009, 8, 20, Math.PI * 1.3]} />
        </mesh>
        <Wire from={[p, 0, 0]} to={[p, node.wire, 0]} />
      </RigidBody>
      <Hanging node={node.left} parent={self} parentAnchor={[-half, 0, 0]} at={[centre[0] - half, centre[1], centre[2]]} />
      <Hanging node={node.right} parent={self} parentAnchor={[half, 0, 0]} at={[centre[0] + half, centre[1], centre[2]]} />
    </>
  );
}

function WeightBody({
  node,
  parent,
  parentAnchor,
  at,
}: {
  node: Weight;
  parent: RefObject<RapierRigidBody | null>;
  parentAnchor: [number, number, number];
  at: [number, number, number];
}) {
  const self = useRef<RapierRigidBody>(null);
  const grab = useContext(GrabContext)!;
  const centre: [number, number, number] = [at[0], at[1] - node.wire, at[2]];
  useSphericalJoint(parent as RefObject<RapierRigidBody>, self as RefObject<RapierRigidBody>, [parentAnchor, [0, node.wire, 0]]);
  const mat = useMaterial(node.color);
  const rim = useBrass(C.gold, 0.2);

  const onDown = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    (e.target as unknown as Element)?.setPointerCapture?.(e.pointerId);
    grab.current.body = self.current;
    grab.current.z = centre[2];
    document.body.style.cursor = "grabbing";
  };

  return (
    <RigidBody ref={self} position={centre} rotation={[0, node.label.length % 2 ? 0.55 : -0.55, 0]} colliders={false} linearDamping={1.1} angularDamping={2.5}>
      <BallCollider args={[node.r]} mass={node.r * node.r * 6} collisionGroups={NO_COLLISIONS} />
      <group
        onPointerDown={onDown}
        onPointerOver={() => (document.body.style.cursor = "grab")}
        onPointerOut={() => (document.body.style.cursor = "")}
      >
        <mesh rotation-x={Math.PI / 2} material={mat}>
          <cylinderGeometry args={[node.r, node.r, 0.06, 64]} />
        </mesh>
        <mesh rotation-x={0} material={rim}>
          <torusGeometry args={[node.r, 0.012, 10, 80]} />
        </mesh>
        {/* invisible, bigger hit area */}
        <mesh visible={false}>
          <sphereGeometry args={[node.r + 0.15, 12, 12]} />
        </mesh>
      </group>
      <Wire from={[0, node.r, 0]} to={[0, node.wire, 0]} />
      <Tag position={[0, -node.r - 0.16, 0]} center>
        <span className="block rounded-full border border-white/15 bg-[#0b1524]/70 px-2.5 py-1 text-[11px] font-medium whitespace-nowrap text-[#f4efe4] backdrop-blur-md">
          {node.label}
        </span>
      </Tag>
    </RigidBody>
  );
}

function Mobile() {
  const anchor = useRef<RapierRigidBody>(null);
  const grab = useRef<Grab>({ body: null, z: 0 });
  const { camera, pointer, raycaster } = useThree();
  const plane = useMemo(() => new THREE.Plane(new THREE.Vector3(0, 0, 1), 0), []);
  const hit = useMemo(() => new THREE.Vector3(), []);
  const top: [number, number, number] = [0, 2.6, 0];

  useFrame((state) => {
    const g = grab.current;
    if (g.body) {
      raycaster.setFromCamera(pointer, camera);
      plane.constant = -g.z;
      if (raycaster.ray.intersectPlane(plane, hit)) {
        const pos = g.body.translation();
        g.body.setLinvel({ x: (hit.x - pos.x) * 9, y: (hit.y - pos.y) * 9, z: (hit.z - pos.z) * 9 }, true);
      }
    }
    // A breath of air so it never looks frozen.
    const t = state.clock.elapsedTime;
    anchor.current?.setNextKinematicRotation(new THREE.Quaternion().setFromEuler(new THREE.Euler(0, Math.sin(t * 0.35) * 0.35, 0)));
  });

  useThree(({ gl }) => {
    // release on pointer up anywhere
    if (!(gl.domElement as HTMLCanvasElement & { __mobileUp?: boolean }).__mobileUp) {
      (gl.domElement as HTMLCanvasElement & { __mobileUp?: boolean }).__mobileUp = true;
      window.addEventListener("pointerup", () => {
        grab.current.body = null;
        document.body.style.cursor = "";
      });
    }
  });

  const brass = useBrass(C.brass, 0.3);
  return (
    <GrabContext.Provider value={grab}>
      <RigidBody ref={anchor} type="kinematicPosition" position={top} colliders={false}>
        <mesh material={brass}>
          <sphereGeometry args={[0.05, 16, 16]} />
        </mesh>
        <Wire from={[0, 0, 0]} to={[0, 4, 0]} />
      </RigidBody>
      <Hanging node={TREE} parent={anchor} parentAnchor={[0, 0, 0]} at={top} />
    </GrabContext.Provider>
  );
}

function Scene() {
  const { progress, reduced, mobile } = useHero();
  const rig = useRef<THREE.Group>(null);
  const cam = useRef({ a: 0 });
  useFrame((state, dt) => {
    const p = progress.current ?? 0;
    cam.current.a = damp(cam.current.a, p * 0.9, 3, dt);
    const r = 11.5;
    state.camera.position.set(Math.sin(cam.current.a) * r, 0.4 + p * 0.6, Math.cos(cam.current.a) * r);
    state.camera.lookAt(0, 0.2, 0);
    if (rig.current) {
      rig.current.position.y = damp(rig.current.position.y, mobile ? 2.9 : 0.5, 4, dt);
      rig.current.position.x = damp(rig.current.position.x, mobile ? 0 : 1.7 * (1 - p * 0.6), 4, dt);
    }
  });
  return (
    <>
      <color attach="background" args={[C.deep]} />
      <fog attach="fog" args={[C.deep, 12, 22]} />
      <Studio intensity={0.9} />
      <ambientLight intensity={0.15} />
      <directionalLight position={[0, 1, 10]} intensity={1.6} color="#fff1d6" />
      <spotLight position={[4, 8, 6]} angle={0.5} penumbra={1} intensity={60} color="#ffe2b0" />
      <group ref={rig} scale={mobile ? 0.4 : 0.62}>
        <Physics gravity={[0, -9.81, 0]} paused={reduced}>
          <Mobile />
        </Physics>
      </group>
      <Effects bloom={0.35} threshold={0.9} />
    </>
  );
}

export default function MobileHero() {
  return (
    <HeroFrame label="Le mobile en équilibre" scroll={1} camera={{ position: [0, 0.4, 11.5], fov: 34 }} scene={<Scene />}>
      <LeftLayout>
        <HeroCopy
          eyebrow="GH² EDGE · Simultaneous resolution"
          title={
            <>
              Move one decision. <em className="text-gold not-italic">Watch the others move.</em>
            </>
          }
          lead="In retirement, taxes, Social Security, Medicare and your savings hang together. Pull any weight and see."
          secondary="See how it works"
        />
      </LeftLayout>
      <div className="pointer-events-none absolute top-28 right-[var(--gutter)] hidden items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-2 text-[12px] text-[#f4efe4]/90 backdrop-blur md:flex">
        <span className="size-1.5 animate-pulse rounded-full bg-gold" /> Drag a weight
      </div>
      <Beat from={0.55} className="pointer-events-none absolute right-[var(--gutter)] bottom-28 max-w-sm text-right">
        <p className="font-heading text-[clamp(1.4rem,2.2vw,2rem)] leading-tight text-[#f4efe4]">
          GH² EDGE balances them <span className="text-gold">together</span>.
        </p>
      </Beat>
      <ScrollCue />
    </HeroFrame>
  );
}

void Materials;
