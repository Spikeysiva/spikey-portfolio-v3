/**
 * Lanyard.jsx — 3D physics-rope lanyard with a flippable ID card.
 * Built with @react-three/fiber + @react-three/drei + three.
 *
 * Inspired by the React Bits Lanyard component (reactbits.dev).
 * Palette: charcoal-navy #141720 · orange #FF6B1A · cobalt #2962FF · cream #F5F0E1
 */

import { Suspense, useRef, useState, useEffect, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useTexture, Environment } from '@react-three/drei';
import * as THREE from 'three';

/* ── constants ─────────────────────────────────────────── */
const GRAVITY    = -18;
const SEG        = 20;          // rope segment count
const STIFFNESS  = 0.9;
const CARD_W     = 1.6;
const CARD_H     = 2.2;
const CARD_R     = 0.08;        // rounded corner radius

/* ── rounded-rect shape ────────────────────────────────── */
function roundedRect(w, h, r) {
  const shape = new THREE.Shape();
  const hw = w / 2, hh = h / 2;
  shape.moveTo(-hw + r, -hh);
  shape.lineTo( hw - r, -hh);
  shape.quadraticCurveTo( hw, -hh,  hw, -hh + r);
  shape.lineTo( hw,  hh - r);
  shape.quadraticCurveTo( hw,  hh,  hw - r,  hh);
  shape.lineTo(-hw + r,  hh);
  shape.quadraticCurveTo(-hw,  hh, -hw,  hh - r);
  shape.lineTo(-hw, -hh + r);
  shape.quadraticCurveTo(-hw, -hh, -hw + r, -hh);
  return shape;
}

/* ── rope simulation (Verlet) ──────────────────────────── */
function useRope(anchorY = 4.5) {
  const pts   = useRef([]);
  const prev  = useRef([]);
  const dragging = useRef(false);
  const dragPt   = useRef(null);

  useEffect(() => {
    const n = SEG + 1;
    pts.current  = Array.from({ length: n }, (_, i) => new THREE.Vector3(0, anchorY - i * (anchorY / SEG), 0));
    prev.current = pts.current.map(p => p.clone());
  }, [anchorY]);

  const simulate = (dt, cardPos) => {
    const n   = pts.current.length;
    const seg = anchorY / SEG;
    const damp = 0.98;

    // Verlet integrate
    for (let i = 1; i < n; i++) {
      const p  = pts.current[i];
      const pp = prev.current[i];
      const vx = (p.x - pp.x) * damp;
      const vy = (p.y - pp.y) * damp;
      const vz = (p.z - pp.z) * damp;
      pp.copy(p);
      p.x += vx + 0;
      p.y += vy + GRAVITY * dt * dt;
      p.z += vz;
    }

    // Anchor top
    pts.current[0].set(0, anchorY, 0);

    // Satisfy constraints
    for (let iter = 0; iter < 10; iter++) {
      for (let i = 0; i < n - 1; i++) {
        const a = pts.current[i], b = pts.current[i + 1];
        const dx = b.x - a.x, dy = b.y - a.y, dz = b.z - a.z;
        const dist = Math.sqrt(dx*dx + dy*dy + dz*dz) || 0.0001;
        const diff = (dist - seg) / dist * STIFFNESS * 0.5;
        if (i > 0) { a.x += dx * diff; a.y += dy * diff; a.z += dz * diff; }
        b.x -= dx * diff; b.y -= dy * diff; b.z -= dz * diff;
      }
      pts.current[0].set(0, anchorY, 0);
    }

    // Attach last point to card top
    if (!dragging.current && cardPos) {
      const last = pts.current[n - 1];
      last.x += (cardPos.x - last.x) * 0.2;
      last.y += (cardPos.y + CARD_H / 2 + 0.1 - last.y) * 0.2;
      last.z += (cardPos.z - last.z) * 0.2;
    }
  };

  return { pts, simulate, dragging, dragPt };
}

/* ── rope mesh ─────────────────────────────────────────── */
function Rope({ pts }) {
  const ref = useRef();
  const geo = useRef(new THREE.BufferGeometry());

  useFrame(() => {
    if (!pts.current.length) return;
    const positions = new Float32Array(pts.current.length * 3);
    pts.current.forEach((p, i) => {
      positions[i * 3]     = p.x;
      positions[i * 3 + 1] = p.y;
      positions[i * 3 + 2] = p.z;
    });
    geo.current.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.current.computeBoundingSphere();
  });

  return (
    <line ref={ref} geometry={geo.current}>
      <lineBasicMaterial color="#141720" linewidth={2} />
    </line>
  );
}

