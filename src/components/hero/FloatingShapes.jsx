import React, { useMemo } from 'react';
import './FloatingShapes.css';

const SHAPE_BLUEPRINTS = [
  // Positioned along outer hero perimeter & visual whitespace so text stays unobstructed
  { id: 'fs-1', type: 'square', top: '14%', left: '6%', size: 18, speed: 11, delay: 0, opacity: 0.45, tone: 'grey', rotate: 18 },
  { id: 'fs-2', type: 'circle', top: '24%', left: '4%', size: 10, speed: 8.5, delay: 1.2, opacity: 0.6, tone: 'crimson', rotate: 0 },
  { id: 'fs-3', type: 'ring', top: '72%', left: '7%', size: 26, speed: 14, delay: 0.6, opacity: 0.38, tone: 'grey', rotate: 0 },
  { id: 'fs-4', type: 'cross', top: '82%', left: '19%', size: 14, speed: 10, delay: 2.1, opacity: 0.48, tone: 'crimson', rotate: 45 },
  { id: 'fs-5', type: 'square', top: '16%', right: '8%', size: 14, speed: 9.5, delay: 0.4, opacity: 0.55, tone: 'crimson', rotate: 24 },
  { id: 'fs-6', type: 'ring', top: '26%', right: '4%', size: 22, speed: 13, delay: 1.5, opacity: 0.4, tone: 'grey', rotate: 0 },
  { id: 'fs-7', type: 'diamond', top: '76%', right: '7%', size: 16, speed: 12, delay: 0.8, opacity: 0.45, tone: 'grey', rotate: 45 },
  { id: 'fs-8', type: 'circle', top: '84%', right: '18%', size: 8, speed: 8, delay: 1.9, opacity: 0.65, tone: 'crimson', rotate: 0 },
  { id: 'fs-9', type: 'square-outline', top: '48%', right: '3%', size: 20, speed: 15, delay: 2.4, opacity: 0.35, tone: 'grey', rotate: 12 },
  { id: 'fs-10', type: 'circle', top: '11%', left: '44%', size: 7, speed: 10.5, delay: 1.1, opacity: 0.4, tone: 'grey', rotate: 0 },
];

export default function FloatingShapes({ enabled = true }) {
  const shapes = useMemo(() => SHAPE_BLUEPRINTS, []);

  if (!enabled) return null;

  return (
    <div className="floating-shapes" aria-hidden="true">
      {shapes.map((s) => (
        <span
          key={s.id}
          className={`floating-shape floating-shape--${s.type} floating-shape--${s.tone}`}
          style={{
            top: s.top,
            left: s.left,
            right: s.right,
            width: `${s.size}px`,
            height: `${s.size}px`,
            opacity: s.opacity,
            '--float-duration': `${s.speed}s`,
            '--float-delay': `${s.delay}s`,
            '--base-rotate': `${s.rotate}deg`,
          }}
        />
      ))}
    </div>
  );
}
