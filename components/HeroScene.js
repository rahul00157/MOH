import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { PerformanceMonitor } from "@react-three/drei";
import * as THREE from "three";

// Point-count tiers; PerformanceMonitor steps down/up through these.
const COUNTS = [6000, 3500, 2000];
const RADIUS = 6;
const TINT_FRACTION = 0.3;

function Points({ count, mouse, accent }) {
  const group = useRef();

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      // uniform distribution inside a sphere
      const r = RADIUS * Math.cbrt(Math.random());
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = r * Math.cos(phi);
    }
    return arr;
  }, [count]);

  // Per-point colours: white, with the first ~30% (positions are random) tinted.
  const colors = useMemo(() => {
    const arr = new Float32Array(count * 3).fill(1);
    const c = new THREE.Color(accent);
    const tinted = Math.floor(count * TINT_FRACTION);
    for (let i = 0; i < tinted; i++) {
      arr[i * 3] = c.r;
      arr[i * 3 + 1] = c.g;
      arr[i * 3 + 2] = c.b;
    }
    return arr;
  }, [count, accent]);

  useFrame((state, delta) => {
    const g = group.current;
    if (!g) return;
    const t = state.clock.elapsedTime;
    // slow ambient drift
    const driftY = t * 0.03;
    const driftX = Math.sin(t * 0.1) * 0.08;
    // ease toward the mouse (damped, frame-rate independent)
    const k = 1 - Math.exp(-delta * 2);
    g.rotation.y += (driftY + mouse.current.x * 0.4 - g.rotation.y) * k;
    g.rotation.x += (driftX - mouse.current.y * 0.3 - g.rotation.x) * k;
  });

  return (
    <group ref={group}>
      <points key={`${count}-${accent}`}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            array={positions}
            count={count}
            itemSize={3}
          />
          <bufferAttribute
            attach="attributes-color"
            array={colors}
            count={count}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          color="#ffffff"
          vertexColors
          size={0.025}
          sizeAttenuation
          transparent
          opacity={0.85}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
}

// `variant` is reserved for future scene variants; only "home" exists for now.
export default function HeroScene({
  variant = "home",
  accent = "#ffffff",
  className,
  style,
}) {
  const wrapRef = useRef(null);
  const mouse = useRef({ x: 0, y: 0 });
  const [visible, setVisible] = useState(true);
  const [level, setLevel] = useState(0);

  // Pause rendering while the hero is off screen.
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Track mouse on window so it works even if content overlays the canvas.
  useEffect(() => {
    const onMove = (e) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <div
      ref={wrapRef}
      className={className}
      style={{ position: "absolute", inset: 0, ...style }}
    >
      <Canvas
        dpr={[1, 1.5]}
        gl={{ alpha: true, antialias: false, powerPreference: "high-performance" }}
        camera={{ position: [0, 0, 8], fov: 60 }}
        frameloop={visible ? "always" : "never"}
        style={{ background: "transparent" }}
      >
        <PerformanceMonitor
          onDecline={() => setLevel((l) => Math.min(l + 1, COUNTS.length - 1))}
          onIncline={() => setLevel((l) => Math.max(l - 1, 0))}
        >
          <Points count={COUNTS[level]} mouse={mouse} accent={accent} />
        </PerformanceMonitor>
      </Canvas>
    </div>
  );
}
