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
  missingSlot = null,
  cubeColor = '#7c5cbf',
  animated = false,
  size = 'medium',
  showFormulaLabel = true
}) {
  const edge = size === 'story' ? 32 : size === 'large' ? 34 : size === 'medium' ? 26 : 18;

  const isoX = (x, y) => (x - y) * edge * 0.866;
  const isoY = (x, y, z) => (x + y) * edge * 0.5 - z * edge;

  const cubes = [];
  for (let z = 0; z < height; z++) {
    for (let y = 0; y < width; y++) {
      for (let x = 0; x < length; x++) {
        cubes.push({ x, y, z });
      }
    }
  }

  cubes.sort((a, b) => (a.x + a.y - a.z) - (b.x + b.y - b.z));

  const svgWidth = Math.max((length + width) * edge * 0.866 + 80, 240);
  const svgHeight = Math.max((length + width) * edge * 0.5 + height * edge + 80, 180);

  const topFacePoints = (px, py) => `${px},${py - edge} ${px + edge * 0.866},${py - edge * 0.5} ${px},${py} ${px - edge * 0.866},${py - edge * 0.5}`;
  const leftFacePoints = (px, py) => `${px - edge * 0.866},${py - edge * 0.5} ${px},${py} ${px},${py + edge} ${px - edge * 0.866},${py + edge * 0.5}`;
  const rightFacePoints = (px, py) => `${px},${py} ${px + edge * 0.866},${py - edge * 0.5} ${px + edge * 0.866},${py + edge} ${px},${py + edge}`;

  const colorTop = shadeColor(cubeColor, 25);
  const colorLeft = shadeColor(cubeColor, -15);
  const colorRight = cubeColor;

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', width: '100%', height: '100%' }}>
      <svg
        viewBox={`0 0 ${svgWidth} ${svgHeight}`}
        style={{ width: '100%', height: '100%', maxHeight: size === 'story' ? '200px' : 'auto', filter: 'drop-shadow(0 8px 20px rgba(0,0,0,0.5))' }}
      >
        <g transform={`translate(${svgWidth / 2}, ${svgHeight - 45})`}>
          {cubes.map((c, i) => {
            const px = isoX(c.x, c.y);
            const py = isoY(c.x, c.y, c.z);
            return (
              <g
                key={i}
                className={animated ? 'cube-pop' : ''}
                style={animated ? { animationDelay: `${i * 25}ms` } : {}}
              >
                <polygon points={topFacePoints(px, py)} fill={colorTop} stroke="rgba(255,255,255,0.35)" strokeWidth="0.8" opacity="0.95" />
                <polygon points={leftFacePoints(px, py)} fill={colorLeft} stroke="rgba(255,255,255,0.35)" strokeWidth="0.8" opacity="0.95" />
                <polygon points={rightFacePoints(px, py)} fill={colorRight} stroke="rgba(255,255,255,0.35)" strokeWidth="0.8" opacity="0.95" />
              </g>
            );
          })}
        </g>
        {showFormulaLabel && (
          <text
            x={svgWidth / 2}
            y={svgHeight - 10}
            textAnchor="middle"
            fontSize="16"
            fill="#ffc107"
            fontWeight="bold"
            fontFamily="Fredoka, sans-serif"
          >
            {`${missingSlot === 'length' ? '?' : length} × ${missingSlot === 'width' ? '?' : width} × ${missingSlot === 'height' ? '?' : height} = ${missingSlot === 'volume' ? '?' : length * width * height} units³`}
          </text>
        )}
      </svg>
    </div>
  );
}