/* ── card texture (canvas-generated) ──────────────────────*/
function useFallbackTexture(side, frontSrc, backSrc) {
  return useMemo(() => {
    const cv = document.createElement('canvas');
    cv.width = 512; cv.height = 704;
    const ctx = cv.getContext('2d');

    if (side === 'front') {
      // dark card front
      ctx.fillStyle = '#141720';
      ctx.fillRect(0, 0, 512, 704);
      // orange top bar
      ctx.fillStyle = '#FF6B1A';
      ctx.fillRect(0, 0, 512, 16);
      // cobalt bottom bar
      ctx.fillStyle = '#2962FF';
      ctx.fillRect(0, 688, 512, 16);
      // orange corner accents
      ctx.fillStyle = '#FF6B1A';
      ctx.fillRect(0, 0, 8, 80); ctx.fillRect(504, 0, 8, 80);
      // portrait placeholder circle
      ctx.beginPath();
      ctx.arc(256, 240, 110, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(41,98,255,0.18)';
      ctx.fill();
      ctx.strokeStyle = '#FF6B1A';
      ctx.lineWidth = 4;
      ctx.stroke();
      // name
      ctx.fillStyle = '#F5F0E1';
      ctx.font = 'bold 48px "Space Grotesk",sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('SPIKEY®', 256, 400);
      ctx.font = '24px monospace';
      ctx.fillStyle = 'rgba(245,240,225,0.5)';
      ctx.fillText('CREATIVE STUDIO', 256, 436);
      // bottom tag
      ctx.fillStyle = '#FF6B1A';
      ctx.font = 'bold 20px monospace';
      ctx.fillText('DESIGN · EDIT · ANIMATE', 256, 650);
    } else {
      // cream back
      ctx.fillStyle = '#F5F0E1';
      ctx.fillRect(0, 0, 512, 704);
      ctx.fillStyle = '#FF6B1A';
      ctx.fillRect(0, 0, 512, 12);
      ctx.fillStyle = '#141720';
      ctx.font = 'bold 36px "Space Grotesk",sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('ABOUT', 256, 80);
      ctx.fillStyle = '#141720';
      ctx.font = '22px "Space Grotesk",sans-serif';
      ctx.fillText('Graphic Designer &', 256, 160);
      ctx.fillText('Visual Creator', 256, 192);
      ctx.fillStyle = '#FF6B1A';
      ctx.font = 'bold 20px monospace';
      ctx.fillText('CHENNAI, INDIA', 256, 250);
      ctx.fillStyle = '#141720';
      ctx.font = '19px "Space Grotesk",sans-serif';
      const lines = [
        'Brand Identities', '2D Animation',
        'Video Editing', 'Packaging',
        'Social Media Content', 'Print Media'
      ];
      lines.forEach((l, i) => {
        ctx.fillStyle = i % 2 === 0 ? '#FF6B1A' : '#2962FF';
        ctx.font = `bold 20px monospace`;
        ctx.fillText(`• ${l}`, 256, 320 + i * 36);
      });
      ctx.fillStyle = '#141720';
      ctx.font = '17px "Space Grotesk",sans-serif';
      ctx.fillText('"Design is storytelling."', 256, 560);
      ctx.fillStyle = '#FF6B1A';
      ctx.font = 'bold 22px monospace';
      ctx.fillText('— SPIKEY®', 256, 598);
    }

    const tex = new THREE.CanvasTexture(cv);
    tex.needsUpdate = true;
    return tex;
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [side]);
}

/* ── ID card mesh ──────────────────────────────────────── */
function IDCard({ cardRef, frontSrc, backSrc, flipped, onFlip, dragging, dragPt, rope }) {
  const shape    = useMemo(() => roundedRect(CARD_W, CARD_H, CARD_R), []);
  const geo      = useMemo(() => new THREE.ShapeGeometry(shape), [shape]);
  const targetFlip = useRef(0);
  const currentFlip = useRef(0);
  const frontTex = useFallbackTexture('front', frontSrc, backSrc);
  const backTex  = useFallbackTexture('back',  frontSrc, backSrc);

  useFrame((state, dt) => {
    if (!cardRef.current) return;
    targetFlip.current = flipped ? Math.PI : 0;
    currentFlip.current += (targetFlip.current - currentFlip.current) * Math.min(1, dt * 6);
    cardRef.current.rotation.y = currentFlip.current;

    // Dangle toward rope end
    const last = rope.pts.current[rope.pts.current.length - 1];
    if (!dragging.current && last) {
      cardRef.current.position.x += (last.x - cardRef.current.position.x) * 0.08;
      cardRef.current.position.y += (last.y - CARD_H / 2 - 0.1 - cardRef.current.position.y) * 0.08;
      cardRef.current.position.z += (last.z - cardRef.current.position.z) * 0.08;
    }
  });

  return (
    <group ref={cardRef} position={[0, -1.2, 0]}>
      {/* Front face */}
      <mesh geometry={geo} onClick={onFlip}>
        <meshStandardMaterial map={frontTex} side={THREE.FrontSide} roughness={0.2} metalness={0.1} />
      </mesh>
      {/* Back face (flipped 180°) */}
      <mesh geometry={geo} rotation={[0, Math.PI, 0]} onClick={onFlip}>
        <meshStandardMaterial map={backTex} side={THREE.FrontSide} roughness={0.3} metalness={0.0} />
      </mesh>
      {/* Orange clip hole at top */}
      <mesh position={[0, CARD_H / 2 + 0.04, 0.01]}>
        <torusGeometry args={[0.09, 0.025, 8, 24]} />
        <meshStandardMaterial color="#CC9900" metalness={0.9} roughness={0.1} />
      </mesh>
    </group>
  );
}

/* ── pointer handling inside canvas ───────────────────── */
function LanyardScene({ frontSrc, backSrc }) {
  const { size, camera, gl } = useThree();
  const cardRef   = useRef();
  const [flipped, setFlipped] = useState(false);
  const rope      = useRope(4.5);

  useFrame((_, dt) => {
    if (!cardRef.current) return;
    rope.simulate(Math.min(dt, 0.05), cardRef.current.position);
  });

  // Mouse/touch drag on card
  useEffect(() => {
    const canvas = gl.domElement;
    const toWorld = (cx, cy) => {
      const v = new THREE.Vector3(
        (cx / size.width)  * 2 - 1,
        -(cy / size.height) * 2 + 1,
        0.5
      ).unproject(camera);
      const dir = v.sub(camera.position).normalize();
      const t   = -camera.position.z / dir.z;
      return camera.position.clone().add(dir.multiplyScalar(t));
    };

    let down = false, lastX = 0, lastY = 0;
    const onDown = e => {
      down = true;
      rope.dragging.current = true;
      const cx = e.touches ? e.touches[0].clientX : e.clientX;
      const cy = e.touches ? e.touches[0].clientY : e.clientY;
      const rect = canvas.getBoundingClientRect();
      lastX = cx - rect.left;
      lastY = cy - rect.top;
    };
    const onMove = e => {
      if (!down) return;
      const cx = e.touches ? e.touches[0].clientX : e.clientX;
      const cy = e.touches ? e.touches[0].clientY : e.clientY;
      const rect = canvas.getBoundingClientRect();
      const wx = cx - rect.left, wy = cy - rect.top;
      const world = toWorld(wx, wy);
      if (cardRef.current) {
        cardRef.current.position.x += (world.x - cardRef.current.position.x) * 0.35;
        cardRef.current.position.y += (world.y - cardRef.current.position.y) * 0.35;
      }
      lastX = wx; lastY = wy;
    };
    const onUp = () => { down = false; rope.dragging.current = false; };

    canvas.addEventListener('mousedown',  onDown);
    canvas.addEventListener('mousemove',  onMove);
    canvas.addEventListener('mouseup',    onUp);
    canvas.addEventListener('touchstart', onDown, { passive: true });
    canvas.addEventListener('touchmove',  onMove, { passive: true });
    canvas.addEventListener('touchend',   onUp);
    return () => {
      canvas.removeEventListener('mousedown',  onDown);
      canvas.removeEventListener('mousemove',  onMove);
      canvas.removeEventListener('mouseup',    onUp);
      canvas.removeEventListener('touchstart', onDown);
      canvas.removeEventListener('touchmove',  onMove);
      canvas.removeEventListener('touchend',   onUp);
    };
  }, [gl, camera, size, rope]);

  return (
    <>
      <ambientLight intensity={0.6} />
      <directionalLight position={[3, 6, 4]} intensity={1.2} castShadow />
      <pointLight position={[-4, 2, 2]} color="#FF6B1A" intensity={0.4} />
      <pointLight position={[ 4, 2, 2]} color="#2962FF" intensity={0.4} />
      <Environment preset="city" />

      {/* Clip hook at top */}
      <mesh position={[0, 4.5, 0]}>
        <torusGeometry args={[0.12, 0.03, 8, 24]} />
        <meshStandardMaterial color="#aaa" metalness={0.95} roughness={0.05} />
      </mesh>

      <Rope pts={rope.pts} />

      <IDCard
        cardRef={cardRef}
        frontSrc={frontSrc}
        backSrc={backSrc}
        flipped={flipped}
        onFlip={() => setFlipped(f => !f)}
        dragging={rope.dragging}
        dragPt={rope.dragPt}
        rope={rope}
      />
    </>
  );
}

/* ── public component ──────────────────────────────────── */
export default function Lanyard({
  frontImage = '/spikey-portrait.png',
  backImage  = '/spikey-about-card.png',
}) {
  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <Canvas
        camera={{ position: [0, 1, 7], fov: 36 }}
        style={{ width: '100%', height: '100%', background: 'transparent' }}
        gl={{ alpha: true, antialias: true }}
      >
        <Suspense fallback={null}>
          <LanyardScene frontSrc={frontImage} backSrc={backImage} />
        </Suspense>
      </Canvas>

      {/* Hint label */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute', bottom: 10, right: 14,
          fontFamily: 'monospace', fontSize: 10,
          letterSpacing: '.12em', textTransform: 'uppercase',
          color: 'rgba(245,240,225,.35)',
          pointerEvents: 'none', userSelect: 'none',
        }}
      >
        Try dragging ↕
      </div>
    </div>
  );
}
