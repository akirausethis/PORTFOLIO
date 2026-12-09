"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Environment,
  Float,
  Lightformer,
  MeshDistortMaterial,
  Sparkles,
} from "@react-three/drei";
import * as THREE from "three";
import type { MotionValue } from "framer-motion";
import type { SiteMode } from "@/components/providers/ModeProvider";

const PALETTE: Record<SiteMode, { core: string; accent: string; wire: string }> = {
  code: { core: "#2563EB", accent: "#60A5FA", wire: "#1E3A8A" },
  creative: { core: "#F97316", accent: "#FDBA74", wire: "#9A3412" },
};

/** Smoothly lerps a material's color toward the active mode's palette. */
function useColorLerp(
  ref: React.RefObject<{ color: THREE.Color } | null>,
  target: string,
  speed = 3
) {
  const goal = useMemo(() => new THREE.Color(target), [target]);
  useFrame((_, dt) => {
    ref.current?.color.lerp(goal, Math.min(1, dt * speed));
  });
}

function Core({ mode, reducedMotion }: { mode: SiteMode; reducedMotion: boolean }) {
  const blob = useRef<THREE.Mesh>(null);
  const blobMat = useRef<React.ComponentRef<typeof MeshDistortMaterial>>(null);
  const shell = useRef<THREE.Mesh>(null);
  const shellMat = useRef<THREE.MeshBasicMaterial>(null);
  const ring = useRef<THREE.Mesh>(null);
  const ringMat = useRef<THREE.MeshStandardMaterial>(null);

  const p = PALETTE[mode];
  useColorLerp(blobMat, p.core);
  useColorLerp(shellMat, p.wire);
  useColorLerp(ringMat, p.accent);

  useFrame((state, dt) => {
    if (reducedMotion) return;
    const t = state.clock.elapsedTime;
    if (blob.current) {
      blob.current.rotation.y += dt * 0.15;
      blob.current.rotation.x = Math.sin(t * 0.3) * 0.2;
    }
    if (shell.current) {
      shell.current.rotation.y -= dt * 0.08;
      shell.current.rotation.z += dt * 0.05;
    }
    if (ring.current) {
      ring.current.rotation.z += dt * 0.25;
    }
    // Code = calmer, crystalline; Creative = more fluid & liquid.
    if (blobMat.current) {
      const target = mode === "code" ? 0.28 : 0.5;
      blobMat.current.distort = THREE.MathUtils.lerp(blobMat.current.distort, target, Math.min(1, dt * 2));
    }
  });

  return (
    <group>
      <mesh ref={blob}>
        <icosahedronGeometry args={[1.15, 32]} />
        <MeshDistortMaterial
          ref={blobMat}
          color={PALETTE.code.core}
          roughness={0.15}
          metalness={0.35}
          clearcoat={1}
          clearcoatRoughness={0.1}
          distort={0.28}
          speed={reducedMotion ? 0 : 1.6}
        />
      </mesh>

      <mesh ref={shell} scale={1.65}>
        <icosahedronGeometry args={[1, 1]} />
        <meshBasicMaterial ref={shellMat} color={PALETTE.code.wire} wireframe transparent opacity={0.18} />
      </mesh>

      <mesh ref={ring} rotation={[Math.PI / 2.4, 0.3, 0]}>
        <torusGeometry args={[2.05, 0.018, 16, 160]} />
        <meshStandardMaterial ref={ringMat} color={PALETTE.code.accent} metalness={0.8} roughness={0.2} />
      </mesh>
    </group>
  );
}

/** Small satellites: cubes/octahedra for code, torus "lenses" & cones for creative. */
function Satellites({ mode, compact, reducedMotion }: { mode: SiteMode; compact: boolean; reducedMotion: boolean }) {
  const items = useMemo(
    () =>
      [
        { pos: [-2.4, 1.3, -0.4], scale: 0.32, speed: 1.4 },
        { pos: [2.3, 1.6, -0.8], scale: 0.26, speed: 1.1 },
        { pos: [2.6, -1.1, 0.2], scale: 0.3, speed: 1.7 },
        { pos: [-2.1, -1.5, 0.4], scale: 0.22, speed: 1.2 },
        { pos: [0.2, 2.5, -1.2], scale: 0.18, speed: 1.9 },
      ].slice(0, compact ? 3 : 5) as { pos: [number, number, number]; scale: number; speed: number }[],
    [compact]
  );

  return (
    <>
      {items.map((it, i) => (
        <Float key={i} speed={reducedMotion ? 0 : it.speed} rotationIntensity={1.2} floatIntensity={1.4}>
          <Satellite index={i} mode={mode} position={it.pos} scale={it.scale} />
        </Float>
      ))}
    </>
  );
}

