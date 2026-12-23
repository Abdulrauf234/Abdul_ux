import React, { useMemo, useRef, useState } from 'react';
import './RubiksCube3D.css';

// Generate the 26 outer cubies of a 3x3x3 Rubik's cube
function buildCubies() {
  const coords = [-1, 0, 1];
  const cubies = [];

  for (const x of coords) {
    for (const y of coords) {
      for (const z of coords) {
        if (x === 0 && y === 0 && z === 0) continue;

        // Selective crimson accents on distinct architectural coordinates
        const isCrimsonCorner =
          (x === 1 && y === -1 && z === 1) ||
          (x === -1 && y === 1 && z === -1);
        const isCrimsonCenter =
          (x === 0 && y === 0 && z === 1) ||
          (x === 1 && y === 0 && z === 0);
        const isSoftGrey = (x + y + z) % 2 === 0;

        cubies.push({
          key: `${x}_${y}_${z}`,
          x,
          y,
          z,
          tone: isCrimsonCorner || isCrimsonCenter ? 'crimson' : isSoftGrey ? 'grey' : 'white',
        });
      }
    }
  }
  return cubies;
}

export default function RubiksCube3D({ enabled = true }) {
  const cubies = useMemo(() => buildCubies(), []);
  const stageRef = useRef(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  if (!enabled) return null;

  const handlePointerMove = (e) => {
    if (!stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: Math.round(-ny * 22 * 10) / 10,
      ry: Math.round(nx * 26 * 10) / 10,
    });
  };

  const handlePointerLeave = () => {
    setTilt({ rx: 0, ry: 0 });
  };

  return (
    <div
      ref={stageRef}
      className="rubiks-stage"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      aria-hidden="true"
    >
      {/* Subtle architectural coordinate grid behind the cube */}
      <div className="rubiks-stage__grid" />

      <div
        className="rubiks-tilt"
        style={{
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        }}
      >
        <div className="rubiks-cube">
          {cubies.map((c) => (
            <div
              key={c.key}
              className={`cubie cubie--${c.tone}`}
              style={{
                '--cx': c.x,
                '--cy': c.y,
                '--cz': c.z,
              }}
            >
              <span className="cubie__face cubie__face--front" />
              <span className="cubie__face cubie__face--back" />
              <span className="cubie__face cubie__face--right" />
              <span className="cubie__face cubie__face--left" />
              <span className="cubie__face cubie__face--top" />
              <span className="cubie__face cubie__face--bottom" />
            </div>
          ))}
        </div>
      </div>

      {/* Restrained floor shadow */}
      <div className="rubiks-shadow" />
    </div>
  );
}
