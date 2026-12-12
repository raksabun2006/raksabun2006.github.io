"use client";

import {
  Suspense,
  useEffect,
  useMemo,
  useRef,
  type MutableRefObject,
} from "react";
import { useFrame } from "@react-three/fiber";
import { Float, RoundedBox, useGLTF } from "@react-three/drei";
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
 * Generates a crisp high-DPI CanvasTexture for a floating translucent code card.
 */
function createCodeCardTexture(variant: "api" | "arch"): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 320;
  const ctx = canvas.getContext("2d");
  if (!ctx) return new THREE.CanvasTexture(canvas);

  // Clean frosted white card surface
  ctx.fillStyle = "rgba(255, 255, 255, 0.96)";
  ctx.fillRect(0, 0, 512, 320);

  // Subtle architectural grid
  ctx.strokeStyle = "rgba(15, 23, 42, 0.05)";
  ctx.lineWidth = 1;
  for (let x = 0; x <= 512; x += 32) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 320);
    ctx.stroke();
  }
  for (let y = 0; y <= 320; y += 32) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(512, y);
    ctx.stroke();
  }

  // Border + top accent stripe
  ctx.strokeStyle = variant === "api" ? "#0284C7" : "#7C3AED";
  ctx.lineWidth = 4;
  ctx.strokeRect(2, 2, 508, 316);
  ctx.fillStyle = variant === "api" ? "#0284C7" : "#7C3AED";
  ctx.fillRect(0, 0, 512, 10);

  // Window header bar
  ctx.fillStyle = "#0B0E17";
  ctx.font = "600 18px monospace";
  ctx.fillText(
    variant === "api" ? "ApiController.java" : "cluster.topology",
    24,
    46
  );

  // Status pill
  ctx.fillStyle = variant === "api" ? "rgba(2, 132, 199, 0.14)" : "rgba(124, 58, 237, 0.14)";
  ctx.fillRect(368, 24, 120, 30);
  ctx.fillStyle = variant === "api" ? "#0284C7" : "#7C3AED";
  ctx.font = "700 14px monospace";
  ctx.fillText(variant === "api" ? "200 OK" : "ACTIVE", 398, 44);

  // Divider
  ctx.strokeStyle = "rgba(15, 23, 42, 0.12)";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(20, 66);
  ctx.lineTo(492, 66);
  ctx.stroke();

  if (variant === "api") {
    const lines: Array<{ color: string; text: string }> = [
      { color: "#7C3AED", text: "@RestController" },
      { color: "#0284C7", text: '@RequestMapping("/api/v1")' },
      { color: "#0B0E17", text: "public class CoreService {" },
      { color: "#2563EB", text: "  @GetMapping(\"/health\")" },
      { color: "#475569", text: "  Response<System> status() {" },
      { color: "#EA580C", text: "    return ok(\"RAKSA.DEV\");" },
      { color: "#0B0E17", text: "  }" },
      { color: "#0B0E17", text: "}" },
    ];
    ctx.font = "500 18px monospace";
    lines.forEach((line, idx) => {
      ctx.fillStyle = line.color;
      ctx.fillText(line.text, 28, 104 + idx * 27);
    });
  } else {
    // Crisp mini system topology boxes
    const nodes = [
      { x: 34, y: 102, w: 120, h: 64, label: "SPRING", sub: "API CORE", color: "#0284C7" },
      { x: 196, y: 102, w: 120, h: 64, label: "POSTGRES", sub: "RDBMS", color: "#2563EB" },
      { x: 358, y: 102, w: 120, h: 64, label: "DOCKER", sub: "CLOUD", color: "#7C3AED" },
    ];

    // Connectors
    ctx.strokeStyle = "#0284C7";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(154, 134);
    ctx.lineTo(196, 134);
    ctx.moveTo(316, 134);
    ctx.lineTo(358, 134);
    ctx.stroke();

    nodes.forEach((n) => {
      ctx.fillStyle = "#F8FAFC";
      ctx.fillRect(n.x, n.y, n.w, n.h);
      ctx.strokeStyle = n.color;
      ctx.lineWidth = 2.5;
      ctx.strokeRect(n.x, n.y, n.w, n.h);

      ctx.fillStyle = "#0B0E17";
      ctx.font = "700 16px monospace";
      ctx.fillText(n.label, n.x + 16, n.y + 30);
      ctx.fillStyle = n.color;
      ctx.font = "600 13px monospace";
      ctx.fillText(n.sub, n.x + 16, n.y + 50);
    });

    // Bottom metrics wave bars
    const heights = [28, 42, 34, 52, 46, 62, 48, 56, 40, 58, 44, 50];
    heights.forEach((h, i) => {
      ctx.fillStyle = i % 3 === 0 ? "#0284C7" : i % 3 === 1 ? "#7C3AED" : "#2563EB";
      ctx.fillRect(36 + i * 37, 286 - h, 22, h);
    });
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  texture.needsUpdate = true;
  return texture;
}