function Satellite({
  index,
  mode,
  position,
  scale,
}: {
  index: number;
  mode: SiteMode;
  position: [number, number, number];
  scale: number;
}) {
  const group = useRef<THREE.Group>(null);
  const mat = useRef<THREE.MeshStandardMaterial>(null);
  const p = PALETTE[mode];
  useColorLerp(mat, index % 2 === 0 ? p.core : p.accent);

  // Pop the shape when the mode flips.
  const pop = useRef(0);
  useEffect(() => {
    pop.current = 1;
  }, [mode]);
  useFrame((_, dt) => {
    pop.current = Math.max(0, pop.current - dt * 2.2);
    const s = scale * (1 - Math.sin(pop.current * Math.PI) * 0.6);
    group.current?.scale.setScalar(s);
  });

  const geometry =
    mode === "code" ? (
      index % 2 === 0 ? <boxGeometry args={[1, 1, 1]} /> : <octahedronGeometry args={[0.8, 0]} />
    ) : index % 2 === 0 ? (
      <torusGeometry args={[0.6, 0.22, 24, 48]} />
    ) : (
      <coneGeometry args={[0.6, 1.1, 32]} />
    );

  return (
    <group ref={group} position={position} scale={scale}>
      <mesh>
        {geometry}
        <meshStandardMaterial ref={mat} color={PALETTE.code.core} metalness={0.55} roughness={0.25} />
      </mesh>
    </group>
  );
}

/** Tilts the whole rig toward the pointer and pushes it back as the user scrolls. */
function Rig({
  children,
  scroll,
  reducedMotion,
}: {
  children: React.ReactNode;
  scroll?: MotionValue<number>;
  reducedMotion: boolean;
}) {
  const ref = useRef<THREE.Group>(null);
  useFrame((state, dt) => {
    const g = ref.current;
    if (!g || reducedMotion) return;
    const k = Math.min(1, dt * 2.5);
    const s = scroll?.get() ?? 0;
    g.rotation.y = THREE.MathUtils.lerp(g.rotation.y, state.pointer.x * 0.35 + s * 1.2, k);
    g.rotation.x = THREE.MathUtils.lerp(g.rotation.x, -state.pointer.y * 0.25, k);
    g.position.z = THREE.MathUtils.lerp(g.position.z, -s * 2.5, k);
  });
  return <group ref={ref}>{children}</group>;
}

export default function HeroScene({ mode, scroll }: { mode: SiteMode; scroll?: MotionValue<number> }) {
  const wrapper = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [compact, setCompact] = useState(false);

  useEffect(() => {
    const rm = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sm = window.matchMedia("(max-width: 767px)");
    const sync = () => {
      setReducedMotion(rm.matches);
      setCompact(sm.matches);
    };
    sync();
    rm.addEventListener("change", sync);
    sm.addEventListener("change", sync);
    return () => {
      rm.removeEventListener("change", sync);
      sm.removeEventListener("change", sync);
    };
  }, []);

  // Stop rendering when the hero is scrolled out of view to save GPU/battery.
  useEffect(() => {
    const el = wrapper.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={wrapper} className="absolute inset-0" aria-hidden="true">
      <Canvas
        frameloop={visible ? "always" : "never"}
        dpr={[1, compact ? 1.5 : 2]}
        camera={{ position: [0, 0, 6.5], fov: 45 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        style={{ pointerEvents: "none" }}
        // Pointer still tracked via the window, so the scene reacts while staying click-through.
        eventSource={typeof document !== "undefined" ? document.body : undefined}
        eventPrefix="client"
      >
        <ambientLight intensity={0.6} />
        <directionalLight position={[4, 5, 5]} intensity={1.4} />
        <pointLight position={[-4, -2, 3]} intensity={18} color={PALETTE[mode].accent} />

        {/* Procedural studio environment: no HDR download needed. */}
        <Environment resolution={256}>
          <Lightformer form="rect" intensity={3} position={[0, 4, 3]} scale={[8, 2, 1]} />
          <Lightformer form="rect" intensity={1.5} position={[-5, 0, 1]} rotation-y={Math.PI / 2} scale={[6, 2, 1]} />
          <Lightformer form="ring" intensity={2} position={[5, 1, 0]} rotation-y={-Math.PI / 2} scale={3} />
        </Environment>

        <Rig scroll={scroll} reducedMotion={reducedMotion}>
          <group position={[0, 0.45, 0]}>
            <Core mode={mode} reducedMotion={reducedMotion} />
          </group>
          <Satellites mode={mode} compact={compact} reducedMotion={reducedMotion} />
          <Sparkles
            count={compact ? 30 : 60}
            scale={[7, 6, 3]}
            size={2.2}
            speed={reducedMotion ? 0 : 0.35}
            opacity={0.55}
            color={PALETTE[mode].core}
          />
        </Rig>
      </Canvas>
    </div>
  );
}
