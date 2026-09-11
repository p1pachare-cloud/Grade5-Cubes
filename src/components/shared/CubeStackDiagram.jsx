import React from 'react';

function shadeColor(color, percent) {
  let R = parseInt(color.substring(1, 3), 16);
  let G = parseInt(color.substring(3, 5), 16);
  let B = parseInt(color.substring(5, 7), 16);

  R = parseInt((R * (100 + percent)) / 100);
  G = parseInt((G * (100 + percent)) / 100);
  B = parseInt((B * (100 + percent)) / 100);

  R = R < 255 ? R : 255;
  G = G < 255 ? G : 255;
  B = B < 255 ? B : 255;

  const RR = R.toString(16).length === 1 ? '0' + R.toString(16) : R.toString(16);
  const GG = G.toString(16).length === 1 ? '0' + G.toString(16) : G.toString(16);
  const BB = B.toString(16).length === 1 ? '0' + B.toString(16) : B.toString(16);

  return '#' + RR + GG + BB;
}

export default function CubeStackDiagram({
  length = 3,
  width = 2,
  height = 2,
  placedCubes = null,
  missingSlot = null,
  cubeColor = '#7c5cbf',
  animated = false,
  size = 'medium',
  showFormulaLabel = true
}) {
  const edge = size === 'story' ? 34 : size === 'large' ? 36 : size === 'medium' ? 30 : 22;

  const isoX = (x, y) => (x - y) * edge * 0.866;
  const isoY = (x, y, z) => (x + y) * edge * 0.5 - z * edge;

  let cubes = [];
  if (placedCubes) {
    if (placedCubes instanceof Set) {
      placedCubes.forEach((key) => {
        const parts = String(key).split(',').map(Number);
        if (parts.length === 3 && !parts.some(isNaN)) {
          cubes.push({ x: parts[0], y: parts[1], z: parts[2] });
        }
      });
    } else if (Array.isArray(placedCubes)) {
      cubes = placedCubes.map(c => ({ x: c.x, y: c.y, z: c.z }));
    }
  } else {
    for (let z = 0; z < height; z++) {
      for (let y = 0; y < width; y++) {
        for (let x = 0; x < length; x++) {
          cubes.push({ x, y, z });
        }
      }
    }
  }

  cubes.sort((a, b) => (a.x + a.y - a.z) - (b.x + b.y - b.z));

  const structWidth = (length + width) * edge * 0.866;
  const structHeight = (length + width) * edge * 0.5 + height * edge;
  const formulaPadding = showFormulaLabel ? 42 : 0;
  const svgWidth = Math.max(structWidth + 80, 280);
  const svgHeight = Math.max(structHeight + formulaPadding + 40, 220);
  const originX = svgWidth / 2;
  const originY = height * edge + 25;

  const topFacePoints = (px, py) => `${px},${py - edge} ${px + edge * 0.866},${py - edge * 0.5} ${px},${py} ${px - edge * 0.866},${py - edge * 0.5}`;
  const leftFacePoints = (px, py) => `${px - edge * 0.866},${py - edge * 0.5} ${px},${py} ${px},${py + edge} ${px - edge * 0.866},${py + edge * 0.5}`;
  const rightFacePoints = (px, py) => `${px},${py} ${px + edge * 0.866},${py - edge * 0.5} ${px + edge * 0.866},${py + edge} ${px},${py + edge}`;

  const colorTop = shadeColor(cubeColor, 25);
  const colorLeft = shadeColor(cubeColor, -15);
  const colorRight = cubeColor;

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', width: '100%', height: '100%', overflow: 'visible' }}>
      <svg
        viewBox={`0 0 ${svgWidth} ${svgHeight}`}
        style={{ width: '100%', height: '100%', maxHeight: size === 'story' ? '220px' : '260px', overflow: 'visible', filter: 'drop-shadow(0 8px 24px rgba(0,0,0,0.55))' }}
      >
        <g transform={`translate(${originX}, ${originY})`}>
          {cubes.map((c, i) => {
            const px = isoX(c.x, c.y);
            const py = isoY(c.x, c.y, c.z);
            return (
              <g
                key={i}
                className={animated ? 'cube-pop' : ''}
                style={animated ? { animationDelay: `${i * 20}ms` } : {}}
              >
                <polygon points={topFacePoints(px, py)} fill={colorTop} stroke="rgba(255,255,255,0.4)" strokeWidth="1" opacity="0.95" />
                <polygon points={leftFacePoints(px, py)} fill={colorLeft} stroke="rgba(255,255,255,0.4)" strokeWidth="1" opacity="0.95" />
                <polygon points={rightFacePoints(px, py)} fill={colorRight} stroke="rgba(255,255,255,0.4)" strokeWidth="1" opacity="0.95" />
              </g>
            );
          })}
        </g>
        {showFormulaLabel && (
          <g>
            <rect
              x={svgWidth / 2 - 110}
              y={svgHeight - 34}
              width="220"
              height="30"
              rx="15"
              fill="rgba(10, 10, 46, 0.92)"
              stroke="#ffc107"
              strokeWidth="1.5"
            />
            <text
              x={svgWidth / 2}
              y={svgHeight - 14}
              textAnchor="middle"
              fontSize="15"
              fill="#ffc107"
              fontWeight="800"
              fontFamily="Fredoka, sans-serif"
            >
              {`${missingSlot === 'length' ? '?' : length} × ${missingSlot === 'width' ? '?' : width} × ${missingSlot === 'height' ? '?' : height} = ${missingSlot === 'volume' ? '?' : length * width * height} units³`}
            </text>
          </g>
        )}
      </svg>
    </div>
  );
}
