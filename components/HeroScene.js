import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { PerformanceMonitor } from "@react-three/drei";
import * as THREE from "three";

// Point-count tiers; PerformanceMonitor steps down/up through these.
const COUNTS = [6000, 3500, 2000];
const RADIUS = 6;
const TINT_FRACTION = 0.3;

// "about" variant: network tiers and size.
const ABOUT_COUNTS = [2500, 1600, 1000];
const NET_RADIUS = 5;

// Small seeded PRNG so the network layout is deterministic.
function mulberry32(seed) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Builds point positions and line-segment vertices linking each point to its
// 2 or 3 nearest neighbours. Runs once per point count (memoised by caller).
function buildNetwork(count) {
  const rand = mulberry32(1337);
  const pos = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const r = NET_RADIUS * Math.cbrt(rand());
    const theta = rand() * Math.PI * 2;
    const phi = Math.acos(2 * rand() - 1);
    pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
    pos[i * 3 + 2] = r * Math.cos(phi);
  }

  const seen = new Set();
  const segs = [];
  const bestD = [0, 0, 0];
  const bestJ = [0, 0, 0];
  for (let i = 0; i < count; i++) {
    const k = rand() < 0.5 ? 2 : 3;
    for (let m = 0; m < k; m++) {
      bestD[m] = Infinity;
      bestJ[m] = -1;
    }
    const ix = pos[i * 3];
    const iy = pos[i * 3 + 1];
    const iz = pos[i * 3 + 2];
    for (let j = 0; j < count; j++) {
      if (j === i) continue;
      const dx = pos[j * 3] - ix;
      const dy = pos[j * 3 + 1] - iy;
      const dz = pos[j * 3 + 2] - iz;
      const d = dx * dx + dy * dy + dz * dz;
      if (d >= bestD[k - 1]) continue;
      let m = k - 1;
      while (m > 0 && bestD[m - 1] > d) {
        bestD[m] = bestD[m - 1];
        bestJ[m] = bestJ[m - 1];
        m--;
      }
      bestD[m] = d;
      bestJ[m] = j;
    }
    for (let m = 0; m < k; m++) {
      const j = bestJ[m];
      if (j < 0) continue;
      const a = Math.min(i, j);
      const b = Math.max(i, j);
      const key = a * count + b;
      if (seen.has(key)) continue;
      seen.add(key);
      segs.push(
        pos[a * 3], pos[a * 3 + 1], pos[a * 3 + 2],
        pos[b * 3], pos[b * 3 + 1], pos[b * 3 + 2]
      );
    }
  }
  return { points: pos, lines: new Float32Array(segs) };
}

// Soft radial glow texture for the core sprite.
function makeGlowTexture() {
  const size = 128;
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const ctx = c.getContext("2d");
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  g.addColorStop(0, "rgba(255,255,255,1)");
  g.addColorStop(0.25, "rgba(255,255,255,0.35)");
  g.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  return new THREE.CanvasTexture(c);
}

/** "about" variant: linked point network rotating slowly around a glowing core. */
function Network({ count, accent }) {
  const group = useRef();
  const core = useRef();

  // Links are computed once per count, never per frame.
  const { points, lines } = useMemo(() => buildNetwork(count), [count]);
  const glow = useMemo(() => makeGlowTexture(), []);
  useEffect(() => () => glow.dispose(), [glow]);

  useFrame((state, delta) => {
    if (group.current) {
      group.current.rotation.y += delta * 0.05;
      group.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.07) * 0.12;
    }
    if (core.current) {
      const pulse = 1 + Math.sin(state.clock.elapsedTime * 0.8) * 0.06;
      core.current.scale.set(5 * pulse, 5 * pulse, 1);
    }
  });

  return (
    <>
      <sprite ref={core} scale={[5, 5, 1]}>
        <spriteMaterial
          map={glow}
          color={accent}
          transparent
          opacity={0.55}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </sprite>
      <group ref={group}>
        <points key={`p-${count}`}>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" array={points} count={count} itemSize={3} />
          </bufferGeometry>
          <pointsMaterial
            color={accent}
            size={0.035}
            sizeAttenuation
            transparent
            opacity={0.9}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </points>
        <lineSegments key={`l-${count}`}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              array={lines}
              count={lines.length / 3}
              itemSize={3}
            />
          </bufferGeometry>
          <lineBasicMaterial
            color={accent}
            transparent
            opacity={0.22}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </lineSegments>
      </group>
    </>
  );
}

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