/**
 * Draws the expressive glowing visor face (eyes + micro telemetry) onto a dynamic canvas.
 */
function drawVisorFace(
  ctx: CanvasRenderingContext2D,
  options: { blink: number; happy: boolean; lookX: number; lookY: number; pulse: number }
) {
  const w = 512;
  const h = 256;
  ctx.clearRect(0, 0, w, h);

  // Deep piano-obsidian glass backdrop
  const bgGrad = ctx.createLinearGradient(0, 0, 0, h);
  bgGrad.addColorStop(0, "#050A14");
  bgGrad.addColorStop(0.5, "#081426");
  bgGrad.addColorStop(1, "#050A14");
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, w, h);

  // Subtle scanlines
  ctx.fillStyle = "rgba(56, 189, 248, 0.045)";
  for (let y = 0; y < h; y += 8) {
    ctx.fillRect(0, y, w, 2);
  }

  // Subtle corner HUD brackets inside visor
  ctx.strokeStyle = "rgba(56, 189, 248, 0.45)";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(32, 48);
  ctx.lineTo(32, 26);
  ctx.lineTo(62, 26);
  ctx.moveTo(w - 32, 48);
  ctx.lineTo(w - 32, 26);
  ctx.lineTo(w - 62, 26);
  ctx.moveTo(32, h - 48);
  ctx.lineTo(32, h - 26);
  ctx.lineTo(62, h - 26);
  ctx.moveTo(w - 32, h - 48);
  ctx.lineTo(w - 32, h - 26);
  ctx.lineTo(w - 62, h - 26);
  ctx.stroke();

  // Micro code tag at bottom center of visor
  ctx.fillStyle = "rgba(125, 211, 252, 0.55)";
  ctx.font = "600 15px monospace";
  ctx.textAlign = "center";
  ctx.fillText("< RAKSA.DEV // ONLINE >", w / 2, h - 26);

  // Expressive Eyes with smooth cursor tracking & blink
  const offsetX = options.lookX * 26;
  const offsetY = options.lookY * 14;
  const leftX = w * 0.34 + offsetX;
  const rightX = w * 0.66 + offsetX;
  const eyeY = h * 0.48 + offsetY;

  ctx.save();
  ctx.shadowColor = options.happy ? "#A78BFA" : "#38BDF8";
  ctx.shadowBlur = 24 + options.pulse * 8;

  if (options.happy) {
    // Cheerful curved ^ ^ eyes when clicked!
    ctx.strokeStyle = "#7DD3FC";
    ctx.lineWidth = 14;
    ctx.lineCap = "round";
    [leftX, rightX].forEach((cx) => {
      ctx.beginPath();
      ctx.arc(cx, eyeY + 12, 34, Math.PI * 1.15, Math.PI * 1.85);
      ctx.stroke();
    });
  } else {
    // Sleek glowing rounded digital visor eyes
    const eyeW = 54;
    const eyeH = Math.max(6, 46 * (1 - options.blink));
    const r = Math.min(20, eyeH / 2);

    const drawEye = (cx: number) => {
      const x = cx - eyeW / 2;
      const y = eyeY - eyeH / 2;
      const eyeGrad = ctx.createLinearGradient(x, y, x, y + eyeH);
      eyeGrad.addColorStop(0, "#E0F2FE");
      eyeGrad.addColorStop(0.45, "#38BDF8");
      eyeGrad.addColorStop(1, "#0284C7");
      ctx.fillStyle = eyeGrad;

      ctx.beginPath();
      ctx.roundRect(x, y, eyeW, eyeH, r);
      ctx.fill();

      // Tiny specular glint inside eye when open
      if (eyeH > 18) {
        ctx.fillStyle = "#FFFFFF";
        ctx.beginPath();
        ctx.arc(cx - 10, eyeY - eyeH * 0.2, 6, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    drawEye(leftX);
    drawEye(rightX);
  }
  ctx.restore();
}

/**
 * Sculpted Ceramic-White & Obsidian-Glass Cyber-Developer Companion
 * with smooth LatheGeometry industrial silhouettes, blinking interactive visor,
 * articulated hovering hands, and an upward-projecting holographic backend core.
 */
function ProceduralDeveloperModel({
  reducedMotion,
}: {
  reducedMotion: boolean;
}) {
  const headGroupRef = useRef<THREE.Group | null>(null);
  const coreCubeRef = useRef<THREE.Mesh | null>(null);
  const coreRingRef = useRef<THREE.Mesh | null>(null);
  const orbitRing1Ref = useRef<THREE.Mesh | null>(null);
  const orbitRing2Ref = useRef<THREE.Mesh | null>(null);
  const holoLeftRef = useRef<THREE.Group | null>(null);
  const holoRightRef = useRef<THREE.Group | null>(null);
  const leftHandRef = useRef<THREE.Group | null>(null);
  const rightHandRef = useRef<THREE.Group | null>(null);
  const visorMaterialRef = useRef<THREE.MeshStandardMaterial | null>(null);

  const elapsedTimeRef = useRef(0);
  const happyUntilRef = useRef(0);
  const blinkStateRef = useRef({ nextBlink: 2.8, blinking: 0 });

  // Smooth aerodynamic torso profile using LatheGeometry
  const torsoGeometry = useMemo(() => {
    const pts = [
      new THREE.Vector2(0.0, -0.58),
      new THREE.Vector2(0.24, -0.56),
      new THREE.Vector2(0.35, -0.44),
      new THREE.Vector2(0.44, -0.18),
      new THREE.Vector2(0.5, 0.16),
      new THREE.Vector2(0.48, 0.36),
      new THREE.Vector2(0.32, 0.48),
      new THREE.Vector2(0.18, 0.5),
      new THREE.Vector2(0.0, 0.5),
    ];
    return new THREE.LatheGeometry(pts, 48);
  }, []);

  // Sleek aerodynamic ceramic head dome profile using LatheGeometry
  const headShellGeometry = useMemo(() => {
    const pts = [
      new THREE.Vector2(0.0, -0.34),
      new THREE.Vector2(0.26, -0.33),
      new THREE.Vector2(0.42, -0.22),
      new THREE.Vector2(0.48, 0.0),
      new THREE.Vector2(0.46, 0.2),
      new THREE.Vector2(0.34, 0.35),
      new THREE.Vector2(0.16, 0.41),
      new THREE.Vector2(0.0, 0.42),
    ];
    return new THREE.LatheGeometry(pts, 48);
  }, []);

  // Dynamic Visor Canvas + Texture
  const visorResources = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 256;
    const ctx = canvas.getContext("2d");
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    if (ctx) {
      drawVisorFace(ctx, { blink: 0, happy: false, lookX: 0, lookY: 0, pulse: 0 });
      texture.needsUpdate = true;
    }
    return { canvas, ctx, texture };
  }, []);

  const codeCardTextures = useMemo(() => {
    return {
      api: createCodeCardTexture("api"),
      arch: createCodeCardTexture("arch"),
    };
  }, []);

  useEffect(() => {
    return () => {
      torsoGeometry.dispose();
      headShellGeometry.dispose();
      visorResources.texture.dispose();
      codeCardTextures.api.dispose();
      codeCardTextures.arch.dispose();
    };
  }, [torsoGeometry, headShellGeometry, visorResources, codeCardTextures]);

  const materials = useMemo(() => {
    return {
      ceramicWhite: new THREE.MeshPhysicalMaterial({
        color: "#F8FAFC",
        roughness: 0.22,
        metalness: 0.06,
        clearcoat: 0.85,
        clearcoatRoughness: 0.14,
      }),
      ceramicWarm: new THREE.MeshPhysicalMaterial({
        color: "#EEF2F7",
        roughness: 0.32,
        metalness: 0.1,
        clearcoat: 0.5,
      }),
      obsidian: new THREE.MeshPhysicalMaterial({
        color: "#0F172A",
        roughness: 0.24,
        metalness: 0.38,
        clearcoat: 0.9,
        clearcoatRoughness: 0.08,
      }),
      titanium: new THREE.MeshStandardMaterial({
        color: "#CBD5E1",
        roughness: 0.22,
        metalness: 0.88,
      }),
      chromeDark: new THREE.MeshStandardMaterial({
        color: "#334155",
        roughness: 0.26,
        metalness: 0.82,
      }),
      glowCyan: new THREE.MeshStandardMaterial({
        color: "#38BDF8",
        emissive: "#0EA5E9",
        emissiveIntensity: 1.8,
        roughness: 0.15,
      }),
      glowViolet: new THREE.MeshStandardMaterial({
        color: "#A78BFA",
        emissive: "#7C3AED",
        emissiveIntensity: 1.7,
        roughness: 0.15,
      }),
      glowCoral: new THREE.MeshStandardMaterial({
        color: "#FB923C",
        emissive: "#EA580C",
        emissiveIntensity: 1.65,
        roughness: 0.15,
      }),
      holoCrystal: new THREE.MeshPhysicalMaterial({
        color: "#38BDF8",
        emissive: "#0284C7",
        emissiveIntensity: 0.6,
        roughness: 0.06,
        metalness: 0.15,
        transmission: 0.45,
        transparent: true,
        opacity: 0.88,
        clearcoat: 1,
      }),
      beamGlass: new THREE.MeshBasicMaterial({
        color: "#38BDF8",
        transparent: true,
        opacity: 0.14,
        side: THREE.DoubleSide,
        depthWrite: false,
      }),
    };
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    elapsedTimeRef.current = t;
    const clampedDelta = Math.min(delta, 0.05);
    const isHappy = t < happyUntilRef.current;

    if (!reducedMotion) {
      // Smooth head tracking toward cursor
      if (headGroupRef.current) {
        const targetHeadY = state.pointer.x * 0.34 + Math.sin(t * 0.65) * 0.04;
        const targetHeadX = -state.pointer.y * 0.16 + Math.cos(t * 0.5) * 0.025;
        headGroupRef.current.rotation.y = THREE.MathUtils.lerp(
          headGroupRef.current.rotation.y,
          targetHeadY,
          clampedDelta * 4.5
        );
        headGroupRef.current.rotation.x = THREE.MathUtils.lerp(
          headGroupRef.current.rotation.x,
          targetHeadX,
          clampedDelta * 4.5
        );
      }

      // Natural blinking timer
      const b = blinkStateRef.current;
      if (t > b.nextBlink) {
        b.blinking = 1;
        b.nextBlink = t + 3.2 + (Math.sin(t * 7.3) + 1) * 1.4;
      }
      if (b.blinking > 0) {
        b.blinking = Math.max(0, b.blinking - clampedDelta * 7.5);
      }
      const blinkAmount = b.blinking > 0.5 ? (1 - b.blinking) * 2 : b.blinking * 2;

      const visorMap = visorMaterialRef.current?.map;
      if (visorResources.ctx && visorMap) {
        drawVisorFace(visorResources.ctx, {
          blink: blinkAmount,
          happy: isHappy,
          lookX: THREE.MathUtils.clamp(state.pointer.x, -1, 1),
          lookY: THREE.MathUtils.clamp(-state.pointer.y, -1, 1),
          pulse: Math.sin(t * 3) * 0.5 + 0.5,
        });
        visorMap.needsUpdate = true;
      }

      // Holographic core crystal spin (faster on happy click!)
      if (coreCubeRef.current) {
        const spinSpeed = isHappy ? 2.6 : 0.75;
        coreCubeRef.current.rotation.y += clampedDelta * spinSpeed;
        coreCubeRef.current.rotation.x += clampedDelta * (spinSpeed * 0.6);
        coreCubeRef.current.position.y = 0.24 + Math.sin(t * 2.2) * 0.035;
      }
      if (coreRingRef.current) {
        coreRingRef.current.rotation.z = -t * 1.1;
      }

      // Gentle delicate orbital rings
      if (orbitRing1Ref.current) {
        orbitRing1Ref.current.rotation.z = t * 0.24;
      }
      if (orbitRing2Ref.current) {
        orbitRing2Ref.current.rotation.z = -t * 0.18;
      }

      // Floating hands gently typing / conducting holographic console
      if (leftHandRef.current) {
        leftHandRef.current.position.y = -0.34 + Math.sin(t * 2.1) * 0.025;
      }
      if (rightHandRef.current) {
        rightHandRef.current.position.y = -0.34 + Math.cos(t * 2.1) * 0.025;
      }

      // Floating code cards gentle drift
      if (holoLeftRef.current) {
        holoLeftRef.current.position.y = 0.34 + Math.sin(t * 1.35) * 0.045;
      }
      if (holoRightRef.current) {
        holoRightRef.current.position.y = 0.18 + Math.cos(t * 1.2) * 0.045;
      }
    }
  });

  return (
    <group
      position={[0, -0.18, 0]}
      onClick={(e) => {
        e.stopPropagation();
        happyUntilRef.current = elapsedTimeRef.current + 1.5;
      }}
      onPointerOver={() => {
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        document.body.style.cursor = "auto";
      }}
    >
      {/* === DELICATE COMPACT GYROSCOPIC ORBITAL RINGS (NEVER CLIPPING HUD) === */}
      <group position={[0, 0.22, -0.35]}>
        <mesh
          ref={orbitRing1Ref}
          rotation={[Math.PI * 0.38, 0.26, 0]}
          material={materials.glowCyan}
        >
          <torusGeometry args={[1.14, 0.0055, 12, 96]} />
        </mesh>
        <mesh
          ref={orbitRing2Ref}
          rotation={[Math.PI * 0.56, -0.3, 0]}
          material={materials.glowViolet}
        >
          <torusGeometry args={[1.28, 0.0045, 12, 96]} />
        </mesh>
      </group>

      {/* === SLEEK LEVITATION PEDESTAL RINGS === */}
      <group position={[0, -0.92, 0]}>
        <mesh rotation={[Math.PI / 2, 0, 0]} material={materials.glowCyan}>
          <torusGeometry args={[0.72, 0.008, 12, 72]} />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]} material={materials.titanium}>
          <torusGeometry args={[0.92, 0.006, 12, 72]} />
        </mesh>
      </group>

      {/* === AERODYNAMIC CERAMIC-WHITE TORSO & COLLAR === */}
      <group position={[0, -0.22, 0]}>
        {/* Sculpted smooth ceramic torso */}
        <mesh
          geometry={torsoGeometry}
          scale={[1.05, 1.0, 0.78]}
          material={materials.ceramicWhite}
          castShadow
          receiveShadow
        />

        {/* Sleek obsidian-glass chest core recess */}
        <RoundedBox
          args={[0.42, 0.26, 0.14]}
          radius={0.05}
          smoothness={4}
          position={[0, 0.16, 0.32]}
          material={materials.obsidian}
        />
        {/* Glowing chest geometric core emblem */}
        <mesh
          position={[0, 0.16, 0.395]}
          rotation={[0, 0, Math.PI / 4]}
          material={materials.glowCyan}
        >
          <torusGeometry args={[0.06, 0.008, 8, 4]} />
        </mesh>
        <mesh position={[0, 0.16, 0.395]} material={materials.glowViolet}>
          <boxGeometry args={[0.036, 0.036, 0.01]} />
        </mesh>

        {/* Subtle telemetry dots beside chest emblem */}
        <mesh position={[-0.14, 0.16, 0.395]} material={materials.glowCoral}>
          <sphereGeometry args={[0.014, 12, 12]} />
        </mesh>
        <mesh position={[0.14, 0.16, 0.395]} material={materials.glowCyan}>
          <sphereGeometry args={[0.014, 12, 12]} />
        </mesh>

        {/* Sculpted obsidian tech collar around neck */}
        <mesh
          position={[0, 0.48, -0.02]}
          rotation={[Math.PI / 2 - 0.12, 0, 0]}
          material={materials.obsidian}
        >
          <torusGeometry args={[0.26, 0.065, 16, 40]} />
        </mesh>
        <mesh
          position={[0, 0.49, 0.02]}
          rotation={[Math.PI / 2 - 0.12, 0, 0]}
          material={materials.glowCyan}
        >
          <torusGeometry args={[0.28, 0.006, 10, 40]} />
        </mesh>

        {/* Rear ceramic techwear hood cowl (strictly behind neck, never blocking face) */}
        <mesh
          position={[0, 0.56, -0.22]}
          rotation={[-0.35, 0, 0]}
          scale={[1.05, 0.8, 0.65]}
          material={materials.ceramicWarm}
        >
          <torusGeometry args={[0.32, 0.1, 16, 36, Math.PI]} />
        </mesh>

        {/* Lower hover thruster base */}
        <mesh
          position={[0, -0.58, 0]}
          material={materials.obsidian}
        >
          <cylinderGeometry args={[0.25, 0.18, 0.12, 32]} />
        </mesh>
        <mesh
          position={[0, -0.64, 0]}
          rotation={[Math.PI / 2, 0, 0]}
          material={materials.glowCyan}
        >
          <torusGeometry args={[0.17, 0.012, 10, 32]} />
        </mesh>
      </group>

      {/* === SLEEK SCULPTED HEAD WITH EXPRESSIVE INTERACTIVE GLASS VISOR === */}
      <group ref={headGroupRef} position={[0, 0.68, 0.02]}>
        {/* Brushed titanium neck joint */}
        <mesh position={[0, -0.34, 0]} material={materials.titanium}>
          <cylinderGeometry args={[0.09, 0.11, 0.2, 24]} />
        </mesh>

        {/* Smooth ceramic pearl-white head shell */}
        <mesh
          geometry={headShellGeometry}
          scale={[1.12, 0.96, 1.02]}
          material={materials.ceramicWhite}
          castShadow
        />

        {/* Sleek dark anodized visor bezel framing the face */}
        <RoundedBox
          args={[0.84, 0.44, 0.26]}
          radius={0.14}
          smoothness={6}
          position={[0, -0.01, 0.34]}
          material={materials.obsidian}
        />

        {/* Expressive Interactive Glowing Face Screen inside bezel */}
        <mesh position={[0, -0.01, 0.476]}>
          <planeGeometry args={[0.7, 0.34]} />
          <meshStandardMaterial
            ref={visorMaterialRef}
            map={visorResources.texture}
            emissiveMap={visorResources.texture}
            emissive="#FFFFFF"
            emissiveIntensity={1.1}
            roughness={0.08}
            metalness={0.1}
          />
        </mesh>

        {/* Thin luminous cyan brow accent above visor */}
        <mesh position={[0, 0.22, 0.41]} material={materials.glowCyan}>
          <boxGeometry args={[0.38, 0.012, 0.012]} />
        </mesh>

        {/* Precision Studio Over-Ear Headphones */}
        <group position={[0, 0.02, 0]}>
          {/* Matte obsidian headband arch seamlessly hugging crown */}
          <mesh position={[0, 0.04, 0]} material={materials.obsidian}>
            <torusGeometry args={[0.52, 0.036, 14, 48, Math.PI]} />
          </mesh>
          {/* Titanium crown trim */}
          <mesh position={[0, 0.06, 0]} material={materials.titanium}>
            <torusGeometry args={[0.54, 0.012, 10, 48, Math.PI * 0.72]} />
          </mesh>

          {/* Left earcup */}
          <group position={[-0.53, -0.02, 0]}>
            <mesh
              rotation={[0, 0, Math.PI / 2]}
              material={materials.obsidian}
            >
              <cylinderGeometry args={[0.15, 0.15, 0.08, 28]} />
            </mesh>
            <mesh
              position={[-0.045, 0, 0]}
              rotation={[0, 0, Math.PI / 2]}
              material={materials.ceramicWhite}
            >
              <cylinderGeometry args={[0.12, 0.135, 0.06, 28]} />
            </mesh>
            <mesh
              position={[-0.078, 0, 0]}
              rotation={[0, Math.PI / 2, 0]}
              material={materials.glowCyan}
            >
              <torusGeometry args={[0.085, 0.011, 10, 32]} />
            </mesh>
          </group>

          {/* Right earcup */}
          <group position={[0.53, -0.02, 0]}>
            <mesh
              rotation={[0, 0, Math.PI / 2]}
              material={materials.obsidian}
            >
              <cylinderGeometry args={[0.15, 0.15, 0.08, 28]} />
            </mesh>
            <mesh
              position={[0.045, 0, 0]}
              rotation={[0, 0, Math.PI / 2]}
              material={materials.ceramicWhite}
            >
              <cylinderGeometry args={[0.12, 0.135, 0.06, 28]} />
            </mesh>
            <mesh
              position={[0.078, 0, 0]}
              rotation={[0, Math.PI / 2, 0]}
              material={materials.glowViolet}
            >
              <torusGeometry args={[0.085, 0.011, 10, 32]} />
            </mesh>
          </group>

          {/* Sleek curved mic boom + active coral LED */}
          <mesh
            position={[-0.44, -0.17, 0.2]}
            rotation={[0.55, 0.65, 0.4]}
            material={materials.chromeDark}
          >
            <cylinderGeometry args={[0.008, 0.008, 0.28, 10]} />
          </mesh>
          <mesh
            position={[-0.31, -0.22, 0.34]}
            material={materials.glowCoral}
          >
            <sphereGeometry args={[0.018, 14, 14]} />
          </mesh>
        </group>
      </group>

      {/* === CLEAN FLOATING ARTICULATED ARMS & HANDS (DESIGNER TOY PRECISION) === */}
      {/* Left shoulder & hovering hand */}
      <group position={[-0.64, -0.06, 0.08]}>
        <mesh material={materials.ceramicWhite} castShadow>
          <capsuleGeometry args={[0.105, 0.22, 12, 20]} />
        </mesh>
        <mesh position={[0, -0.18, 0.04]} material={materials.glowCyan}>
          <torusGeometry args={[0.075, 0.008, 10, 24]} />
        </mesh>
      </group>
      <group ref={leftHandRef} position={[-0.46, -0.34, 0.62]}>
        <RoundedBox
          args={[0.14, 0.09, 0.18]}
          radius={0.04}
          smoothness={4}
          rotation={[0.15, 0.25, 0]}
          material={materials.ceramicWhite}
          castShadow
        />
        <mesh position={[0, -0.02, 0.08]} material={materials.glowCyan}>
          <boxGeometry args={[0.08, 0.012, 0.012]} />
        </mesh>
      </group>

      {/* Right shoulder & hovering hand */}
      <group position={[0.64, -0.06, 0.08]}>
        <mesh material={materials.ceramicWhite} castShadow>
          <capsuleGeometry args={[0.105, 0.22, 12, 20]} />
        </mesh>
        <mesh position={[0, -0.18, 0.04]} material={materials.glowViolet}>
          <torusGeometry args={[0.075, 0.008, 10, 24]} />
        </mesh>
      </group>
      <group ref={rightHandRef} position={[0.46, -0.34, 0.62]}>
        <RoundedBox
          args={[0.14, 0.09, 0.18]}
          radius={0.04}
          smoothness={4}
          rotation={[0.15, -0.25, 0]}
          material={materials.ceramicWhite}
          castShadow
        />
        <mesh position={[0, -0.02, 0.08]} material={materials.glowViolet}>
          <boxGeometry args={[0.08, 0.012, 0.012]} />
        </mesh>
      </group>

      {/* === FLOATING ANODIZED HOLO-DECK + SPINNING 3D ARCHITECTURE CRYSTAL === */}
      <group position={[0, -0.48, 0.72]} rotation={[0.2, 0, 0]}>
        {/* Ultra-thin brushed titanium holo-deck slab */}
        <RoundedBox
          args={[0.92, 0.04, 0.5]}
          radius={0.018}
          smoothness={4}
          material={materials.titanium}
          castShadow
          receiveShadow
        />
        {/* Recessed obsidian glass touch surface */}
        <RoundedBox
          args={[0.78, 0.012, 0.36]}
          radius={0.005}
          position={[0, 0.02, 0]}
          material={materials.obsidian}
        />
        {/* Glowing perimeter track on holo-deck */}
        <mesh position={[0, 0.024, 0.23]} material={materials.glowCyan}>
          <boxGeometry args={[0.72, 0.008, 0.008]} />
        </mesh>

        {/* Upward holographic projection cone */}
        <mesh position={[0, 0.18, 0]} material={materials.beamGlass}>
          <cylinderGeometry args={[0.3, 0.11, 0.32, 24, 1, true]} />
        </mesh>

        {/* Spinning translucent holographic backend crystal core */}
        <mesh
          ref={coreCubeRef}
          position={[0, 0.24, 0]}
          material={materials.holoCrystal}
        >
          <octahedronGeometry args={[0.135, 0]} />
        </mesh>
        {/* Crisp wireframe halo around spinning crystal */}
        <mesh
          ref={coreRingRef}
          position={[0, 0.24, 0]}
          rotation={[Math.PI * 0.42, 0.2, 0]}
          material={materials.glowViolet}
        >
          <torusGeometry args={[0.21, 0.006, 10, 48]} />
        </mesh>

        {/* Soft real upward cyan bounce light from holo-deck */}
        <pointLight
          position={[0, 0.26, 0.04]}
          color="#38BDF8"
          intensity={1.6}
          distance={2.2}
          decay={2}
        />
      </group>

      {/* === REAL HIGH-DPI FLOATING CODE CARD (LEFT) === */}
      <group
        ref={holoLeftRef}
        position={[-1.02, 0.34, 0.18]}
        rotation={[0.04, 0.36, -0.02]}
      >
        <RoundedBox
          args={[0.58, 0.36, 0.018]}
          radius={0.008}
          material={materials.titanium}
        />
        <mesh position={[0, 0, 0.011]}>
          <planeGeometry args={[0.55, 0.34]} />
          <meshStandardMaterial
            map={codeCardTextures.api}
            roughness={0.22}
            metalness={0.05}
          />
        </mesh>
      </group>

      {/* === REAL HIGH-DPI FLOATING TOPOLOGY CARD (RIGHT) === */}
      <group
        ref={holoRightRef}
        position={[1.02, 0.18, 0.18]}
        rotation={[-0.03, -0.36, 0.02]}
      >
        <RoundedBox
          args={[0.58, 0.36, 0.018]}
          radius={0.008}
          material={materials.titanium}
        />
        <mesh position={[0, 0, 0.011]}>
          <planeGeometry args={[0.55, 0.34]} />
          <meshStandardMaterial
            map={codeCardTextures.arch}
            roughness={0.22}
            metalness={0.05}
          />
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
    const targetRotY = state.pointer.x * 0.22 + Math.sin(t * 0.45) * 0.05;
    const targetRotX = -state.pointer.y * 0.07 + scrollProgress * 0.16;
    const targetPosY = Math.sin(t * 0.95) * 0.045 - scrollProgress * 0.9;
    const targetPosZ = -scrollProgress * 0.55;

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
        speed={reducedMotion ? 0 : 1.35}
        rotationIntensity={reducedMotion ? 0 : 0.06}
        floatIntensity={reducedMotion ? 0 : 0.18}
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
