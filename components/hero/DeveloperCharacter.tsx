"use client";

import { Suspense, useMemo, useRef, type MutableRefObject } from "react";
import { useFrame } from "@react-three/fiber";
import { Float, useGLTF } from "@react-three/drei";
import * as THREE from "three";

export interface DeveloperCharacterProps {
  modelUrl?: string | null;
  reducedMotion?: boolean;
  scrollProgressRef?: MutableRefObject<number>;
  scale?: number;
}

function GlbDeveloperModel({ modelUrl }: { modelUrl: string }) {
  const { scene } = useGLTF(modelUrl);
  const cloned = useMemo(() => scene.clone(true), [scene]);
  return <primitive object={cloned} position={[0, -1.15, 0]} scale={1.15} />;
}

/**
 * Stylized procedural 3D futuristic developer character.
 * Designed as a studio-lit sculptural centerpiece that can seamlessly
 * be replaced later by configuring SITE_PROFILE.characterModelPath.
 */
function ProceduralDeveloperModel({
  reducedMotion,
}: {
  reducedMotion: boolean;
}) {
  const headGroupRef = useRef<THREE.Group | null>(null);
  const orbitRing1Ref = useRef<THREE.Mesh | null>(null);
  const orbitRing2Ref = useRef<THREE.Mesh | null>(null);
  const holoLeftRef = useRef<THREE.Group | null>(null);
  const holoRightRef = useRef<THREE.Group | null>(null);
  const screenGlowRef = useRef<THREE.MeshStandardMaterial | null>(null);

  const materials = useMemo(() => {
    return {
      hoodieDark: new THREE.MeshStandardMaterial({
        color: "#151822",
        roughness: 0.72,
        metalness: 0.18,
      }),
      hoodiePanel: new THREE.MeshStandardMaterial({
        color: "#1E2232",
        roughness: 0.52,
        metalness: 0.32,
      }),
      hoodieInner: new THREE.MeshStandardMaterial({
        color: "#0E121D",
        roughness: 0.85,
        metalness: 0.1,
      }),
      skin: new THREE.MeshStandardMaterial({
        color: "#D4A383",
        roughness: 0.54,
        metalness: 0.05,
      }),
      hair: new THREE.MeshStandardMaterial({
        color: "#11131B",
        roughness: 0.6,
        metalness: 0.25,
      }),
      metalDark: new THREE.MeshStandardMaterial({
        color: "#1A1E2B",
        roughness: 0.25,
        metalness: 0.85,
      }),
      metalChrome: new THREE.MeshStandardMaterial({
        color: "#8E99B2",
        roughness: 0.2,
        metalness: 0.92,
      }),
      visorGlass: new THREE.MeshPhysicalMaterial({
        color: "#0B1628",
        emissive: "#164A6A",
        emissiveIntensity: 0.65,
        roughness: 0.08,
        metalness: 0.2,
        transmission: 0.35,
        clearcoat: 1.0,
        clearcoatRoughness: 0.06,
      }),
      emissiveCyan: new THREE.MeshStandardMaterial({
        color: "#58E6FF",
        emissive: "#58E6FF",
        emissiveIntensity: 2.1,
        roughness: 0.2,
        metalness: 0.1,
      }),
      emissiveBlue: new THREE.MeshStandardMaterial({
        color: "#527BFF",
        emissive: "#527BFF",
        emissiveIntensity: 1.8,
        roughness: 0.2,
        metalness: 0.1,
      }),
      emissivePurple: new THREE.MeshStandardMaterial({
        color: "#9B70FF",
        emissive: "#9B70FF",
        emissiveIntensity: 2.0,
        roughness: 0.2,
        metalness: 0.1,
      }),
      emissiveOrange: new THREE.MeshStandardMaterial({
        color: "#FF806B",
        emissive: "#FF806B",
        emissiveIntensity: 2.1,
        roughness: 0.2,
        metalness: 0.1,
      }),
      holoGlass: new THREE.MeshPhysicalMaterial({
        color: "#0E1525",
        emissive: "#1B3A5C",
        emissiveIntensity: 0.35,
        roughness: 0.12,
        metalness: 0.1,
        transparent: true,
        opacity: 0.68,
      }),
    };
  }, []);

  useFrame((state, delta) => {
    if (reducedMotion) return;

    const t = state.clock.elapsedTime;
    const clampedDelta = Math.min(delta, 0.05);

    if (headGroupRef.current) {
      const targetHeadY = state.pointer.x * 0.28 + Math.sin(t * 0.7) * 0.05;
      const targetHeadX = -state.pointer.y * 0.15 + Math.cos(t * 0.55) * 0.03;
      headGroupRef.current.rotation.y = THREE.MathUtils.lerp(
        headGroupRef.current.rotation.y,
        targetHeadY,
        clampedDelta * 4.2
      );
      headGroupRef.current.rotation.x = THREE.MathUtils.lerp(
        headGroupRef.current.rotation.x,
        targetHeadX,
        clampedDelta * 4.2
      );
    }

    if (orbitRing1Ref.current) {
      orbitRing1Ref.current.rotation.z = t * 0.22;
    }
    if (orbitRing2Ref.current) {
      orbitRing2Ref.current.rotation.z = -t * 0.16;
    }

    if (holoLeftRef.current) {
      holoLeftRef.current.position.y = 0.52 + Math.sin(t * 1.35) * 0.06;
    }
    if (holoRightRef.current) {
      holoRightRef.current.position.y = 0.32 + Math.cos(t * 1.15) * 0.065;
    }
    if (screenGlowRef.current) {
      screenGlowRef.current.emissiveIntensity = 1.2 + Math.sin(t * 2.4) * 0.15;
    }
  });

  return (
    <group position={[0, -0.25, 0]}>
      {/* === ORBITAL HOLOGRAPHIC RINGS BEHIND CHARACTER === */}
      <group position={[0, 0.25, -0.45]}>
        <mesh
          ref={orbitRing1Ref}
          rotation={[Math.PI * 0.36, 0.22, 0]}
          material={materials.emissiveCyan}
        >
          <torusGeometry args={[1.48, 0.006, 12, 96]} />
        </mesh>
        <mesh
          ref={orbitRing2Ref}
          rotation={[Math.PI * 0.58, -0.35, 0]}
          material={materials.emissivePurple}
        >
          <torusGeometry args={[1.68, 0.005, 12, 96]} />
        </mesh>
      </group>

      {/* === PEDESTAL HALO RING === */}
      <group position={[0, -1.06, 0]}>
        <mesh rotation={[Math.PI / 2, 0, 0]} material={materials.emissiveCyan}>
          <torusGeometry args={[0.92, 0.008, 12, 72]} />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]} material={materials.emissiveBlue}>
          <torusGeometry args={[1.18, 0.004, 12, 72]} />
        </mesh>
      </group>

      {/* === DEVELOPER TORSO & TECHWEAR HOODIE === */}
      <group position={[0, -0.22, 0]}>
        {/* Main sculpted torso */}
        <mesh
          position={[0, 0, 0]}
          scale={[1.08, 1.0, 0.72]}
          material={materials.hoodieDark}
          castShadow
          receiveShadow
        >
          <cylinderGeometry args={[0.48, 0.42, 1.16, 24]} />
        </mesh>

        {/* Sculpted chest tech-plate overlay */}
        <mesh
          position={[0, 0.16, 0.23]}
          scale={[1, 1, 0.55]}
          material={materials.hoodiePanel}
        >
          <boxGeometry args={[0.7, 0.58, 0.28]} />
        </mesh>

        {/* Center zipper seam with glowing cyan core */}
        <mesh position={[0, 0.02, 0.34]} material={materials.emissiveCyan}>
          <boxGeometry args={[0.014, 1.06, 0.02]} />
        </mesh>

        {/* Chest accent badge (orange & cyan telemetry bars) */}
        <mesh position={[-0.22, 0.3, 0.32]} material={materials.emissiveOrange}>
          <boxGeometry args={[0.12, 0.022, 0.02]} />
        </mesh>
        <mesh position={[-0.24, 0.25, 0.32]} material={materials.emissiveCyan}>
          <boxGeometry args={[0.08, 0.012, 0.02]} />
        </mesh>

        {/* Shoulder caps / structured hoodie yoke */}
        <mesh
          position={[-0.56, 0.38, 0]}
          scale={[1.05, 0.9, 0.85]}
          material={materials.hoodiePanel}
          castShadow
        >
          <sphereGeometry args={[0.25, 20, 20]} />
        </mesh>
        <mesh
          position={[0.56, 0.38, 0]}
          scale={[1.05, 0.9, 0.85]}
          material={materials.hoodiePanel}
          castShadow
        >
          <sphereGeometry args={[0.25, 20, 20]} />
        </mesh>

        {/* Glowing shoulder piping trims */}
        <mesh
          position={[-0.54, 0.47, 0.06]}
          rotation={[0, 0, 0.38]}
          material={materials.emissiveCyan}
        >
          <boxGeometry args={[0.26, 0.016, 0.02]} />
        </mesh>
        <mesh
          position={[0.54, 0.47, 0.06]}
          rotation={[0, 0, -0.38]}
          material={materials.emissivePurple}
        >
          <boxGeometry args={[0.26, 0.016, 0.02]} />
        </mesh>

        {/* Hoodie cowl / high tech collar */}
        <mesh
          position={[0, 0.62, -0.02]}
          rotation={[Math.PI / 2 - 0.15, 0, 0]}
          material={materials.hoodiePanel}
        >
          <torusGeometry args={[0.32, 0.11, 16, 32]} />
        </mesh>

        {/* Hoodie drawstrings + chrome aglets */}
        <mesh position={[-0.1, 0.34, 0.35]} material={materials.metalDark}>
          <cylinderGeometry args={[0.008, 0.008, 0.34, 8]} />
        </mesh>
        <mesh position={[-0.1, 0.16, 0.35]} material={materials.emissiveCyan}>
          <cylinderGeometry args={[0.012, 0.01, 0.045, 8]} />
        </mesh>
        <mesh position={[0.1, 0.34, 0.35]} material={materials.metalDark}>
          <cylinderGeometry args={[0.008, 0.008, 0.34, 8]} />
        </mesh>
        <mesh position={[0.1, 0.16, 0.35]} material={materials.emissivePurple}>
          <cylinderGeometry args={[0.012, 0.01, 0.045, 8]} />
        </mesh>

        {/* Lower hoodie hem & waist taper */}
        <mesh
          position={[0, -0.64, 0]}
          scale={[1.04, 1, 0.7]}
          material={materials.hoodiePanel}
        >
          <cylinderGeometry args={[0.43, 0.34, 0.18, 24]} />
        </mesh>
        <mesh
          position={[0, -0.58, 0.29]}
          material={materials.emissiveBlue}
        >
          <boxGeometry args={[0.62, 0.012, 0.018]} />
        </mesh>
      </group>

      {/* === HEAD, HOOD, VISOR & STUDIO HEADSET === */}
      <group ref={headGroupRef} position={[0, 0.72, 0.02]}>
        {/* Neck */}
        <mesh position={[0, -0.26, 0]} material={materials.skin}>
          <cylinderGeometry args={[0.11, 0.13, 0.24, 16]} />
        </mesh>

        {/* Sculpted head */}
        <mesh
          position={[0, 0.04, 0]}
          scale={[0.92, 1.06, 0.95]}
          material={materials.skin}
          castShadow
        >
          <sphereGeometry args={[0.29, 28, 28]} />
        </mesh>

        {/* Subtle stylized jawline */}
        <mesh
          position={[0, -0.1, 0.04]}
          scale={[0.84, 0.75, 0.85]}
          material={materials.skin}
        >
          <sphereGeometry args={[0.22, 20, 20]} />
        </mesh>

        {/* Stylized modern swept hair beneath hood */}
        <mesh
          position={[0, 0.17, 0.02]}
          scale={[1.02, 0.78, 1.02]}
          material={materials.hair}
        >
          <sphereGeometry args={[0.285, 22, 22]} />
        </mesh>
        <mesh
          position={[-0.08, 0.21, 0.19]}
          rotation={[0.28, -0.25, 0.22]}
          material={materials.hair}
        >
          <boxGeometry args={[0.22, 0.09, 0.16]} />
        </mesh>
        <mesh
          position={[0.1, 0.22, 0.17]}
          rotation={[0.3, 0.3, -0.18]}
          material={materials.hair}
        >
          <boxGeometry args={[0.18, 0.08, 0.14]} />
        </mesh>

        {/* Sweeping futuristic hoodie cowl arching behind & over head */}
        <mesh
          position={[0, 0.08, -0.08]}
          scale={[1.14, 1.18, 1.08]}
          material={materials.hoodieDark}
          castShadow
        >
          <sphereGeometry
            args={[0.37, 28, 24, 0, Math.PI * 2, 0, Math.PI * 0.68]}
          />
        </mesh>
        {/* Hood inner cyan rim trace */}
        <mesh
          position={[0, 0.06, 0.04]}
          rotation={[0, 0, 0]}
          material={materials.emissiveCyan}
        >
          <torusGeometry args={[0.37, 0.008, 10, 48, Math.PI * 1.15]} />
        </mesh>

        {/* Futuristic AR Developer Visor Glasses */}
        <group position={[0, 0.04, 0.24]}>
          {/* Curved glass visor shield */}
          <mesh scale={[1.06, 0.36, 0.45]} material={materials.visorGlass}>
            <cylinderGeometry
              args={[0.25, 0.25, 0.32, 24, 1, false, -Math.PI * 0.36, Math.PI * 0.72]}
            />
          </mesh>
          {/* Top & bottom thin luminous HUD frame lines */}
          <mesh position={[0, 0.062, 0.03]} material={materials.emissiveCyan}>
            <boxGeometry args={[0.42, 0.012, 0.02]} />
          </mesh>
          <mesh position={[0, -0.056, 0.03]} material={materials.emissiveBlue}>
            <boxGeometry args={[0.36, 0.008, 0.018]} />
          </mesh>
          {/* Subtle glowing eye-line telemetry dots inside visor */}
          <mesh position={[-0.09, 0.004, 0.04]} material={materials.emissiveCyan}>
            <boxGeometry args={[0.075, 0.016, 0.01]} />
          </mesh>
          <mesh position={[0.09, 0.004, 0.04]} material={materials.emissiveCyan}>
            <boxGeometry args={[0.075, 0.016, 0.01]} />
          </mesh>
        </group>

        {/* Pro Studio Headset */}
        <group position={[0, 0.04, 0]}>
          {/* Headband arch */}
          <mesh position={[0, 0.06, 0]} material={materials.metalDark}>
            <torusGeometry args={[0.33, 0.028, 12, 36, Math.PI]} />
          </mesh>
          {/* Left earcup */}
          <group position={[-0.31, -0.02, 0]}>
            <mesh
              rotation={[0, 0, Math.PI / 2]}
              material={materials.metalDark}
            >
              <cylinderGeometry args={[0.105, 0.105, 0.085, 20]} />
            </mesh>
            <mesh
              position={[-0.045, 0, 0]}
              rotation={[0, Math.PI / 2, 0]}
              material={materials.emissiveCyan}
            >
              <torusGeometry args={[0.072, 0.01, 10, 28]} />
            </mesh>
          </group>
          {/* Right earcup */}
          <group position={[0.31, -0.02, 0]}>
            <mesh
              rotation={[0, 0, Math.PI / 2]}
              material={materials.metalDark}
            >
              <cylinderGeometry args={[0.105, 0.105, 0.085, 20]} />
            </mesh>
            <mesh
              position={[0.045, 0, 0]}
              rotation={[0, Math.PI / 2, 0]}
              material={materials.emissivePurple}
            >
              <torusGeometry args={[0.072, 0.01, 10, 28]} />
            </mesh>
          </group>
          {/* Sleek microphone boom + orange active LED */}
          <mesh
            position={[-0.25, -0.14, 0.14]}
            rotation={[0.5, 0.55, 0.35]}
            material={materials.metalChrome}
          >
            <cylinderGeometry args={[0.007, 0.007, 0.24, 8]} />
          </mesh>
          <mesh
            position={[-0.14, -0.18, 0.25]}
            material={materials.emissiveOrange}
          >
            <sphereGeometry args={[0.016, 12, 12]} />
          </mesh>
        </group>
      </group>

      {/* === ARTICULATED ARMS WORKING ON FUTURISTIC LAPTOP === */}
      {/* Left arm */}
      <group position={[-0.58, 0.14, 0.02]}>
        {/* Upper arm */}
        <mesh
          position={[-0.08, -0.22, 0.08]}
          rotation={[0.32, 0, 0.22]}
          material={materials.hoodieDark}
          castShadow
        >
          <capsuleGeometry args={[0.13, 0.34, 10, 16]} />
        </mesh>
        {/* Forearm angled to laptop */}
        <mesh
          position={[0.1, -0.44, 0.38]}
          rotation={[1.18, 0.18, -0.42]}
          material={materials.hoodiePanel}
          castShadow
        >
          <capsuleGeometry args={[0.105, 0.34, 10, 16]} />
        </mesh>
        {/* Glowing wrist cuff */}
        <mesh
          position={[0.25, -0.49, 0.57]}
          rotation={[1.15, 0.15, -0.45]}
          material={materials.emissiveCyan}
        >
          <torusGeometry args={[0.095, 0.008, 8, 20]} />
        </mesh>
        {/* Hand resting near keyboard */}
        <mesh position={[0.31, -0.5, 0.64]} material={materials.skin}>
          <sphereGeometry args={[0.072, 14, 14]} />
        </mesh>
      </group>

      {/* Right arm */}
      <group position={[0.58, 0.14, 0.02]}>
        <mesh
          position={[0.08, -0.22, 0.08]}
          rotation={[0.32, 0, -0.22]}
          material={materials.hoodieDark}
          castShadow
        >
          <capsuleGeometry args={[0.13, 0.34, 10, 16]} />
        </mesh>
        <mesh
          position={[-0.1, -0.44, 0.38]}
          rotation={[1.18, -0.18, 0.42]}
          material={materials.hoodiePanel}
          castShadow
        >
          <capsuleGeometry args={[0.105, 0.34, 10, 16]} />
        </mesh>
        <mesh
          position={[-0.25, -0.49, 0.57]}
          rotation={[1.15, -0.15, 0.45]}
          material={materials.emissivePurple}
        >
          <torusGeometry args={[0.095, 0.008, 8, 20]} />
        </mesh>
        <mesh position={[-0.31, -0.5, 0.64]} material={materials.skin}>
          <sphereGeometry args={[0.072, 14, 14]} />
        </mesh>
      </group>

      {/* === FUTURISTIC DEVELOPER LAPTOP === */}
      <group position={[0, -0.42, 0.78]} rotation={[0.16, 0, 0]}>
        {/* Laptop base deck */}
        <mesh material={materials.metalDark} castShadow receiveShadow>
          <boxGeometry args={[0.88, 0.032, 0.56]} />
        </mesh>
        {/* Cyan chamfer strip along front edge */}
        <mesh position={[0, 0, 0.282]} material={materials.emissiveCyan}>
          <boxGeometry args={[0.86, 0.008, 0.008]} />
        </mesh>
        {/* Backlit keyboard surface */}
        <mesh position={[0, 0.018, -0.02]} material={materials.emissiveBlue}>
          <boxGeometry args={[0.72, 0.006, 0.3]} />
        </mesh>

        {/* Laptop hinged display lid */}
        <group position={[0, 0.27, -0.28]} rotation={[-0.26, 0, 0]}>
          {/* Outer anodized shell */}
          <mesh material={materials.metalDark} castShadow>
            <boxGeometry args={[0.88, 0.54, 0.024]} />
          </mesh>
          {/* Glowing screen facing developer */}
          <mesh position={[0, 0, 0.014]}>
            <planeGeometry args={[0.81, 0.47]} />
            <meshStandardMaterial
              ref={screenGlowRef}
              color="#0B192C"
              emissive="#3A9BFF"
              emissiveIntensity={1.25}
              roughness={0.15}
            />
          </mesh>
          {/* Glowing emblem on back of laptop lid (visible to viewer!) */}
          <group position={[0, 0, -0.015]}>
            {/* Outer diamond frame */}
            <mesh
              rotation={[0, 0, Math.PI / 4]}
              material={materials.emissiveCyan}
            >
              <torusGeometry args={[0.095, 0.008, 8, 4]} />
            </mesh>
            {/* Inner core pulse */}
            <mesh material={materials.emissivePurple}>
              <boxGeometry args={[0.045, 0.045, 0.006]} />
            </mesh>
            {/* Thin side tech lines on lid */}
            <mesh position={[-0.24, 0, 0]} material={materials.emissiveBlue}>
              <boxGeometry args={[0.16, 0.008, 0.005]} />
            </mesh>
            <mesh position={[0.24, 0, 0]} material={materials.emissiveBlue}>
              <boxGeometry args={[0.16, 0.008, 0.005]} />
            </mesh>
          </group>
        </group>

        {/* Real subtle bounce light cast upward from laptop screen */}
        <pointLight
          position={[0, 0.32, -0.05]}
          color="#58E6FF"
          intensity={1.6}
          distance={2.6}
          decay={2}
        />
      </group>

      {/* === FLOATING HOLOGRAPHIC CODE SHARD (LEFT) === */}
      <group
        ref={holoLeftRef}
        position={[-1.12, 0.52, 0.12]}
        rotation={[0.05, 0.42, -0.04]}
      >
        <mesh material={materials.holoGlass}>
          <boxGeometry args={[0.56, 0.34, 0.012]} />
        </mesh>
        {/* Top glowing cyan bar */}
        <mesh position={[0, 0.17, 0.008]} material={materials.emissiveCyan}>
          <boxGeometry args={[0.56, 0.01, 0.006]} />
        </mesh>
        {/* Procedural code lines */}
        <mesh position={[-0.08, 0.08, 0.01]} material={materials.emissiveCyan}>
          <boxGeometry args={[0.28, 0.018, 0.005]} />
        </mesh>
        <mesh position={[-0.02, 0.02, 0.01]} material={materials.emissivePurple}>
          <boxGeometry args={[0.38, 0.014, 0.005]} />
        </mesh>
        <mesh position={[-0.1, -0.04, 0.01]} material={materials.emissiveBlue}>
          <boxGeometry args={[0.22, 0.014, 0.005]} />
        </mesh>
        <mesh position={[-0.04, -0.1, 0.01]} material={materials.emissiveOrange}>
          <boxGeometry args={[0.32, 0.014, 0.005]} />
        </mesh>
      </group>

      {/* === FLOATING HOLOGRAPHIC ARCHITECTURE SHARD (RIGHT) === */}
      <group
        ref={holoRightRef}
        position={[1.14, 0.32, 0.08]}
        rotation={[-0.04, -0.45, 0.03]}
      >
        <mesh material={materials.holoGlass}>
          <boxGeometry args={[0.52, 0.32, 0.012]} />
        </mesh>
        <mesh position={[0, 0.16, 0.008]} material={materials.emissivePurple}>
          <boxGeometry args={[0.52, 0.01, 0.006]} />
        </mesh>
        {/* Mini node topology blocks */}
        <mesh position={[-0.14, 0.04, 0.01]} material={materials.emissiveCyan}>
          <boxGeometry args={[0.09, 0.09, 0.008]} />
        </mesh>
        <mesh position={[0, 0.04, 0.01]} material={materials.emissiveBlue}>
          <boxGeometry args={[0.09, 0.09, 0.008]} />
        </mesh>
        <mesh position={[0.14, 0.04, 0.01]} material={materials.emissivePurple}>
          <boxGeometry args={[0.09, 0.09, 0.008]} />
        </mesh>
        <mesh position={[0, -0.08, 0.01]} material={materials.emissiveCyan}>
          <boxGeometry args={[0.36, 0.014, 0.005]} />
        </mesh>
      </group>
    </group>
  );
}

