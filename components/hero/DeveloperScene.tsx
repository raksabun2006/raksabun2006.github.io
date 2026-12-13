"use client";

import {
  Component,
  useEffect,
  useState,
  type MutableRefObject,
  type ReactNode,
} from "react";
import { Canvas, useThree } from "@react-three/fiber";
import {
  ContactShadows,
  Environment,
  Lightformer,
  Sparkles,
} from "@react-three/drei";
import {
  DeveloperCharacter,
  type DeveloperMode,
} from "./DeveloperCharacter";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { SITE_PROFILE } from "@/data/profile";

interface DeveloperSceneProps {
  scrollProgressRef?: MutableRefObject<number>;
  mode?: DeveloperMode;
  onCycleMode?: () => void;
}

class CanvasErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  { hasError: boolean }
> {
  constructor(props: { fallback: ReactNode; children: ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function ResponsiveCameraRig({
  onScaleChange,
}: {
  onScaleChange: (scale: number) => void;
}) {
  const { camera, size } = useThree();

  useEffect(() => {
    const width = size.width;
    if (width < 640) {
      camera.position.set(0, 0.12, 5.7);
      onScaleChange(0.88);
    } else if (width < 1024) {
      camera.position.set(0, 0.14, 5.4);
      onScaleChange(0.92);
    } else {
      camera.position.set(0, 0.16, 5.35);
      onScaleChange(0.96);
    }
    camera.lookAt(0, 0.04, 0);
  }, [camera, size.width, onScaleChange]);

  return null;
}

function StaticDeveloperFallback() {
  return (
    <div
      role="img"
      aria-label="Stylized ceramic-white futuristic 3D developer centerpiece"
      className="relative flex h-full w-full items-center justify-center"
    >
      <div className="relative flex h-[320px] w-[320px] items-center justify-center sm:h-[420px] sm:w-[420px]">
        <svg
          viewBox="0 0 400 400"
          className="h-full w-full"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <radialGradient id="devAuraLight" cx="50%" cy="45%" r="50%">
              <stop offset="0%" stopColor="#0EA5E9" stopOpacity="0.22" />
              <stop offset="55%" stopColor="#7C3AED" stopOpacity="0.1" />
              <stop offset="100%" stopColor="#F8FAFC" stopOpacity="0" />
            </radialGradient>
            <linearGradient
              id="shellGradLight"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="#E2E8F0" />
            </linearGradient>
          </defs>
          <circle cx="200" cy="200" r="175" fill="url(#devAuraLight)" />
          <ellipse
            cx="200"
            cy="206"
            rx="145"
            ry="54"
            stroke="#0284C7"
            strokeOpacity="0.45"
            strokeWidth="1.2"
            transform="rotate(-14 200 206)"
          />
          <ellipse
            cx="200"
            cy="206"
            rx="155"
            ry="50"
            stroke="#7C3AED"
            strokeOpacity="0.38"
            strokeWidth="1"
            transform="rotate(16 200 206)"
          />
          {/* Aerodynamic ceramic torso */}
          <path
            d="M140 310 C140 245, 160 220, 200 220 C240 220, 260 245, 260 310 Z"
            fill="url(#shellGradLight)"
            stroke="#0F172A"
            strokeOpacity="0.16"
            strokeWidth="1.5"
          />
          {/* Ceramic helmet head */}
          <rect
            x="146"
            y="108"
            width="108"
            height="92"
            rx="44"
            fill="url(#shellGradLight)"
            stroke="#0F172A"
            strokeOpacity="0.18"
            strokeWidth="1.5"
          />
          {/* Obsidian glass visor + glowing cyan eyes */}
          <rect
            x="158"
            y="130"
            width="84"
            height="44"
            rx="14"
            fill="#081426"
            stroke="#0284C7"
            strokeWidth="1.6"
          />
          <rect x="174" y="143" width="16" height="18" rx="6" fill="#38BDF8" />
          <rect x="210" y="143" width="16" height="18" rx="6" fill="#38BDF8" />
          {/* Holo-deck & crystal */}
          <polygon
            points="154,284 246,284 236,304 164,304"
            fill="#CBD5E1"
            stroke="#0284C7"
            strokeWidth="1.3"
          />
          <polygon
            points="200,242 216,260 200,278 184,260"
            fill="#38BDF8"
            fillOpacity="0.35"
            stroke="#0284C7"
            strokeWidth="1.5"
          />
          <ellipse
            cx="200"
            cy="336"
            rx="82"
            ry="12"
            stroke="#0284C7"
            strokeOpacity="0.5"
            strokeWidth="1.2"
          />
        </svg>
      </div>
    </div>
  );
}

function detectWebGLSupport(): boolean {
  if (typeof document === "undefined") return true;
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      canvas.getContext("webgl2") ||
        canvas.getContext("webgl") ||
        canvas.getContext("experimental-webgl")
    );
  } catch {
    return false;
  }
}

export function DeveloperScene({
  scrollProgressRef,
  mode = "architect",
  onCycleMode,
}: DeveloperSceneProps) {
  const reducedMotion = useReducedMotion();
  const [webglReady] = useState<boolean>(() => detectWebGLSupport());
  const [characterScale, setCharacterScale] = useState(0.96);

  if (!webglReady) {
    return <StaticDeveloperFallback />;
  }

  const resolvedModelUrl = SITE_PROFILE.characterModelPath;

  return (
    <CanvasErrorBoundary fallback={<StaticDeveloperFallback />}>
      <div className="relative h-full w-full">
        <Canvas
          dpr={[1, 1.75]}
          camera={{ position: [0, 0.16, 5.35], fov: 34, near: 0.1, far: 40 }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: "high-performance",
          }}
          className="h-full w-full"
        >
          <ResponsiveCameraRig onScaleChange={setCharacterScale} />

          {/* Clean High-Key Photography Studio Softbox Environment */}
          <Environment resolution={128} frames={1}>
            <Lightformer
              form="rect"
              intensity={2.8}
              color="#FFFFFF"
              position={[0, 5.5, 3]}
              scale={[9, 6, 1]}
              target={[0, 0, 0]}
            />
            <Lightformer
              form="rect"
              intensity={2.2}
              color="#38BDF8"
              position={[-4.8, 2, -1.2]}
              scale={[4, 6, 1]}
              target={[0, 0, 0]}
            />
            <Lightformer
              form="rect"
              intensity={2.1}
              color="#A78BFA"
              position={[4.8, 2.2, -1.2]}
              scale={[4, 6, 1]}
              target={[0, 0, 0]}
            />
            <Lightformer
              form="ring"
              intensity={1.5}
              color="#FFFFFF"
              position={[0, -3.5, 2]}
              scale={[5, 5, 1]}
              target={[0, 0, 0]}
            />
          </Environment>

          {/* Studio 3-Point & Rim Lighting */}
          <ambientLight intensity={0.78} color="#F8FAFC" />
          <directionalLight
            position={[2.4, 4.4, 4.8]}
            intensity={1.65}
            color="#FFFFFF"
          />
          <directionalLight
            position={[-2.6, 2.4, 3.2]}
            intensity={0.55}
            color="#E0F2FE"
          />
          <pointLight
            position={[-3.0, 1.5, -1.5]}
            color="#0EA5E9"
            intensity={5.8}
            distance={8}
            decay={2}
          />
          <pointLight
            position={[3.0, 1.3, -1.4]}
            color="#7C3AED"
            intensity={5.4}
            distance={8}
            decay={2}
          />

          <DeveloperCharacter
            modelUrl={resolvedModelUrl}
            reducedMotion={reducedMotion}
            scrollProgressRef={scrollProgressRef}
            scale={characterScale}
            mode={mode}
            onCycleMode={onCycleMode}
          />

          {!reducedMotion ? (
            <Sparkles
              count={24}
              scale={[3.4, 3.2, 2.4]}
              size={1.7}
              speed={0.28}
              opacity={0.48}
              color="#0284C7"
            />
          ) : null}

          <ContactShadows
            position={[0, -1.26, 0]}
            opacity={0.26}
            scale={4.6}
            blur={2.4}
            far={2.6}
            color="#0F172A"
          />
        </Canvas>
      </div>
    </CanvasErrorBoundary>
  );
}