// "services" variant: orbiting wireframe shapes.
const SERVICES_POINTS = [320, 200, 120];
const SHAPES = [
  { kind: "icosahedron", size: 0.55, radius: 2.4, tilt: 0.35, speed: 0.16, phase: 0.0, spin: [0.20, 0.30] },
  { kind: "torus",       size: 0.5,  radius: 3.0, tilt: -0.5, speed: 0.12, phase: 1.1, spin: [0.30, 0.10] },
  { kind: "octahedron",  size: 0.55, radius: 3.5, tilt: 0.8,  speed: 0.10, phase: 2.2, spin: [0.15, 0.35] },
  { kind: "cube",        size: 0.7,  radius: 2.8, tilt: -0.9, speed: 0.14, phase: 3.3, spin: [0.25, 0.20] },
  { kind: "cone",        size: 0.6,  radius: 3.9, tilt: 0.15, speed: 0.08, phase: 4.4, spin: [0.18, 0.28] },
  { kind: "dodecahedron",size: 0.55, radius: 3.3, tilt: -0.2, speed: 0.11, phase: 5.5, spin: [0.22, 0.16] },
];

function ShapeGeometry({ kind, size }) {
  switch (kind) {
    case "icosahedron": return <icosahedronGeometry args={[size, 0]} />;
    case "torus":       return <torusGeometry args={[size, size * 0.35, 8, 18]} />;
    case "octahedron":  return <octahedronGeometry args={[size, 0]} />;
    case "cube":        return <boxGeometry args={[size * 1.3, size * 1.3, size * 1.3]} />;
    case "cone":        return <coneGeometry args={[size * 0.8, size * 1.6, 6]} />;
    default:            return <dodecahedronGeometry args={[size, 0]} />;
  }
}

/** "services" variant: six wireframe shapes orbiting a small glowing core, over faint background points. */
function Shapes({ count, accent }) {
  const orbits = useRef([]);
  const meshes = useRef([]);
  const core = useRef();

  const glow = useMemo(() => makeGlowTexture(), []);
  useEffect(() => () => glow.dispose(), [glow]);

  const bg = useMemo(() => {
    const rand = mulberry32(2024);
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 7 * Math.cbrt(rand());
      const theta = rand() * Math.PI * 2;
      const phi = Math.acos(2 * rand() - 1);
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = r * Math.cos(phi);
    }
    return arr;
  }, [count]);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    SHAPES.forEach((sh, i) => {
      const o = orbits.current[i];
      const m = meshes.current[i];
      if (o) o.rotation.y = sh.phase + t * sh.speed;
      if (m) {
        m.rotation.x = t * sh.spin[0];
        m.rotation.y = t * sh.spin[1];
      }
    });
    if (core.current) {
      const pulse = 1 + Math.sin(t * 0.9) * 0.08;
      core.current.scale.set(2.4 * pulse, 2.4 * pulse, 1);
    }
  });

  return (
    <>
      <sprite ref={core} scale={[2.4, 2.4, 1]}>
        <spriteMaterial
          map={glow}
          color={accent}
          transparent
          opacity={0.7}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </sprite>

      {SHAPES.map((sh, i) => (
        <group key={sh.kind} rotation={[sh.tilt, 0, 0]}>
          <group ref={(el) => (orbits.current[i] = el)}>
            <mesh ref={(el) => (meshes.current[i] = el)} position={[sh.radius, 0, 0]}>
              <ShapeGeometry kind={sh.kind} size={sh.size} />
              <meshBasicMaterial
                color={accent}
                wireframe
                transparent
                opacity={0.7}
                depthWrite={false}
                blending={THREE.AdditiveBlending}
              />
            </mesh>
          </group>
        </group>
      ))}

      <points key={`bg-${count}`}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" array={bg} count={count} itemSize={3} />
        </bufferGeometry>
        <pointsMaterial
          color={accent}
          size={0.03}
          sizeAttenuation
          transparent
          opacity={0.35}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </>
  );
}

