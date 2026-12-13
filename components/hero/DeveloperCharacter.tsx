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

export type DeveloperMode = "architect" | "focus" | "overclock";

export interface DeveloperCharacterProps {
  modelUrl?: string | null;
  reducedMotion?: boolean;
  scrollProgressRef?: MutableRefObject<number>;
  scale?: number;
  mode?: DeveloperMode;
  onCycleMode?: () => void;
}

function GlbDeveloperModel({ modelUrl }: { modelUrl: string }) {
  const { scene } = useGLTF(modelUrl);
  const cloned = useMemo(() => scene.clone(true), [scene]);
  return <primitive object={cloned} position={[0, -1.15, 0]} scale={1.15} />;
}

/**
 * High-contrast dark obsidian-glass CanvasTexture for floating code/topology chips.
 */
function createObsidianHoloCard(variant: "api" | "arch"): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 320;
  const ctx = canvas.getContext("2d");
  if (!ctx) return new THREE.CanvasTexture(canvas);

  const bg = ctx.createLinearGradient(0, 0, 512, 320);
  bg.addColorStop(0, "#090F1E");
  bg.addColorStop(1, "#0E172A");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 512, 320);

  ctx.strokeStyle = "rgba(56, 189, 248, 0.06)";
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

  const accent = variant === "api" ? "#38BDF8" : "#A78BFA";
  ctx.strokeStyle = accent;
  ctx.lineWidth = 4;
  ctx.strokeRect(2, 2, 508, 316);
  ctx.fillStyle = accent;
  ctx.fillRect(0, 0, 512, 8);

  const dotColors = ["#38BDF8", "#818CF8", "#FB923C"];
  dotColors.forEach((c, i) => {
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.arc(28 + i * 20, 38, 5, 0, Math.PI * 2);
    ctx.fill();
  });

  ctx.fillStyle = "#F8FAFC";
  ctx.font = "600 18px monospace";
  ctx.fillText(variant === "api" ? "CoreApi.java" : "system.nodes", 94, 44);

  ctx.fillStyle =
    variant === "api" ? "rgba(56, 189, 248, 0.18)" : "rgba(167, 139, 250, 0.18)";
  ctx.fillRect(376, 22, 114, 30);
  ctx.fillStyle = accent;
  ctx.font = "700 14px monospace";
  ctx.fillText(variant === "api" ? "200 OK" : "LIVE", 406, 42);

  ctx.strokeStyle = "rgba(248, 250, 252, 0.12)";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(20, 66);
  ctx.lineTo(492, 66);
  ctx.stroke();

  if (variant === "api") {
    const lines: Array<{ color: string; text: string }> = [
      { color: "#A78BFA", text: "@RestController" },
      { color: "#38BDF8", text: '@RequestMapping("/api/v1")' },
      { color: "#F8FAFC", text: "class BackendEngine {" },
      { color: "#60A5FA", text: '  @GetMapping("/scale")' },
      { color: "#CBD5E1", text: "  Mono<Status> execute() {" },
      { color: "#FB923C", text: '    return ok("RAKSA.DEV");' },
      { color: "#CBD5E1", text: "  }" },
      { color: "#F8FAFC", text: "}" },
    ];
    ctx.font = "500 19px monospace";
    lines.forEach((line, idx) => {
      ctx.fillStyle = line.color;
      ctx.fillText(line.text, 28, 104 + idx * 27);
    });
  } else {
    const nodes = [
      { x: 28, y: 96, w: 128, h: 66, label: "SPRING", sub: "REST API", color: "#38BDF8" },
      { x: 192, y: 96, w: 128, h: 66, label: "POSTGRES", sub: "DATA", color: "#60A5FA" },
      { x: 356, y: 96, w: 128, h: 66, label: "AWS", sub: "CLOUD", color: "#A78BFA" },
    ];

    ctx.strokeStyle = "#38BDF8";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(156, 129);
    ctx.lineTo(192, 129);
    ctx.moveTo(320, 129);
    ctx.lineTo(356, 129);
    ctx.stroke();

    nodes.forEach((n) => {
      ctx.fillStyle = "rgba(15, 23, 42, 0.9)";
      ctx.fillRect(n.x, n.y, n.w, n.h);
      ctx.strokeStyle = n.color;
      ctx.lineWidth = 2.5;
      ctx.strokeRect(n.x, n.y, n.w, n.h);

      ctx.fillStyle = "#F8FAFC";
      ctx.font = "700 17px monospace";
      ctx.fillText(n.label, n.x + 16, n.y + 30);
      ctx.fillStyle = n.color;
      ctx.font = "600 13px monospace";
      ctx.fillText(n.sub, n.x + 16, n.y + 52);
    });

    const heights = [30, 48, 36, 62, 50, 74, 56, 68, 44, 66, 52, 58];
    heights.forEach((h, i) => {
      ctx.fillStyle =
        i % 3 === 0 ? "#38BDF8" : i % 3 === 1 ? "#A78BFA" : "#60A5FA";
      ctx.fillRect(34 + i * 37, 290 - h, 22, h);
    });
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  texture.needsUpdate = true;
  return texture;
}

