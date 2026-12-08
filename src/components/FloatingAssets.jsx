/**
 * FloatingAssets.jsx
 * Interactive 3D floating designer-asset background layer.
 * Uses @react-three/fiber (r3f v9, React 19 compatible).
 * pointer-events: none on the outer div so it never blocks UI clicks.
 */
import { useRef, useState, useMemo, useEffect, Suspense } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

/* ── Global mouse position (normalised -1..+1) ─────────── */
const mouse = { x: 0, y: 0 };
if (typeof window !== 'undefined') {
  window.addEventListener('mousemove', e => {
    mouse.x = (e.clientX / window.innerWidth)  * 2 - 1;
    mouse.y = -((e.clientY / window.innerHeight) * 2 - 1);
  }, { passive: true });
}

/* ── Shared materials ──────────────────────────────────── */
const MAT_ORANGE  = new THREE.MeshStandardMaterial({ color: '#FF6B1A', roughness: 0.35, metalness: 0.4 });
const MAT_COBALT  = new THREE.MeshStandardMaterial({ color: '#2962FF', roughness: 0.3,  metalness: 0.5 });
const MAT_CREAM   = new THREE.MeshStandardMaterial({ color: '#F5F0E1', roughness: 0.6,  metalness: 0.1 });
const MAT_GLASS   = new THREE.MeshPhysicalMaterial({ color: '#8AACFF', roughness: 0.05, metalness: 0, transmission: 0.9, transparent: true, opacity: 0.55, thickness: 0.4 });
const MAT_DARK    = new THREE.MeshStandardMaterial({ color: '#1a2040', roughness: 0.4,  metalness: 0.6 });

const MATS = [MAT_ORANGE, MAT_COBALT, MAT_CREAM, MAT_GLASS, MAT_DARK];

/* ── Seeded pseudo-random ──────────────────────────────── */
function seeded(s) {
  let h = s * 0x9e3779b9;
  return () => { h = Math.imul(h ^ (h >>> 16), 0x85ebca6b); h ^= h >>> 13; h = Math.imul(h, 0xc2b2ae35); h ^= h >>> 16; return (h >>> 0) / 0xffffffff; };
}

/* ── Asset shapes ──────────────────────────────────────── */
const SHAPES = ['box', 'sphere', 'torus', 'cone', 'cylinder', 'dodecahedron', 'torusKnot'];

function buildGeo(type) {
  switch (type) {
    case 'box':          return new THREE.BoxGeometry(0.55, 0.55, 0.55, 2, 2, 2);
    case 'sphere':       return new THREE.SphereGeometry(0.3, 20, 16);
    case 'torus':        return new THREE.TorusGeometry(0.28, 0.1, 14, 40);
    case 'cone':         return new THREE.ConeGeometry(0.28, 0.6, 20);
    case 'cylinder':     return new THREE.CylinderGeometry(0.22, 0.22, 0.6, 20);
    case 'dodecahedron': return new THREE.DodecahedronGeometry(0.32);
    case 'torusKnot':    return new THREE.TorusKnotGeometry(0.22, 0.07, 80, 14);
    default:             return new THREE.SphereGeometry(0.28, 16, 12);
  }
}

/* ── Single floating asset ─────────────────────────────── */
function Asset({ seed }) {
  const meshRef = useRef();
  const [clicked, setClicked] = useState(false);
  const rng     = useMemo(() => seeded(seed * 137), [seed]);
  const geo     = useMemo(() => buildGeo(SHAPES[Math.floor(rng() * SHAPES.length)]), []);
  const mat     = useMemo(() => MATS[Math.floor(rng() * MATS.length)], []);
  const initPos = useMemo(() => {
    // Push assets toward edges — avoid center clearance zone
    // Right half (x>2) is the SPIKEY text zone — keep assets x<-1 or z<-5
    const side  = rng() > 0.5 ? 1 : -1;
    const edgeX = side * (3 + rng() * 4);    // 3..7 from center, left or right
    const edgeY = (rng() - 0.5) * 6;         // full vertical range
    const edgeZ = -3 - rng() * 4;             // push further back
    return [edgeX, edgeY, edgeZ];
  }, []);
  const speed   = useMemo(() => 0.08 + rng() * 0.14, []);
  const phase   = useMemo(() => rng() * Math.PI * 2, []);
  const rotRate = useMemo(() => [(rng()-0.5)*0.2,(rng()-0.5)*0.25,(rng()-0.5)*0.15], []);

  const bounceRef = useRef(0); // 0..1 click bounce progress

  useFrame((_, dt) => {
    if (!meshRef.current) return;
    const t = (performance.now() / 1000) * speed;
    // Gentle float
    meshRef.current.position.set(
      initPos[0] + Math.sin(t + phase) * 0.25 + mouse.x * 0.25,
      initPos[1] + Math.cos(t * 0.7 + phase) * 0.2  + mouse.y * 0.2,
      initPos[2],
    );
    // Rotate
    meshRef.current.rotation.x += rotRate[0] * dt;
    meshRef.current.rotation.y += rotRate[1] * dt;
    meshRef.current.rotation.z += rotRate[2] * dt;
    // Click bounce
    if (bounceRef.current > 0) {
      bounceRef.current = Math.max(0, bounceRef.current - dt * 2.5);
      const s = 1 + Math.sin(bounceRef.current * Math.PI) * 0.35;
      meshRef.current.scale.setScalar(s);
    } else {
      meshRef.current.scale.setScalar(1);
    }
  });

  return (
    <mesh
      ref={meshRef}
      geometry={geo}
      material={mat}
      onClick={e => { e.stopPropagation(); bounceRef.current = 1; setClicked(c => !c); }}
      onPointerOver={e => { e.stopPropagation(); document.body.style.cursor = 'pointer'; }}
      onPointerOut={() => { document.body.style.cursor = ''; }}
    />
  );
}

/* ── Glow ring on click (canvas overlay effect) ────────── */
function Scene({ count = 16 }) {
  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight position={[5, 8, 5]} intensity={1.2} color="#ffffff" />
      <pointLight position={[-6, 3, 2]} color="#FF6B1A" intensity={1.4} />
      <pointLight position={[ 6, -2, 2]} color="#2962FF" intensity={1.0} />
      {Array.from({ length: count }, (_, i) => <Asset key={i} seed={i + 1} />)}
    </>
  );
}

/* ── Public component ──────────────────────────────────── */
export default function FloatingAssets() {
  return (
    <div
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        zIndex: 0,
        pointerEvents: 'none',   /* never blocks UI */
        overflow: 'hidden',
      }}
    >
      <Canvas
        camera={{ position: [0, 0, 9], fov: 55 }}
        gl={{ alpha: true, antialias: true }}
        style={{ width: '100%', height: '100%', background: 'transparent' }}
      >
        <Suspense fallback={null}>
          <Scene />
        </Suspense>
      </Canvas>
    </div>
  );
}
