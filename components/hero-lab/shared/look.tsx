"use client";

import { Environment, Lightformer } from "@react-three/drei";
import { Bloom, EffectComposer, Noise, Vignette } from "@react-three/postprocessing";
import { useMemo } from "react";
import * as THREE from "three";

/** Brand colours, shared by every scene. */
export const C = {
  night: "#0e1a2b",
  deep: "#08111d",
  navy: "#1d3a63",
  gold: "#d8b66a",
  goldLight: "#e9d9b4",
  brass: "#c9a24f",
  cream: "#f4efe4",
  mist: "#b9c2cf",
};

/**
 * A soft studio made of light panels: metal and glass get rich reflections
 * without loading an HDR file.
 */
export function Studio({ intensity = 1, warm = true }: { intensity?: number; warm?: boolean }) {
  return (
    <Environment resolution={256} environmentIntensity={intensity}>
      <group rotation={[-Math.PI / 3, 0, 1]}>
        <Lightformer form="circle" intensity={4} rotation-x={Math.PI / 2} position={[0, 5, -9]} scale={2} />
        <Lightformer form="circle" intensity={2} rotation-y={Math.PI / 2} position={[-5, 1, -1]} scale={2} />
        <Lightformer form="circle" intensity={2} rotation-y={Math.PI / 2} position={[-5, -1, -1]} scale={2} />
        <Lightformer form="circle" intensity={2} rotation-y={-Math.PI / 2} position={[10, 1, 0]} scale={8} />
        <Lightformer
          form="rect"
          intensity={warm ? 3 : 2}
          color={warm ? "#ffd59a" : "#ffffff"}
          rotation-y={-Math.PI / 2}
          position={[-8, 3, 2]}
          scale={[10, 2, 1]}
        />
        <Lightformer form="ring" color="#9fb7ff" intensity={0.6} scale={10} position={[0, -4, 6]} />
      </group>
    </Environment>
  );
}

/** Polished brass / gold. */
export function useBrass(color = C.brass, roughness = 0.22) {
  return useMemo(
    () => new THREE.MeshStandardMaterial({ color, metalness: 1, roughness, envMapIntensity: 1.2 }),
    [color, roughness],
  );
}

/** Glossy enamel (navy, cream…). */
export function useEnamel(color: string, roughness = 0.32) {
  return useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({ color, metalness: 0, roughness, clearcoat: 1, clearcoatRoughness: 0.12 }),
    [color, roughness],
  );
}

export function Effects({
  bloom = 0.6,
  threshold = 0.85,
  vignette = 0.55,
  noise = true,
}: {
  bloom?: number;
  threshold?: number;
  vignette?: number;
  noise?: boolean;
}) {
  return (
    <EffectComposer multisampling={4}>
      <Bloom mipmapBlur intensity={bloom} luminanceThreshold={threshold} luminanceSmoothing={0.25} />
      {noise ? <Noise opacity={0.035} premultiply /> : <></>}
      <Vignette eskil={false} offset={0.2} darkness={vignette} />
    </EffectComposer>
  );
}

/** Reads the real font names the page uses (next/font renames them). */
export function pageFont(kind: "body" | "heading") {
  if (typeof document === "undefined") return "serif";
  const probe = document.createElement("span");
  probe.className = kind === "heading" ? "font-heading" : "font-sans";
  probe.style.position = "absolute";
  probe.style.visibility = "hidden";
  document.body.appendChild(probe);
  const family = getComputedStyle(probe).fontFamily;
  probe.remove();
  return family;
}