export function DeveloperCharacter({
  modelUrl = null,
  reducedMotion = false,
  scrollProgressRef,
  scale = 1,
}: DeveloperCharacterProps) {
  const rigRef = useRef<THREE.Group | null>(null);

  useFrame((state, delta) => {
    if (!rigRef.current) return;
    const clampedDelta = Math.min(delta, 0.05);
    const scrollProgress = scrollProgressRef?.current ?? 0;

    if (reducedMotion) {
      rigRef.current.position.y = -scrollProgress * 0.6;
      return;
    }

    const t = state.clock.elapsedTime;
    const targetRotY = state.pointer.x * 0.24 + Math.sin(t * 0.45) * 0.06;
    const targetRotX = -state.pointer.y * 0.08 + scrollProgress * 0.18;
    const targetPosY = Math.sin(t * 0.9) * 0.05 - scrollProgress * 0.95;
    const targetPosZ = -scrollProgress * 0.6;

    rigRef.current.rotation.y = THREE.MathUtils.lerp(
      rigRef.current.rotation.y,
      targetRotY,
      clampedDelta * 3.2
    );
    rigRef.current.rotation.x = THREE.MathUtils.lerp(
      rigRef.current.rotation.x,
      targetRotX,
      clampedDelta * 3.2
    );
    rigRef.current.position.y = THREE.MathUtils.lerp(
      rigRef.current.position.y,
      targetPosY,
      clampedDelta * 4.0
    );
    rigRef.current.position.z = THREE.MathUtils.lerp(
      rigRef.current.position.z,
      targetPosZ,
      clampedDelta * 4.0
    );
  });

  return (
    <group ref={rigRef} scale={scale}>
      <Float
        speed={reducedMotion ? 0 : 1.4}
        rotationIntensity={reducedMotion ? 0 : 0.08}
        floatIntensity={reducedMotion ? 0 : 0.22}
      >
        {modelUrl ? (
          <Suspense
            fallback={
              <ProceduralDeveloperModel reducedMotion={reducedMotion} />
            }
          >
            <GlbDeveloperModel modelUrl={modelUrl} />
          </Suspense>
        ) : (
          <ProceduralDeveloperModel reducedMotion={reducedMotion} />
        )}
      </Float>
    </group>
  );
}