/**
 * Generates an illuminated futuristic keycap + emitter pad texture for the holo-deck.
 */
function createHoloDeckTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  if (!ctx) return new THREE.CanvasTexture(canvas);

  ctx.fillStyle = "#070D1B";
  ctx.fillRect(0, 0, 512, 256);

  const padGrad = ctx.createRadialGradient(256, 128, 12, 256, 128, 120);
  padGrad.addColorStop(0, "rgba(56, 189, 248, 0.55)");
  padGrad.addColorStop(0.5, "rgba(124, 58, 237, 0.18)");
  padGrad.addColorStop(1, "rgba(7, 13, 27, 0)");
  ctx.fillStyle = padGrad;
  ctx.fillRect(0, 0, 512, 256);

  ctx.strokeStyle = "rgba(56, 189, 248, 0.45)";
  ctx.fillStyle = "rgba(15, 23, 42, 0.85)";
  ctx.lineWidth = 2;

  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 11; col++) {
      if (col >= 4 && col <= 6 && row >= 1 && row <= 2) continue;
      const x = 34 + col * 41;
      const y = 32 + row * 48;
      ctx.fillRect(x, y, 33, 36);
      ctx.strokeRect(x, y, 33, 36);
    }
  }

  ctx.strokeStyle = "#38BDF8";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(256, 128, 52, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = "#A78BFA";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(256, 128, 34, 0, Math.PI * 2);
  ctx.stroke();

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  texture.needsUpdate = true;
  return texture;
}

/**
 * Draws the panoramic curved OLED visor face across all 3 interactive modes:
 * - architect: Calm blinking cyan eyes + cursor tracking
 * - focus: Sharp code-stream HUD + focused electric-blue visor eyes + live code ticks
 * - overclock: Energized curved ^ ^ violet/cyan eyes + live waveform equalizer
 */