// "work" variant: streaks flying toward the camera down a tunnel.
const WORK_COUNTS = [3000, 2000, 1200];
const TUNNEL_DEPTH = 50; // z-length of the tunnel before streaks wrap around
const TUNNEL_NEAR = 7;   // just in front of the camera (z = 8)
const BASE_SPEED = 3;    // world units per second

/** "work" variant: ~3000 streaks flying toward the camera in a slow tunnel; speed lightly follows the mouse. */
function Tunnel({ count, mouse, accent }) {
  const group = useRef();
  const geo = useRef();
  const speed = useRef(BASE_SPEED);
  const live = useRef(null); // mutable view of `data`, written to every frame

  // Fixed x/y per streak; z is the moving head position (mutated via `live`).
  const data = useMemo(() => {
    const rand = mulberry32(777);
    const x = new Float32Array(count);
    const y = new Float32Array(count);
    const z = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      const r = 1.2 + 4.8 * Math.sqrt(rand());
      const a = rand() * Math.PI * 2;
      x[i] = r * Math.cos(a);
      y[i] = r * Math.sin(a);
      z[i] = TUNNEL_NEAR - rand() * TUNNEL_DEPTH;
    }
    return { x, y, z, positions: new Float32Array(count * 6) };
  }, [count]);
  useEffect(() => {
    live.current = data;
  }, [data]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05); // avoid a jump after the canvas was paused
    if (!live.current) return;
    const { x, y, z, positions } = live.current;
    const m = mouse.current;

    // Mouse up = faster, down = slower (0.5x to 1.5x), eased.
    const target = BASE_SPEED * (1 - m.y * 0.5);
    speed.current += (target - speed.current) * (1 - Math.exp(-dt * 2));
    const v = speed.current;
    const len = 0.5 + v * 0.09; // faster = longer streaks

    for (let i = 0; i < count; i++) {
      let zi = z[i] + v * dt;
      if (zi > TUNNEL_NEAR) zi -= TUNNEL_DEPTH;
      z[i] = zi;
      const o = i * 6;
      positions[o] = x[i];
      positions[o + 1] = y[i];
      positions[o + 2] = zi;
      positions[o + 3] = x[i];
      positions[o + 4] = y[i];
      positions[o + 5] = zi - len;
    }
    if (geo.current) geo.current.attributes.position.needsUpdate = true;

    // Gentle parallax toward the mouse.
    if (group.current) {
      const k = 1 - Math.exp(-dt * 2);
      group.current.rotation.y += (m.x * 0.12 - group.current.rotation.y) * k;
      group.current.rotation.x += (m.y * 0.08 - group.current.rotation.x) * k;
    }
  });

  return (
    <>
      <fog attach="fog" args={["#000000", 10, 42]} />
      <group ref={group}>
        <lineSegments key={count} frustumCulled={false}>
          <bufferGeometry ref={geo}>
            <bufferAttribute
              attach="attributes-position"
              array={data.positions}
              count={count * 2}
              itemSize={3}
            />
          </bufferGeometry>
          <lineBasicMaterial
            color={accent}
            transparent
            opacity={0.8}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </lineSegments>
      </group>
    </>
  );
}

// "contact" variant: rings expanding from a point.
const CONTACT_POINTS = [320, 200, 120];
const RING_COUNT = 8;
const RING_PERIOD = 12;  // seconds for one ring to travel from the centre to full size
const RING_MAX = 9.5;    // outermost radius (world units)
const RING_LAYERS = [    // a thin line plus two fainter, slightly larger copies for a soft glow
  { scale: 1,     alpha: 1 },
  { scale: 1.012, alpha: 0.35 },
  { scale: 1.03,  alpha: 0.15 },
];

