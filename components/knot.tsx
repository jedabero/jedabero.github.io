'use client';

import { useRef, useState, useEffect } from 'react';

const hoverRange = 1.2; // Total rotation in radians across the element.
const origin = { yaw: 0, pitch: 0 };
type Rotation = typeof origin;

// Keep the branches at least 106 units apart for a 104-unit tube.
const radius = 52;
const offset = 55;
const orbit = 126;
const height = 100;

const sections = Array.from({ length: 256 }, (_, i) => {
  const t = i * Math.PI / 128;
  return {
    x: offset * Math.sin(t) + orbit * Math.sin(2 * t),
    y: offset * Math.cos(t) - orbit * Math.cos(2 * t),
    z: -height * Math.sin(3 * t),
    dx: offset * Math.cos(t) + 2 * orbit * Math.cos(2 * t),
    dy: -offset * Math.sin(t) + 2 * orbit * Math.sin(2 * t),
    dz: -3 * height * Math.cos(3 * t),
  };
});

const steps = 80;
const samples = Array.from({ length: steps + 1 }, (_, i) => {
  const angle = Math.PI * i / steps;
  return [radius * Math.cos(angle), radius * Math.sin(angle)];
});

function project({ yaw, pitch }: Rotation) {
  const c = Math.cos(yaw), s = Math.sin(yaw);
  const a = Math.cos(pitch), b = Math.sin(pitch);
  function rotate(x: number, y: number, z: number) {
    const depth = z * c - x * s;
    return [x * c + z * s, y * a - depth * b, depth * a + y * b];
  }
  const tube = sections.map(ring => {
    const [x, y, z] = rotate(ring.x, ring.y, ring.z);
    const [dx, dy, dz] = rotate(ring.dx, ring.dy, ring.dz);
    const h = Math.hypot(dx, dy);
    const length = Math.hypot(h, dz);
    return { x, y, z, u: h ? dx / h : 1, v: h ? dy / h : 0, tilt: dz / length, rise: h / length };
  });

  return tube.map(({ x, y, z, u, v, tilt, rise }, i) => {
    // Approximate the swept tube by overlapping spheres. Only nearby
    // projections in front of this section can hide a visible arc.
    const blockers = tube.filter(other =>
      other.z > z && (other.x - x) ** 2 + (other.y - y) ** 2 < 4 * radius ** 2
    );
    let path = '';
    let drawing = false;
    for (const [along, across] of samples) {
      const px = x - v * along - u * tilt * across;
      const py = y + u * along - v * tilt * across;
      const pz = z + rise * across;
      let hidden = false;
      for (const other of blockers) {
        if (other.z > pz && (px - other.x) ** 2 + (py - other.y) ** 2 < radius ** 2) {
          hidden = true;
          break;
        }
      }
      if (!hidden) path += `${drawing ? 'L' : 'M'}${px.toFixed(1)} ${py.toFixed(1)}`;
      drawing = !hidden;
    }
    return { i, path, depth: z / height };
  });
}

export function Knot({ english }: { english: boolean }) {
  const [rotation, setRotation] = useState(origin);
  const base = useRef(origin);
  const current = useRef(origin);
  const target = useRef(origin);
  const frame = useRef(0);
  const drag = useRef<{ id: number; x: number; y: number; start: Rotation } | null>(null);

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  function stopTracking() {
    cancelAnimationFrame(frame.current);
    frame.current = 0;
  }

  function turn(next: Rotation, persist = false) {
    if (persist) {
      stopTracking();
      base.current = current.current = next;
      setRotation(next);
      return;
    }

    // Pointer events update the destination without restarting the animation.
    target.current = next;
    if (frame.current) return;
    let previous = performance.now();
    function update(now: number) {
      const weight = 1 - Math.exp(-Math.max(0, now - previous) / 48);
      previous = now;
      const { yaw, pitch } = current.current;
      const dx = target.current.yaw - yaw;
      const dy = target.current.pitch - pitch;
      const done = Math.hypot(dx, dy) < 0.001;
      current.current = done ? target.current : {
        yaw: yaw + dx * weight,
        pitch: pitch + dy * weight,
      };
      setRotation(current.current);
      frame.current = done ? 0 : requestAnimationFrame(update);
    }
    frame.current = requestAnimationFrame(update);
  }

  const rings = project(rotation);
  return (
    <button type="button" className="knot cursor-grab active:cursor-grabbing touch-none select-none"
      aria-label={english ? 'Rotate knot with drag or arrow keys. Enter resets.' : 'Gira el nudo arrastrando o con las flechas. Enter restablece la posición.'}
      onKeyDown={event => {
        const { yaw, pitch } = base.current;
        const step = Math.PI / 12;
        switch (event.key) {
          case 'ArrowLeft': turn({ yaw: yaw - step, pitch }, true); break;
          case 'ArrowRight': turn({ yaw: yaw + step, pitch }, true); break;
          case 'ArrowUp': turn({ yaw, pitch: pitch - step }, true); break;
          case 'ArrowDown': turn({ yaw, pitch: pitch + step }, true); break;
          default: return;
        }
        event.preventDefault();
      }}
      onClick={event => { if (event.detail === 0) turn(origin, true); }}
      onDoubleClick={() => turn(origin, true)}
      onPointerDown={event => {
        if (!event.isPrimary || event.button !== 0) return;
        stopTracking();
        event.currentTarget.setPointerCapture(event.pointerId);
        drag.current = { id: event.pointerId, x: event.clientX, y: event.clientY, start: current.current };
      }}
      onPointerMove={event => {
        if (!event.isPrimary) return;
        const rect = event.currentTarget.getBoundingClientRect();
        const active = drag.current;
        if (active?.id === event.pointerId) {
          const speed = 2 * Math.PI / rect.width;
          turn({
            yaw: active.start.yaw + (event.clientX - active.x) * speed,
            pitch: active.start.pitch + (event.clientY - active.y) * speed,
          }, true);
        } else if (event.pointerType === 'mouse' && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
          turn({
            yaw: base.current.yaw + ((event.clientX - rect.left) / rect.width - .5) * hoverRange,
            pitch: base.current.pitch + ((event.clientY - rect.top) / rect.height - .5) * hoverRange,
          });
        }
      }}
      onLostPointerCapture={() => { drag.current = null; }}
      onPointerLeave={() => { if (!drag.current) turn(base.current); }}
    >
    <svg viewBox="-250 -245 500 490" className="pointer-events-none overflow-visible" aria-hidden="true">
      <g transform="rotate(-18) scale(1 -1)" fill="none" strokeLinecap="round" stroke="#8dfbd0" strokeWidth="1.25">
        {rings.map(({ i, path, depth }) => (
          <path key={i} d={path}
            strokeOpacity={Math.max(.2, Math.min(1, 0.62 + depth * 0.36)).toFixed(2)} />
        ))}
      </g>
    </svg>
    </button>
  );
}