function drawVisorFace(
  ctx: CanvasRenderingContext2D,
  options: {
    mode: DeveloperMode;
    blink: number;
    lookX: number;
    lookY: number;
    time: number;
  }
) {
  const w = 768;
  const h = 320;
  ctx.clearRect(0, 0, w, h);

  const bgGrad = ctx.createLinearGradient(0, 0, 0, h);
  if (options.mode === "overclock") {
    bgGrad.addColorStop(0, "#0B061C");
    bgGrad.addColorStop(0.5, "#150D33");
    bgGrad.addColorStop(1, "#090616");
  } else if (options.mode === "focus") {
    bgGrad.addColorStop(0, "#030A18");
    bgGrad.addColorStop(0.5, "#071C3A");
    bgGrad.addColorStop(1, "#030A18");
  } else {
    bgGrad.addColorStop(0, "#040812");
    bgGrad.addColorStop(0.5, "#08162C");
    bgGrad.addColorStop(1, "#040812");
  }
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, w, h);

  // Subtle scanlines
  ctx.fillStyle =
    options.mode === "overclock"
      ? "rgba(192, 132, 252, 0.05)"
      : "rgba(56, 189, 248, 0.04)";
  for (let y = 0; y < h; y += 8) {
    ctx.fillRect(0, y, w, 2);
  }

  // Side HUD brackets
  ctx.strokeStyle =
    options.mode === "overclock"
      ? "rgba(192, 132, 252, 0.55)"
      : "rgba(56, 189, 248, 0.45)";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(80, 72);
  ctx.lineTo(80, 44);
  ctx.lineTo(124, 44);
  ctx.moveTo(w - 80, 72);
  ctx.lineTo(w - 80, 44);
  ctx.lineTo(w - 124, 44);
  ctx.moveTo(80, h - 72);
  ctx.lineTo(80, h - 44);
  ctx.lineTo(124, h - 44);
  ctx.moveTo(w - 80, h - 72);
  ctx.lineTo(w - 80, h - 44);
  ctx.lineTo(w - 124, h - 44);
  ctx.stroke();

  // Mode-specific flanking code glyphs in FOCUS mode
  if (options.mode === "focus") {
    ctx.fillStyle = "rgba(56, 189, 248, 0.38)";
    ctx.font = "600 15px monospace";
    ctx.textAlign = "left";
    const shift = Math.floor(options.time * 4) % 4;
    const snippets = ["API::OK", "SQL::TX", "JWT::OK", "JVM::UP"];
    for (let i = 0; i < 4; i++) {
      ctx.fillText(snippets[(i + shift) % 4], 96, 110 + i * 34);
    }
    ctx.textAlign = "right";
    for (let i = 0; i < 4; i++) {
      ctx.fillText(`0x${((i + shift + 1) * 14).toString(16).toUpperCase()}`, w - 96, 110 + i * 34);
    }
  }

  // Live waveform equalizer in OVERCLOCK mode
  if (options.mode === "overclock") {
    for (let i = 0; i < 16; i++) {
      const barH = 12 + Math.abs(Math.sin(options.time * 7 + i * 0.7)) * 28;
      ctx.fillStyle = i % 2 === 0 ? "#38BDF8" : "#C084FC";
      ctx.fillRect(216 + i * 21, h - 76 - barH, 10, barH);
    }
  }

  // Bottom status telemetry
  ctx.fillStyle =
    options.mode === "overclock"
      ? "rgba(216, 180, 254, 0.92)"
      : "rgba(125, 211, 252, 0.78)";
  ctx.font = "700 17px monospace";
  ctx.textAlign = "center";
  const statusLabel =
    options.mode === "overclock"
      ? "< OVERCLOCK // MAX THROUGHPUT >"
      : options.mode === "focus"
        ? "< FOCUS // BUILDING APIS >"
        : "< RAKSA.DEV // ARCHITECT >";
  ctx.fillText(statusLabel, w / 2, h - 34);

  // Expressive Eyes
  const offsetX = options.lookX * 36;
  const offsetY = options.lookY * 18;
  const leftX = w * 0.36 + offsetX;
  const rightX = w * 0.64 + offsetX;
  const eyeY = h * (options.mode === "overclock" ? 0.42 : 0.46) + offsetY;
  const pulse = Math.sin(options.time * 3.5) * 0.5 + 0.5;

  ctx.save();
  ctx.shadowColor = options.mode === "overclock" ? "#C084FC" : "#38BDF8";
  ctx.shadowBlur = 28 + pulse * 12;

  if (options.mode === "overclock") {
    ctx.strokeStyle = "#E0F2FE";
    ctx.lineWidth = 18;
    ctx.lineCap = "round";
    [leftX, rightX].forEach((cx) => {
      ctx.beginPath();
      ctx.arc(cx, eyeY + 18, 44, Math.PI * 1.15, Math.PI * 1.85);
      ctx.stroke();
    });
  } else if (options.mode === "focus") {
    // Sleek focused cyber-visor bars (< />)
    const eyeW = 78;
    const eyeH = Math.max(8, 36 * (1 - options.blink));
    [leftX, rightX].forEach((cx) => {
      const grad = ctx.createLinearGradient(cx - eyeW / 2, 0, cx + eyeW / 2, 0);
      grad.addColorStop(0, "#38BDF8");
      grad.addColorStop(0.5, "#E0F2FE");
      grad.addColorStop(1, "#60A5FA");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.roundRect(cx - eyeW / 2, eyeY - eyeH / 2, eyeW, eyeH, 12);
      ctx.fill();
    });
  } else {
    const eyeW = 74;
    const eyeH = Math.max(8, 66 * (1 - options.blink));
    const r = Math.min(28, eyeH / 2);

    const drawEye = (cx: number) => {
      const x = cx - eyeW / 2;
      const y = eyeY - eyeH / 2;
      const eyeGrad = ctx.createLinearGradient(x, y, x, y + eyeH);
      eyeGrad.addColorStop(0, "#F0F9FF");
      eyeGrad.addColorStop(0.45, "#38BDF8");
      eyeGrad.addColorStop(1, "#0284C7");
      ctx.fillStyle = eyeGrad;

      ctx.beginPath();
      ctx.roundRect(x, y, eyeW, eyeH, r);
      ctx.fill();

      if (eyeH > 24) {
        ctx.fillStyle = "#FFFFFF";
        ctx.beginPath();
        ctx.arc(cx - 14, eyeY - eyeH * 0.2, 8, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(cx + 10, eyeY + eyeH * 0.16, 3.5, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    drawEye(leftX);
    drawEye(rightX);
  }
  ctx.restore();
}

function ProceduralDeveloperModel({
  reducedMotion,
  mode = "architect",
  onCycleMode,
}: {
  reducedMotion: boolean;
  mode: DeveloperMode;
  onCycleMode?: () => void;
}) {
  const headGroupRef = useRef<THREE.Group | null>(null);
  const coreInnerRef = useRef<THREE.Mesh | null>(null);
  const coreCageRef = useRef<THREE.Mesh | null>(null);
  const satOrbitRef = useRef<THREE.Group | null>(null);
  const orbitRing1Ref = useRef<THREE.Group | null>(null);
  const orbitRing2Ref = useRef<THREE.Group | null>(null);
  const pulseRingRef = useRef<THREE.Mesh | null>(null);
  const holoTopRightRef = useRef<THREE.Group | null>(null);
  const holoMidLeftRef = useRef<THREE.Group | null>(null);
  const leftHandRef = useRef<THREE.Group | null>(null);
  const rightHandRef = useRef<THREE.Group | null>(null);
  const visorMaterialRef = useRef<THREE.MeshStandardMaterial | null>(null);

  const blinkStateRef = useRef({ nextBlink: 2.8, blinking: 0 });
  const modeRef = useRef<DeveloperMode>(mode);

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

  const torsoGeometry = useMemo(() => {
    const pts = [
      new THREE.Vector2(0.0, -0.56),
      new THREE.Vector2(0.22, -0.54),
      new THREE.Vector2(0.34, -0.42),
      new THREE.Vector2(0.43, -0.16),
      new THREE.Vector2(0.49, 0.18),
      new THREE.Vector2(0.46, 0.36),
      new THREE.Vector2(0.31, 0.47),
      new THREE.Vector2(0.17, 0.49),
      new THREE.Vector2(0.0, 0.49),
    ];
    return new THREE.LatheGeometry(pts, 48);
  }, []);

  const headShellGeometry = useMemo(() => {
    const pts = [
      new THREE.Vector2(0.0, -0.32),
      new THREE.Vector2(0.25, -0.31),
      new THREE.Vector2(0.4, -0.2),
      new THREE.Vector2(0.455, 0.0),
      new THREE.Vector2(0.44, 0.19),
      new THREE.Vector2(0.32, 0.33),
      new THREE.Vector2(0.15, 0.39),
      new THREE.Vector2(0.0, 0.4),
    ];
    return new THREE.LatheGeometry(pts, 48);
  }, []);

  const visorResources = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 768;
    canvas.height = 320;
    const ctx = canvas.getContext("2d");
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = 4;
    if (ctx) {
      drawVisorFace(ctx, {
        mode: "architect",
        blink: 0,
        lookX: 0,
        lookY: 0,
        time: 0,
      });
      texture.needsUpdate = true;
    }
    return { canvas, ctx, texture };
  }, []);

  const textures = useMemo(() => {
    return {
      apiCard: createObsidianHoloCard("api"),
      archCard: createObsidianHoloCard("arch"),
      holoDeck: createHoloDeckTexture(),
    };
  }, []);

  useEffect(() => {
    return () => {
      torsoGeometry.dispose();
      headShellGeometry.dispose();
      visorResources.texture.dispose();
      textures.apiCard.dispose();
      textures.archCard.dispose();
      textures.holoDeck.dispose();
    };
  }, [torsoGeometry, headShellGeometry, visorResources, textures]);

  const materials = useMemo(() => {
    return {
      ceramicWhite: new THREE.MeshPhysicalMaterial({
        color: "#F8FAFC",
        roughness: 0.18,
        metalness: 0.05,
        clearcoat: 0.92,
        clearcoatRoughness: 0.12,
      }),
      obsidian: new THREE.MeshPhysicalMaterial({
        color: "#0A101F",
        roughness: 0.18,
        metalness: 0.42,
        clearcoat: 1.0,
        clearcoatRoughness: 0.06,
      }),
      titanium: new THREE.MeshStandardMaterial({
        color: "#CBD5E1",
        roughness: 0.2,
        metalness: 0.9,
      }),
      chromeDark: new THREE.MeshStandardMaterial({
        color: "#334155",
        roughness: 0.24,
        metalness: 0.86,
      }),
      glowCyan: new THREE.MeshStandardMaterial({
        color: "#38BDF8",
        emissive: "#0EA5E9",
        emissiveIntensity: 1.9,
        roughness: 0.15,
      }),
      glowViolet: new THREE.MeshStandardMaterial({
        color: "#A78BFA",
        emissive: "#7C3AED",
        emissiveIntensity: 1.8,
        roughness: 0.15,
      }),
      glowCoral: new THREE.MeshStandardMaterial({
        color: "#FB923C",
        emissive: "#EA580C",
        emissiveIntensity: 1.75,
        roughness: 0.15,
      }),
      holoCrystal: new THREE.MeshPhysicalMaterial({
        color: "#38BDF8",
        emissive: "#0284C7",
        emissiveIntensity: 0.85,
        roughness: 0.06,
        metalness: 0.2,
        transparent: true,
        opacity: 0.9,
        clearcoat: 1,
      }),
      wireCage: new THREE.MeshBasicMaterial({
        color: "#7C3AED",
        wireframe: true,
        transparent: true,
        opacity: 0.65,
      }),
      beamGlass: new THREE.MeshBasicMaterial({
        color: "#38BDF8",
        transparent: true,
        opacity: 0.12,
        side: THREE.DoubleSide,
        depthWrite: false,
      }),
      pulseHalo: new THREE.MeshBasicMaterial({
        color: "#7C3AED",
        transparent: true,
        opacity: 0.0,
        side: THREE.DoubleSide,
        depthWrite: false,
      }),
    };
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const clampedDelta = Math.min(delta, 0.05);
    const activeMode = modeRef.current;

    if (!reducedMotion) {
      if (headGroupRef.current) {
        const targetHeadY = state.pointer.x * 0.32 + Math.sin(t * 0.65) * 0.04;
        const targetHeadX =
          -state.pointer.y * 0.15 +
          (activeMode === "focus" ? 0.12 : 0) +
          Math.cos(t * 0.5) * 0.025;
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

      const b = blinkStateRef.current;
      if (t > b.nextBlink) {
        b.blinking = 1;
        b.nextBlink = t + 3.0 + (Math.sin(t * 7.3) + 1) * 1.4;
      }
      if (b.blinking > 0) {
        b.blinking = Math.max(0, b.blinking - clampedDelta * 7.5);
      }
      const blinkAmount =
        b.blinking > 0.5 ? (1 - b.blinking) * 2 : b.blinking * 2;

      const visorMap = visorMaterialRef.current?.map;
      if (visorResources.ctx && visorMap) {
        drawVisorFace(visorResources.ctx, {
          mode: activeMode,
          blink: blinkAmount,
          lookX: THREE.MathUtils.clamp(state.pointer.x, -1, 1),
          lookY: THREE.MathUtils.clamp(-state.pointer.y, -1, 1),
          time: t,
        });
        visorMap.needsUpdate = true;
      }

      const spinMult =
        activeMode === "overclock" ? 2.6 : activeMode === "focus" ? 1.45 : 1.0;

      if (coreInnerRef.current) {
        coreInnerRef.current.rotation.y += clampedDelta * 0.9 * spinMult;
        coreInnerRef.current.rotation.x += clampedDelta * 0.5 * spinMult;
        const targetScale = activeMode === "overclock" ? 1.2 : 1.0;
        coreInnerRef.current.scale.setScalar(
          THREE.MathUtils.lerp(
            coreInnerRef.current.scale.x,
            targetScale,
            clampedDelta * 5.5
          )
        );
      }
      if (coreCageRef.current) {
        coreCageRef.current.rotation.y -= clampedDelta * 0.65 * spinMult;
        coreCageRef.current.rotation.z += clampedDelta * 0.35 * spinMult;
      }
      if (satOrbitRef.current) {
        satOrbitRef.current.rotation.y += clampedDelta * 1.15 * spinMult;
      }

      if (orbitRing1Ref.current) {
        orbitRing1Ref.current.rotation.z = t * 0.28 * spinMult;
      }
      if (orbitRing2Ref.current) {
        orbitRing2Ref.current.rotation.z = -t * 0.22 * spinMult;
      }

      // Expanding pedestal shockwave halo in Overclock mode
      if (pulseRingRef.current) {
        const mat = pulseRingRef.current.material as THREE.MeshBasicMaterial;
        if (activeMode === "overclock") {
          const cycle = (t * 0.9) % 1;
          pulseRingRef.current.scale.setScalar(0.65 + cycle * 0.95);
          mat.opacity = (1 - cycle) * 0.55;
        } else {
          mat.opacity = THREE.MathUtils.lerp(mat.opacity, 0, clampedDelta * 6);
        }
      }

      // Dynamic typing cadence in FOCUS mode vs calm hover in ARCHITECT
      const handFreq =
        activeMode === "focus" ? 8.5 : activeMode === "overclock" ? 5.2 : 2.3;
      const handAmp = activeMode === "focus" ? 0.032 : 0.02;
      if (leftHandRef.current) {
        leftHandRef.current.position.y = -0.34 + Math.sin(t * handFreq) * handAmp;
      }
      if (rightHandRef.current) {
        rightHandRef.current.position.y =
          -0.34 + Math.sin(t * handFreq + Math.PI) * handAmp;
      }

      if (holoTopRightRef.current) {
        holoTopRightRef.current.position.y = 0.34 + Math.sin(t * 1.3) * 0.04;
      }
      if (holoMidLeftRef.current) {
        holoMidLeftRef.current.position.y = 0.24 + Math.cos(t * 1.2) * 0.04;
      }
    }
  });

  return (
    <group
      position={[0, -0.14, 0]}
      onClick={(e) => {
        e.stopPropagation();
        onCycleMode?.();
      }}
      onPointerOver={() => {
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        document.body.style.cursor = "auto";
      }}
    >
      {/* === COMPACT PRECISION ORBITAL RINGS WITH SATELLITE BEADS === */}
      <group position={[0, 0.22, -0.3]}>
        <group ref={orbitRing1Ref} rotation={[Math.PI * 0.38, 0.28, 0]}>
          <mesh material={materials.glowCyan}>
            <torusGeometry args={[1.02, 0.005, 12, 96]} />
          </mesh>
          <mesh position={[1.02, 0, 0]} material={materials.glowCyan}>
            <sphereGeometry args={[0.026, 14, 14]} />
          </mesh>
        </group>

        <group ref={orbitRing2Ref} rotation={[Math.PI * 0.56, -0.32, 0]}>
          <mesh material={materials.glowViolet}>
            <torusGeometry args={[1.15, 0.0045, 12, 96]} />
          </mesh>
          <mesh position={[-1.15, 0, 0]} material={materials.glowViolet}>
            <sphereGeometry args={[0.024, 14, 14]} />
          </mesh>
        </group>
      </group>

      {/* === PRECISION GYROSCOPIC LEVITATION BASE + OVERCLOCK PULSE RING === */}
      <group position={[0, -0.9, 0]}>
        <mesh rotation={[Math.PI / 2, 0, 0]} material={materials.glowCyan}>
          <torusGeometry args={[0.64, 0.008, 12, 72]} />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]} material={materials.titanium}>
          <torusGeometry args={[0.84, 0.006, 12, 72]} />
        </mesh>
        <mesh
          ref={pulseRingRef}
          rotation={[-Math.PI / 2, 0, 0]}
          material={materials.pulseHalo}
        >
          <ringGeometry args={[0.72, 0.78, 64]} />
        </mesh>
      </group>

      {/* === AERODYNAMIC CERAMIC-WHITE TORSO & OBSIDIAN CHEST CORE === */}
      <group position={[0, -0.22, 0]}>
        <mesh
          geometry={torsoGeometry}
          scale={[1.04, 1.0, 0.78]}
          material={materials.ceramicWhite}
          castShadow
          receiveShadow
        />

        <RoundedBox
          args={[0.42, 0.24, 0.14]}
          radius={0.055}
          smoothness={5}
          position={[0, 0.16, 0.33]}
          material={materials.obsidian}
        />
        <mesh
          position={[0, 0.16, 0.405]}
          rotation={[0, 0, Math.PI / 4]}
          material={materials.glowCyan}
        >
          <torusGeometry args={[0.055, 0.008, 8, 4]} />
        </mesh>
        <mesh position={[0, 0.16, 0.405]} material={materials.glowViolet}>
          <boxGeometry args={[0.032, 0.032, 0.01]} />
        </mesh>
        <mesh position={[-0.14, 0.16, 0.405]} material={materials.glowCoral}>
          <sphereGeometry args={[0.014, 12, 12]} />
        </mesh>
        <mesh position={[0.14, 0.16, 0.405]} material={materials.glowCyan}>
          <sphereGeometry args={[0.014, 12, 12]} />
        </mesh>

        <mesh
          position={[0, 0.47, -0.02]}
          rotation={[Math.PI / 2 - 0.12, 0, 0]}
          material={materials.obsidian}
        >
          <torusGeometry args={[0.25, 0.062, 16, 40]} />
        </mesh>
        <mesh
          position={[0, 0.48, 0.02]}
          rotation={[Math.PI / 2 - 0.12, 0, 0]}
          material={materials.glowCyan}
        >
          <torusGeometry args={[0.27, 0.006, 10, 40]} />
        </mesh>

        <mesh position={[0, -0.56, 0]} material={materials.obsidian}>
          <cylinderGeometry args={[0.24, 0.17, 0.12, 32]} />
        </mesh>
        <mesh
          position={[0, -0.62, 0]}
          rotation={[Math.PI / 2, 0, 0]}
          material={materials.glowCyan}
        >
          <torusGeometry args={[0.16, 0.012, 10, 32]} />
        </mesh>
      </group>

      {/* === HEAD WITH SEAMLESS CURVED PANORAMIC OLED GLASS VISOR === */}
      <group ref={headGroupRef} position={[0, 0.66, 0.02]}>
        <mesh position={[0, -0.32, 0]} material={materials.titanium}>
          <cylinderGeometry args={[0.088, 0.105, 0.2, 24]} />
        </mesh>

        <mesh
          geometry={headShellGeometry}
          scale={[1.0, 0.96, 0.96]}
          material={materials.ceramicWhite}
          castShadow
        />

        <mesh position={[0, -0.01, 0]} material={materials.obsidian}>
          <cylinderGeometry
            args={[
              0.478,
              0.468,
              0.38,
              44,
              1,
              true,
              -Math.PI * 0.34,
              Math.PI * 0.68,
            ]}
          />
        </mesh>

        <mesh
          position={[0, 0.18, 0]}
          rotation={[Math.PI / 2, -Math.PI * 0.16, 0]}
          material={materials.obsidian}
        >
          <torusGeometry args={[0.478, 0.017, 12, 44, Math.PI * 0.68]} />
        </mesh>
        <mesh
          position={[0, -0.2, 0]}
          rotation={[Math.PI / 2, -Math.PI * 0.16, 0]}
          material={materials.obsidian}
        >
          <torusGeometry args={[0.468, 0.017, 12, 44, Math.PI * 0.68]} />
        </mesh>

        <mesh position={[0, -0.01, 0]}>
          <cylinderGeometry
            args={[
              0.486,
              0.476,
              0.34,
              44,
              1,
              true,
              -Math.PI * 0.31,
              Math.PI * 0.62,
            ]}
          />
          <meshStandardMaterial
            ref={visorMaterialRef}
            map={visorResources.texture}
            emissiveMap={visorResources.texture}
            emissive="#FFFFFF"
            emissiveIntensity={1.15}
            roughness={0.06}
            metalness={0.08}
          />
        </mesh>

        {/* Precision Studio Over-Ear Headphones */}
        <group position={[0, 0.02, 0]}>
          <mesh position={[0, 0.04, 0]} material={materials.obsidian}>
            <torusGeometry args={[0.475, 0.032, 14, 48, Math.PI]} />
          </mesh>
          <mesh position={[0, 0.055, 0]} material={materials.titanium}>
            <torusGeometry args={[0.495, 0.011, 10, 48, Math.PI * 0.72]} />
          </mesh>

          <group position={[-0.478, -0.02, 0]}>
            <mesh
              rotation={[0, 0, Math.PI / 2]}
              material={materials.obsidian}
            >
              <cylinderGeometry args={[0.145, 0.145, 0.075, 28]} />
            </mesh>
            <mesh
              position={[-0.042, 0, 0]}
              rotation={[0, 0, Math.PI / 2]}
              material={materials.ceramicWhite}
            >
              <cylinderGeometry args={[0.115, 0.13, 0.055, 28]} />
            </mesh>
            <mesh
              position={[-0.072, 0, 0]}
              rotation={[0, Math.PI / 2, 0]}
              material={materials.glowCyan}
            >
              <torusGeometry args={[0.08, 0.01, 10, 32]} />
            </mesh>
          </group>

          <group position={[0.478, -0.02, 0]}>
            <mesh
              rotation={[0, 0, Math.PI / 2]}
              material={materials.obsidian}
            >
              <cylinderGeometry args={[0.145, 0.145, 0.075, 28]} />
            </mesh>
            <mesh
              position={[0.042, 0, 0]}
              rotation={[0, 0, Math.PI / 2]}
              material={materials.ceramicWhite}
            >
              <cylinderGeometry args={[0.115, 0.13, 0.055, 28]} />
            </mesh>
            <mesh
              position={[0.072, 0, 0]}
              rotation={[0, Math.PI / 2, 0]}
              material={materials.glowViolet}
            >
              <torusGeometry args={[0.08, 0.01, 10, 32]} />
            </mesh>
          </group>

          <mesh
            position={[-0.43, -0.16, 0.22]}
            rotation={[0.55, 0.65, 0.4]}
            material={materials.chromeDark}
          >
            <cylinderGeometry args={[0.007, 0.007, 0.26, 10]} />
          </mesh>
          <mesh
            position={[-0.31, -0.21, 0.35]}
            material={materials.glowCoral}
          >
            <sphereGeometry args={[0.017, 14, 14]} />
          </mesh>
        </group>
      </group>

      {/* === ARTICULATED AERODYNAMIC ARMS & HOVERING HANDS === */}
      <group position={[-0.52, 0.05, 0.04]}>
        <mesh material={materials.obsidian}>
          <sphereGeometry args={[0.095, 18, 18]} />
        </mesh>
        <mesh
          position={[-0.08, -0.14, 0.12]}
          rotation={[0.55, 0.18, 0.34]}
          material={materials.ceramicWhite}
          castShadow
        >
          <capsuleGeometry args={[0.082, 0.2, 12, 20]} />
        </mesh>
        <mesh
          position={[-0.1, -0.18, 0.18]}
          rotation={[0.55, 0.18, 0.34]}
          material={materials.glowCyan}
        >
          <torusGeometry args={[0.084, 0.007, 8, 24]} />
        </mesh>
      </group>
      <group ref={leftHandRef} position={[-0.43, -0.34, 0.56]}>
        <RoundedBox
          args={[0.13, 0.075, 0.17]}
          radius={0.034}
          smoothness={4}
          rotation={[0.18, 0.32, -0.06]}
          material={materials.ceramicWhite}
          castShadow
        />
        <mesh position={[0, -0.015, 0.075]} material={materials.glowCyan}>
          <boxGeometry args={[0.075, 0.012, 0.012]} />
        </mesh>
      </group>

      <group position={[0.52, 0.05, 0.04]}>
        <mesh material={materials.obsidian}>
          <sphereGeometry args={[0.095, 18, 18]} />
        </mesh>
        <mesh
          position={[0.08, -0.14, 0.12]}
          rotation={[0.55, -0.18, -0.34]}
          material={materials.ceramicWhite}
          castShadow
        >
          <capsuleGeometry args={[0.082, 0.2, 12, 20]} />
        </mesh>
        <mesh
          position={[0.1, -0.18, 0.18]}
          rotation={[0.55, -0.18, -0.34]}
          material={materials.glowViolet}
        >
          <torusGeometry args={[0.084, 0.007, 8, 24]} />
        </mesh>
      </group>
      <group ref={rightHandRef} position={[0.43, -0.34, 0.56]}>
        <RoundedBox
          args={[0.13, 0.075, 0.17]}
          radius={0.034}
          smoothness={4}
          rotation={[0.18, -0.32, 0.06]}
          material={materials.ceramicWhite}
          castShadow
        />
        <mesh position={[0, -0.015, 0.075]} material={materials.glowViolet}>
          <boxGeometry args={[0.075, 0.012, 0.012]} />
        </mesh>
      </group>

      {/* === ILLUMINATED HOLO-DECK + MULTI-LAYER 3D MICROSERVICE HOLOGRAM === */}
      <group position={[0, -0.47, 0.68]} rotation={[0.24, 0, 0]}>
        <RoundedBox
          args={[0.92, 0.042, 0.48]}
          radius={0.018}
          smoothness={4}
          material={materials.titanium}
          castShadow
          receiveShadow
        />
        <mesh position={[0, 0.023, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[0.84, 0.42]} />
          <meshStandardMaterial
            map={textures.holoDeck}
            emissiveMap={textures.holoDeck}
            emissive="#FFFFFF"
            emissiveIntensity={0.8}
            roughness={0.18}
            metalness={0.2}
          />
        </mesh>
        <mesh position={[0, 0.005, 0.242]} material={materials.glowCyan}>
          <boxGeometry args={[0.74, 0.008, 0.008]} />
        </mesh>

        <mesh position={[0, 0.17, 0]} material={materials.beamGlass}>
          <cylinderGeometry args={[0.32, 0.1, 0.3, 28, 1, true]} />
        </mesh>

        <group position={[0, 0.25, 0]}>
          <mesh ref={coreInnerRef} material={materials.holoCrystal}>
            <icosahedronGeometry args={[0.115, 0]} />
          </mesh>
          <mesh ref={coreCageRef} material={materials.wireCage}>
            <icosahedronGeometry args={[0.175, 1]} />
          </mesh>
          <group ref={satOrbitRef}>
            <mesh position={[0.25, 0.03, 0]} material={materials.glowCyan}>
              <boxGeometry args={[0.042, 0.042, 0.042]} />
            </mesh>
            <mesh position={[-0.14, -0.02, 0.21]} material={materials.glowViolet}>
              <boxGeometry args={[0.038, 0.038, 0.038]} />
            </mesh>
            <mesh position={[-0.12, 0.04, -0.21]} material={materials.glowCoral}>
              <boxGeometry args={[0.036, 0.036, 0.036]} />
            </mesh>
          </group>
        </group>

        <pointLight
          position={[0, 0.26, 0.04]}
          color="#38BDF8"
          intensity={1.5}
          distance={2.2}
          decay={2}
        />
      </group>

      {/* === HIGH-CONTRAST OBSIDIAN HOLOGRAPHIC CODE CHIPS === */}
      <group
        ref={holoMidLeftRef}
        position={[-0.88, 0.24, 0.28]}
        rotation={[0.04, 0.42, -0.02]}
      >
        <RoundedBox
          args={[0.52, 0.32, 0.018]}
          radius={0.01}
          material={materials.obsidian}
        />
        <mesh position={[0, 0, 0.011]}>
          <planeGeometry args={[0.49, 0.3]} />
          <meshStandardMaterial
            map={textures.apiCard}
            emissiveMap={textures.apiCard}
            emissive="#FFFFFF"
            emissiveIntensity={0.45}
            roughness={0.18}
            metalness={0.08}
          />
        </mesh>
      </group>

      <group
        ref={holoTopRightRef}
        position={[0.9, 0.34, 0.26]}
        rotation={[-0.03, -0.42, 0.02]}
      >
        <RoundedBox
          args={[0.52, 0.32, 0.018]}
          radius={0.01}
          material={materials.obsidian}
        />
        <mesh position={[0, 0, 0.011]}>
          <planeGeometry args={[0.49, 0.3]} />
          <meshStandardMaterial
            map={textures.archCard}
            emissiveMap={textures.archCard}
            emissive="#FFFFFF"
            emissiveIntensity={0.45}
            roughness={0.18}
            metalness={0.08}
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
  mode = "architect",
  onCycleMode,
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
    const targetPosY = Math.sin(t * 0.95) * 0.04 - scrollProgress * 0.9;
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
        rotationIntensity={reducedMotion ? 0 : 0.05}
        floatIntensity={reducedMotion ? 0 : 0.16}
      >
        {modelUrl ? (
          <Suspense
            fallback={
              <ProceduralDeveloperModel
                reducedMotion={reducedMotion}
                mode={mode}
                onCycleMode={onCycleMode}
              />
            }
          >
            <GlbDeveloperModel modelUrl={modelUrl} />
          </Suspense>
        ) : (
          <ProceduralDeveloperModel
            reducedMotion={reducedMotion}
            mode={mode}
            onCycleMode={onCycleMode}
          />
        )}
      </Float>
    </group>
  );
}
