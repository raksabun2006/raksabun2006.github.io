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
import { DeveloperCharacter } from "./DeveloperCharacter";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { SITE_PROFILE } from "@/data/profile";

interface DeveloperSceneProps {
  scrollProgressRef?: MutableRefObject<number>;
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
      camera.position.set(0, 0.15, 5.6);
      onScaleChange(0.92);
    } else if (width < 1024) {
      camera.position.set(0, 0.18, 5.25);
      onScaleChange(0.98);
    } else {
      camera.position.set(0, 0.2, 4.95);
      onScaleChange(1.06);
    }
    camera.lookAt(0, 0.05, 0);
  }, [camera, size.width, onScaleChange]);

  return null;
}

function StaticDeveloperFallback() {
  return (
    <div
      role="img"
      aria-label="Stylized futuristic 3D developer centerpiece"
      className="relative flex h-full w-full items-center justify-center"
    >
      <div className="relative flex h-[320px] w-[320px] items-center justify-center sm:h-[420px] sm:w-[420px]">
        {/* Glowing concentric orbital SVG */}
        <svg
          viewBox="0 0 400 400"
          className="h-full w-full"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <radialGradient id="devAura" cx="50%" cy="45%" r="50%">
              <stop offset="0%" stopColor="#58E6FF" stopOpacity="0.28" />
              <stop offset="55%" stopColor="#9B70FF" stopOpacity="0.12" />
              <stop offset="100%" stopColor="#08090D" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="hoodGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#252A3D" />
              <stop offset="100%" stopColor="#10131C" />
            </linearGradient>
          </defs>
          <circle cx="200" cy="200" r="180" fill="url(#devAura)" />
          <ellipse
            cx="200"
            cy="210"
            rx="155"
            ry="62"
            stroke="#58E6FF"
            strokeOpacity="0.35"
            strokeWidth="1.2"
            transform="rotate(-14 200 210)"
          />
          <ellipse
            cx="200"
            cy="210"
            rx="165"
            ry="58"
            stroke="#9B70FF"
            strokeOpacity="0.3"
            strokeWidth="1"
            transform="rotate(16 200 210)"
          />
          {/* Hoodie silhouette */}
          <path
            d="M126 318 C126 244, 152 214, 200 214 C248 214, 274 244, 274 318 Z"
            fill="url(#hoodGrad)"
            stroke="#58E6FF"
            strokeOpacity="0.45"
            strokeWidth="1.5"
          />
          {/* Hood cowl */}
          <path
            d="M150 165 C150 112, 250 112, 250 165 C250 202, 232 216, 200 216 C168 216, 150 202, 150 165 Z"
            fill="#171B26"
            stroke="#9B70FF"
            strokeOpacity="0.55"
            strokeWidth="1.5"
          />
          {/* Visor */}
          <rect
            x="166"
            y="152"
            width="68"
            height="22"
            rx="4"
            fill="#0A192E"
            stroke="#58E6FF"
            strokeWidth="1.6"
          />
          <line
            x1="176"
            y1="163"
            x2="224"
            y2="163"
            stroke="#58E6FF"
            strokeOpacity="0.85"
            strokeWidth="2"
          />
          {/* Futuristic Laptop */}
          <polygon
            points="146,274 254,274 242,324 158,324"
            fill="#141824"
            stroke="#58E6FF"
            strokeOpacity="0.65"
            strokeWidth="1.4"
          />
          <polygon
            points="192,299 200,291 208,299 200,307"
            fill="none"
            stroke="#58E6FF"
            strokeWidth="1.4"
          />
          {/* Pedestal halo */}
          <ellipse
            cx="200"
            cy="346"
            rx="94"
            ry="14"
            stroke="#58E6FF"
            strokeOpacity="0.55"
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

export function DeveloperScene({ scrollProgressRef }: DeveloperSceneProps) {
  const reducedMotion = useReducedMotion();
  const [webglReady] = useState<boolean>(() => detectWebGLSupport());
  const [characterScale, setCharacterScale] = useState(1.04);

  if (!webglReady) {
    return <StaticDeveloperFallback />;
  }

  const resolvedModelUrl = SITE_PROFILE.characterModelPath;

  return (
    <CanvasErrorBoundary fallback={<StaticDeveloperFallback />}>
      <div className="relative h-full w-full">
        <Canvas
          dpr={[1, 1.5]}
          camera={{ position: [0, 0.2, 4.95], fov: 36, near: 0.1, far: 40 }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: "high-performance",
          }}
          className="h-full w-full"
        >
          <ResponsiveCameraRig onScaleChange={setCharacterScale} />

          {/* Procedural Studio Environment — zero external HDRI fetches */}
          <Environment resolution={128} frames={1}>
            <Lightformer
              form="rect"
              intensity={2.4}
              color="#58E6FF"
              position={[-4, 2, -2]}
              scale={[4, 6, 1]}
              target={[0, 0, 0]}
            />
            <Lightformer
              form="rect"
              intensity={2.2}
              color="#9B70FF"
              position={[4, 2.5, -2]}
              scale={[4, 6, 1]}
              target={[0, 0, 0]}
            />
            <Lightformer
              form="ring"
              intensity={1.6}
              color="#E8F2FF"
              position={[0, 5, 2]}
              scale={[5, 5, 1]}
              target={[0, 0, 0]}
            />
            <Lightformer
              form="rect"
              intensity={1.4}
              color="#FF806B"
              position={[3.5, -2, 2.5]}
              scale={[3, 2, 1]}
              target={[0, 0, 0]}
            />
          </Environment>

          {/* Studio 3-Point & Rim Lighting */}
          <ambientLight intensity={0.42} color="#B8C8F0" />
          <directionalLight
            position={[1.8, 3.6, 4.2]}
            intensity={1.45}
            color="#F0F5FF"
          />
          <pointLight
            position={[-2.8, 1.5, -1.8]}
            color="#58E6FF"
            intensity={8.5}
            distance={8}
            decay={2}
          />
          <pointLight
            position={[2.9, 1.2, -1.6]}
            color="#9B70FF"
            intensity={8.0}
            distance={8}
            decay={2}
          />
          <pointLight
            position={[2.1, -1.2, 2.2]}
            color="#FF806B"
            intensity={3.6}
            distance={6}
            decay={2}
          />

          <DeveloperCharacter
            modelUrl={resolvedModelUrl}
            reducedMotion={reducedMotion}
            scrollProgressRef={scrollProgressRef}
            scale={characterScale}
          />

          {!reducedMotion ? (
            <Sparkles
              count={26}
              scale={[4.2, 3.6, 2.8]}
              size={1.6}
              speed={0.28}
              opacity={0.45}
              color="#58E6FF"
            />
          ) : null}

          <ContactShadows
            position={[0, -1.42, 0]}
            opacity={0.45}
            scale={5.2}
            blur={2.4}
            far={2.6}
            color="#04060B"
          />
        </Canvas>
      </div>
    </CanvasErrorBoundary>
  );
}