/** "contact" variant: ~8 thin glowing rings expanding slowly from one point and fading, on a loop. */
function Ripples({ count, accent }) {
  const rings = useRef([]);
  const mats = useRef([]);
  const core = useRef();

  const glow = useMemo(() => makeGlowTexture(), []);
  useEffect(() => () => glow.dispose(), [glow]);

  // Unit circle (line loop), shared by every ring layer.
  const circle = useMemo(() => {
    const seg = 160;
    const arr = new Float32Array(seg * 3);
    for (let i = 0; i < seg; i++) {
      const a = (i / seg) * Math.PI * 2;
      arr[i * 3] = Math.cos(a);
      arr[i * 3 + 1] = Math.sin(a);
    }
    return arr;
  }, []);

  const bg = useMemo(() => {
    const rand = mulberry32(4242);
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 8 * Math.cbrt(rand());
      const theta = rand() * Math.PI * 2;
      const phi = Math.acos(2 * rand() - 1);
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = r * Math.cos(phi);
    }
    return arr;
  }, [count]);

  useFrame((state) => {
    const time = state.clock.elapsedTime;
    for (let i = 0; i < RING_COUNT; i++) {
      const t = (time / RING_PERIOD + i / RING_COUNT) % 1; // 0 → 1 over the ring's life
      const radius = 0.2 + RING_MAX * (1 - Math.pow(1 - t, 1.6)); // eases out: slows as it grows
      const fadeIn = Math.sin(Math.min(t / 0.08, 1) * Math.PI * 0.5);
      const opacity = fadeIn * Math.pow(1 - t, 1.5) * 0.9;
      const g = rings.current[i];
      if (g) g.scale.set(radius, radius, 1);
      RING_LAYERS.forEach((layer, j) => {
        const m = mats.current[i * RING_LAYERS.length + j];
        if (m) m.opacity = opacity * layer.alpha;
      });
    }
    if (core.current) {
      const pulse = 1 + Math.sin(time * (Math.PI * 2 / (RING_PERIOD / RING_COUNT))) * 0.12;
      core.current.scale.set(0.9 * pulse, 0.9 * pulse, 1);
    }
  });

  return (
    <>
      <sprite ref={core} scale={[0.9, 0.9, 1]}>
        <spriteMaterial
          map={glow}
          color={accent}
          transparent
          opacity={0.9}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </sprite>

      {/* Tilted so the rings read as ripples on a surface */}
      <group rotation={[-1.05, 0, 0]}>
        {Array.from({ length: RING_COUNT }, (_, i) => (
          <group key={i} ref={(el) => (rings.current[i] = el)}>
            {RING_LAYERS.map((layer, j) => (
              <lineLoop key={j} scale={[layer.scale, layer.scale, 1]} frustumCulled={false}>
                <bufferGeometry>
                  <bufferAttribute
                    attach="attributes-position"
                    array={circle}
                    count={circle.length / 3}
                    itemSize={3}
                  />
                </bufferGeometry>
                <lineBasicMaterial
                  ref={(el) => (mats.current[i * RING_LAYERS.length + j] = el)}
                  color={accent}
                  transparent
                  opacity={0}
                  depthWrite={false}
                  blending={THREE.AdditiveBlending}
                />
              </lineLoop>
            ))}
          </group>
        ))}
      </group>

      <points key={`bg-${count}`}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" array={bg} count={count} itemSize={3} />
        </bufferGeometry>
        <pointsMaterial
          color={accent}
          size={0.03}
          sizeAttenuation
          transparent
          opacity={0.3}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </>
  );
}

// variant: "home" (drifting particles, default), "about" (linked network around a glowing core),
// "services" (orbiting wireframe shapes), "work" (streaks through a tunnel) or "contact" (expanding rings).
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
          {variant === "about" ? (
            <Network count={ABOUT_COUNTS[level]} accent={accent} />
          ) : variant === "services" ? (
            <Shapes count={SERVICES_POINTS[level]} accent={accent} />
          ) : variant === "work" ? (
            <Tunnel count={WORK_COUNTS[level]} mouse={mouse} accent={accent} />
          ) : variant === "contact" ? (
            <Ripples count={CONTACT_POINTS[level]} accent={accent} />
          ) : (
            <Points count={COUNTS[level]} mouse={mouse} accent={accent} />
          )}
        </PerformanceMonitor>
      </Canvas>
    </div>
  );
}
