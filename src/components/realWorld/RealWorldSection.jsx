import React, { useState } from 'react';
import { playClickSFX } from '../../utils/audio';

/**
 * RealWorldSection Component
 * Gallery of real-world cubes vs non-examples + Interactive "Build Your Own Box" packing simulator
 */
export default function RealWorldSection() {
  const [boxLength, setBoxLength] = useState(10);
  const [boxWidth, setBoxWidth] = useState(10);
  const [boxHeight, setBoxHeight] = useState(10);

  // Math calculations for Box Builder
  const isCube = boxLength === boxWidth && boxWidth === boxHeight;
  const volume = boxLength * boxWidth * boxHeight;
  const surfaceArea = 2 * (boxLength * boxWidth + boxWidth * boxHeight + boxLength * boxHeight);

  // Estimation: how many 2cm x 2cm x 2cm small gift items fit inside
  const itemVol = 8;
  const itemsFit = Math.floor(volume / itemVol);

  const realObjects = [
    {
      name: 'Standard Die',
      icon: '🎲',
      dimensions: '1.6 cm × 1.6 cm × 1.6 cm',
      isCube: true,
      description: 'Classic 6-sided die used in board games.'
    },
    {
      name: 'Rubik’s Cube',
      icon: '🧩',
      dimensions: '5.7 cm × 5.7 cm × 5.7 cm',
      isCube: true,
      description: '3×3 puzzle made of 27 smaller unit cubes.'
    },
    {
      name: 'Ice Cube',
      icon: '🧊',
      dimensions: '2.5 cm × 2.5 cm × 2.5 cm',
      isCube: true,
      description: 'Frozen water cube used to chill drinks.'
    },
    {
      name: 'Sugar Cube',
      icon: '🧊',
      dimensions: '1.5 cm × 1.5 cm × 1.5 cm',
      isCube: true,
      description: 'Compact sugar block for tea and coffee.'
    },
    {
      name: 'Storage Crate',
      icon: '📦',
      dimensions: '30 cm × 30 cm × 30 cm',
      isCube: true,
      description: 'Cube container for organizing toys.'
    },
    {
      name: 'Tissue Box',
      icon: '🧻',
      dimensions: '23 cm × 12 cm × 8 cm',
      isCube: false,
      description: 'NON-EXAMPLE: A rectangular prism (cuboid), NOT a cube!'
    },
    {
      name: 'Soda Can',
      icon: '🥫',
      dimensions: 'Diameter: 6.6 cm, Height: 12 cm',
      isCube: false,
      description: 'NON-EXAMPLE: A cylinder with curved surfaces.'
    },
    {
      name: 'Basketball',
      icon: '🏀',
      dimensions: 'Diameter: 24 cm',
      isCube: false,
      description: 'NON-EXAMPLE: A round 3D sphere.'
    }
  ];

  return (
    <div className="real-world-container" style={{ width: '100%', maxWidth: '1100px', margin: '0 auto', padding: '10px' }}>
      
      {/* Top Header Card */}
      <div className="glass-card" style={{ padding: '16px 24px', marginBottom: '20px', textAlign: 'center' }}>
        <h2 style={{ fontFamily: 'Fredoka, sans-serif', fontSize: '1.8rem', color: '#ffc107', margin: '0 0 6px 0' }}>
          🌍 Real-World Connections & Box Packing Studio
        </h2>
        <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: '0.95rem', margin: 0 }}>
          Explore real cube objects in daily life and design your own packaging box!
        </p>
      </div>

      {/* SECTION 1: REAL-WORLD OBJECT GALLERY */}
      <div style={{ marginBottom: '30px' }}>
        <h3 style={{ fontFamily: 'Fredoka, sans-serif', color: '#38bdf8', fontSize: '1.4rem', marginBottom: '14px' }}>
          🔎 Real Cubes vs. Non-Examples Gallery
        </h3>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '14px' }}>
          {realObjects.map((obj, i) => (
            <div
              key={i}
              className="glass-card"
              style={{
                padding: '18px',
                borderTop: `4px solid ${obj.isCube ? '#10b981' : '#ef4444'}`,
                display: 'flex',
                flexDirection: 'column',
                gap: '10px'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '2.5rem' }}>{obj.icon}</span>
                <span
                  style={{
                    fontSize: '0.85rem',
                    fontWeight: 900,
                    padding: '5px 12px',
                    borderRadius: '12px',
                    background: obj.isCube ? 'rgba(16, 185, 129, 0.25)' : 'rgba(239, 68, 68, 0.25)',
                    color: obj.isCube ? '#6ee7b7' : '#fca5a5',
                    border: `1.5px solid ${obj.isCube ? '#10b981' : '#ef4444'}`
                  }}
                >
                  {obj.isCube ? 'TRUE CUBE 🧊' : 'NON-CUBE 🚫'}
                </span>
              </div>

              <div style={{ fontWeight: 800, fontSize: '1.2rem', color: '#ffffff', fontFamily: 'Fredoka, sans-serif' }}>
                {obj.name}
              </div>

              <div style={{ fontSize: '0.98rem', color: '#ffc107', fontWeight: 800 }}>
                📏 {obj.dimensions}
              </div>

              <div style={{ fontSize: '0.92rem', color: 'rgba(255,255,255,0.85)', lineHeight: '1.4', fontWeight: 600 }}>
                {obj.description}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* SECTION 2: BUILD YOUR OWN BOX PACKING SIMULATOR */}
      <div className="glass-card" style={{ padding: '24px', border: '1px solid rgba(255, 193, 7, 0.3)' }}>
        <h3 style={{ fontFamily: 'Fredoka, sans-serif', color: '#ffc107', fontSize: '1.65rem', marginTop: 0, marginBottom: '8px' }}>
          📦 Build Your Own Packaging Box Activity
        </h3>
        <p style={{ color: 'rgba(255,255,255,0.92)', fontSize: '1.05rem', marginBottom: '22px', fontWeight: 600 }}>
          Enter the dimensions of your custom box to see how much cardboard material (Surface Area) and packing volume space it has!
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(280px, 1fr) minmax(320px, 1.2fr)', gap: '24px' }}>
          
          {/* Dimension Controls */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            
            {/* Quick Preset: Make it a perfect cube */}
            <button
              type="button"
              className="btn btn-outline"
              onClick={() => {
                playClickSFX();
                setBoxLength(10);
                setBoxWidth(10);
                setBoxHeight(10);
              }}
              style={{ fontSize: '0.98rem', padding: '10px' }}
            >
              ✨ Lock to Equal Cube Dimensions (10×10×10 cm)
            </button>

            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px', fontWeight: 800, fontSize: '1.05rem' }}>
                <span>Length ($L$):</span>
                <span style={{ color: '#38bdf8' }}>{boxLength} cm</span>
              </div>
              <input
                type="range"
                min="1"
                max="25"
                value={boxLength}
                onChange={(e) => setBoxLength(parseInt(e.target.value))}
                style={{ width: '100%', accentColor: '#38bdf8' }}
              />
            </div>

            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px', fontWeight: 800, fontSize: '1.05rem' }}>
                <span>Width ($W$):</span>
                <span style={{ color: '#38bdf8' }}>{boxWidth} cm</span>
              </div>
              <input
                type="range"
                min="1"
                max="25"
                value={boxWidth}
                onChange={(e) => setBoxWidth(parseInt(e.target.value))}
                style={{ width: '100%', accentColor: '#38bdf8' }}
              />
            </div>

            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px', fontWeight: 800, fontSize: '1.05rem' }}>
                <span>Height ($H$):</span>
                <span style={{ color: '#38bdf8' }}>{boxHeight} cm</span>
              </div>
              <input
                type="range"
                min="1"
                max="25"
                value={boxHeight}
                onChange={(e) => setBoxHeight(parseInt(e.target.value))}
                style={{ width: '100%', accentColor: '#38bdf8' }}
              />
            </div>
          </div>

          {/* Real-time Calculation & Classification Output */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            
            {/* Shape Badge */}
            <div
              style={{
                padding: '14px 18px',
                borderRadius: '12px',
                background: isCube ? 'rgba(16, 185, 129, 0.25)' : 'rgba(245, 158, 11, 0.25)',
                border: `2px solid ${isCube ? '#10b981' : '#f59e0b'}`,
                display: 'flex',
                alignItems: 'center',
                gap: '14px'
              }}
            >
              <div style={{ fontSize: '2.4rem' }}>{isCube ? '🧊' : '📦'}</div>
              <div>
                <div style={{ fontWeight: 900, fontSize: '1.2rem', color: isCube ? '#6ee7b7' : '#fde047' }}>
                  {isCube ? 'Shape: Perfect Cube!' : 'Shape: Rectangular Prism (Cuboid)'}
                </div>
                <div style={{ fontSize: '0.92rem', color: 'rgba(255,255,255,0.9)', fontWeight: 600 }}>
                  {isCube
                    ? 'All 3 dimensions are equal (L = W = H = ' + boxLength + ' cm)'
                    : 'Dimensions differ — it is a cuboid!'}
                </div>
              </div>
            </div>

            {/* Calculations Breakdown Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              
              <div style={{ background: 'rgba(0,0,0,0.3)', padding: '14px', borderRadius: '12px', borderLeft: '4px solid #10b981' }}>
                <div style={{ fontSize: '0.92rem', color: 'rgba(255,255,255,0.85)', fontWeight: 800 }}>Cardboard Material Needed:</div>
                <div style={{ fontSize: '1.5rem', fontWeight: 900, color: '#10b981' }}>
                  {surfaceArea} cm²
                </div>
                <div style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.75)', marginTop: '4px' }}>
                  Surface Area = 2({boxLength}×{boxWidth} + {boxWidth}×{boxHeight} + {boxLength}×{boxHeight})
                </div>
              </div>

              <div style={{ background: 'rgba(0,0,0,0.3)', padding: '14px', borderRadius: '12px', borderLeft: '4px solid #c084fc' }}>
                <div style={{ fontSize: '0.92rem', color: 'rgba(255,255,255,0.85)', fontWeight: 800 }}>Space Inside Box:</div>
                <div style={{ fontSize: '1.5rem', fontWeight: 900, color: '#c084fc' }}>
                  {volume} cm³
                </div>
                <div style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.75)', marginTop: '4px' }}>
                  Volume = {boxLength} × {boxWidth} × {boxHeight}
                </div>
              </div>
            </div>

            {/* Practical Packing Capacity Indicator */}
            <div style={{ background: 'rgba(56, 189, 248, 0.15)', padding: '14px', borderRadius: '12px', border: '1px solid rgba(56, 189, 248, 0.4)' }}>
              <div style={{ fontSize: '1rem', fontWeight: 800, color: '#38bdf8' }}>
                🎁 Packing Capacity Estimator:
              </div>
              <div style={{ fontSize: '0.95rem', color: 'rgba(255,255,255,0.92)', marginTop: '6px', fontWeight: 600 }}>
                This box can hold approximately <strong>{itemsFit}</strong> small gift blocks ($2 \times 2 \times 2\text{ cm}$) inside!
              </div>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}
