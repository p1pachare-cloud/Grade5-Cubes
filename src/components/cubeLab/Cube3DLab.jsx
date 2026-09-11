import React, { useState } from 'react';
import CubeCanvas3D from '../three/CubeCanvas3D';
import { playClickSFX } from '../../utils/audio';

/**
 * Cube3DLab Component
 * Freeform 3D Cube Laboratory with real-time mathematical calculations
 */
export default function Cube3DLab() {
  const [sideLength, setSideLength] = useState(4);
  const [showFaces, setShowFaces] = useState(false);
  const [showEdges, setShowEdges] = useState(false);
  const [showVertices, setShowVertices] = useState(false);
  const [isNetUnfolded, setIsNetUnfolded] = useState(false);
  const [autoRotate, setAutoRotate] = useState(true);

  // Math calculations
  const faceArea = sideLength * sideLength;
  const surfaceArea = 6 * faceArea;
  const volume = Math.pow(sideLength, 3);

  const presets = [
    { label: '🎲 Standard Die', size: 1.6 },
    { label: '🧊 Ice Cube', size: 2.5 },
    { label: '🧩 Rubik’s Cube', size: 5.7 },
    { label: '📦 Storage Box', size: 10 }
  ];

  const handleSliderChange = (e) => {
    setSideLength(parseFloat(e.target.value));
  };

  const toggleFeature = (setter, currentValue) => {
    playClickSFX();
    setter(!currentValue);
  };

  return (
    <div className="cube-lab-container" style={{ width: '100%', maxWidth: '1100px', margin: '0 auto', padding: '10px' }}>
      <div className="glass-card" style={{ padding: '16px 24px', marginBottom: '16px', textAlign: 'center' }}>
        <h2 style={{ fontFamily: 'Fredoka, sans-serif', fontSize: '1.8rem', color: '#ffc107', margin: '0 0 6px 0' }}>
          🧊 Interactive 3D Cube Laboratory
        </h2>
        <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: '0.95rem', margin: 0 }}>
          Rotate, zoom, adjust dimensions, highlight 3D properties, and unfold the cube into a 2D net!
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(320px, 1.2fr) minmax(300px, 1fr)', gap: '20px' }}>
        
        {/* LEFT COLUMN: 3D Canvas & Feature Toggles */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          
          <div className="glass-card" style={{ height: '420px', padding: '8px', position: 'relative' }}>
            <CubeCanvas3D
              sideLength={sideLength}
              showFaces={showFaces}
              showEdges={showEdges}
              showVertices={showVertices}
              isNetUnfolded={isNetUnfolded}
              rotationSpeed={autoRotate ? 0.4 : 0}
            />
          </div>

          {/* Interactive Toggle Buttons Bar */}
          <div className="glass-card" style={{ padding: '14px', display: 'flex', flexWrap: 'wrap', gap: '10px', justifyContent: 'center' }}>
            <button
              type="button"
              className={`btn ${showFaces ? 'btn-primary' : 'btn-outline'}`}
              onClick={() => toggleFeature(setShowFaces, showFaces)}
              style={{ fontSize: '0.88rem', padding: '8px 14px' }}
            >
              🟨 {showFaces ? 'Hide Faces (6)' : 'Highlight 6 Faces'}
            </button>

            <button
              type="button"
              className={`btn ${showEdges ? 'btn-primary' : 'btn-outline'}`}
              onClick={() => toggleFeature(setShowEdges, showEdges)}
              style={{ fontSize: '0.88rem', padding: '8px 14px' }}
            >
              🟦 {showEdges ? 'Hide Edges (12)' : 'Highlight 12 Edges'}
            </button>

            <button
              type="button"
              className={`btn ${showVertices ? 'btn-primary' : 'btn-outline'}`}
              onClick={() => toggleFeature(setShowVertices, showVertices)}
              style={{ fontSize: '0.88rem', padding: '8px 14px' }}
            >
              🔴 {showVertices ? 'Hide Vertices (8)' : 'Highlight 8 Vertices'}
            </button>

            <button
              type="button"
              className={`btn ${isNetUnfolded ? 'btn-primary' : 'btn-outline'}`}
              onClick={() => toggleFeature(setIsNetUnfolded, isNetUnfolded)}
              style={{ fontSize: '0.88rem', padding: '8px 14px', background: isNetUnfolded ? '#10b981' : undefined }}
            >
              📄 {isNetUnfolded ? 'Fold back 3D Cube' : 'Unfold 2D Net'}
            </button>

            <button
              type="button"
              className="btn btn-outline"
              onClick={() => toggleFeature(setAutoRotate, autoRotate)}
              style={{ fontSize: '0.85rem', padding: '8px 12px' }}
            >
              {autoRotate ? '⏸ Pause Spin' : '▶ Auto Spin'}
            </button>
          </div>
        </div>

        {/* RIGHT COLUMN: Dimension Controls & Formula Decompositions */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>

          {/* Dimension Controller Card */}
          <div className="glass-card" style={{ padding: '18px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
              <span style={{ fontWeight: 700, fontSize: '1.05rem', color: '#ffc107', fontFamily: 'Fredoka, sans-serif' }}>
                📏 Side Length ($s$):
              </span>
              <span style={{ fontSize: '1.2rem', fontWeight: 900, color: '#38bdf8', background: 'rgba(56, 189, 248, 0.15)', padding: '4px 12px', borderRadius: '12px' }}>
                {sideLength} cm
              </span>
            </div>

            <input
              type="range"
              min="1"
              max="10"
              step="0.1"
              value={sideLength}
              onChange={handleSliderChange}
              style={{ width: '100%', accentColor: '#ffc107', cursor: 'pointer', height: '8px', marginBottom: '14px' }}
            />

            {/* Quick Presets */}
            <div style={{ fontSize: '0.98rem', color: 'rgba(255,255,255,0.85)', marginBottom: '8px', fontWeight: 700 }}>
              Quick Real-World Presets:
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {presets.map((p, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    playClickSFX();
                    setSideLength(p.size);
                  }}
                  style={{
                    background: sideLength === p.size ? '#ffc107' : 'rgba(255,255,255,0.1)',
                    color: sideLength === p.size ? '#000000' : '#ffffff',
                    border: '1px solid rgba(255,255,255,0.25)',
                    borderRadius: '12px',
                    padding: '6px 12px',
                    fontSize: '0.92rem',
                    fontWeight: 800,
                    cursor: 'pointer',
                    transition: 'all 0.2s ease'
                  }}
                >
                  {p.label} ({p.size} cm)
                </button>
              ))}
            </div>
          </div>

          {/* Properties Summary Counter */}
          <div className="glass-card" style={{ padding: '16px', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px', textAlign: 'center' }}>
            <div style={{ background: 'rgba(59, 130, 246, 0.18)', padding: '12px 10px', borderRadius: '12px', border: '1px solid rgba(59, 130, 246, 0.4)' }}>
              <div style={{ fontSize: '1.6rem', fontWeight: 900, color: '#60a5fa' }}>6</div>
              <div style={{ fontSize: '0.92rem', fontWeight: 800 }}>Square Faces</div>
            </div>

            <div style={{ background: 'rgba(56, 189, 248, 0.18)', padding: '12px 10px', borderRadius: '12px', border: '1px solid rgba(56, 189, 248, 0.4)' }}>
              <div style={{ fontSize: '1.6rem', fontWeight: 900, color: '#38bdf8' }}>12</div>
              <div style={{ fontSize: '0.92rem', fontWeight: 800 }}>Equal Edges</div>
            </div>

            <div style={{ background: 'rgba(239, 68, 68, 0.18)', padding: '12px 10px', borderRadius: '12px', border: '1px solid rgba(239, 68, 68, 0.4)' }}>
              <div style={{ fontSize: '1.6rem', fontWeight: 900, color: '#f87171' }}>8</div>
              <div style={{ fontSize: '0.92rem', fontWeight: 800 }}>Corner Vertices</div>
            </div>
          </div>

          {/* Surface Area Breakdown Card */}
          <div className="glass-card" style={{ padding: '18px', borderLeft: '4px solid #10b981' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
              <span style={{ fontWeight: 800, color: '#10b981', fontSize: '1.18rem', fontFamily: 'Fredoka, sans-serif' }}>
                🎨 Surface Area (Total Material)
              </span>
              <span style={{ fontSize: '1.35rem', fontWeight: 900, color: '#10b981' }}>
                {surfaceArea.toFixed(2)} cm²
              </span>
            </div>

            <div style={{ fontSize: '1.02rem', color: 'rgba(255,255,255,0.92)', background: 'rgba(0,0,0,0.3)', padding: '12px', borderRadius: '10px' }}>
              <div><strong>Formula:</strong> $SA = 6 \times \text{side}^2$</div>
              <div style={{ marginTop: '6px', color: '#6ee7b7', fontWeight: 800, fontSize: '1.08rem' }}>
                {`6 × (${sideLength} × ${sideLength}) = 6 × ${faceArea.toFixed(2)} = ${surfaceArea.toFixed(2)} cm²`}
              </div>
              <div style={{ fontSize: '0.88rem', color: 'rgba(255,255,255,0.78)', marginTop: '6px', fontWeight: 600 }}>
                💡 Surface area measures how much paper or paint is needed to cover all 6 faces!
              </div>
            </div>
          </div>

          {/* Volume Breakdown Card */}
          <div className="glass-card" style={{ padding: '18px', borderLeft: '4px solid #a855f7' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
              <span style={{ fontWeight: 800, color: '#c084fc', fontSize: '1.18rem', fontFamily: 'Fredoka, sans-serif' }}>
                🧊 Volume (Space Inside)
              </span>
              <span style={{ fontSize: '1.35rem', fontWeight: 900, color: '#c084fc' }}>
                {volume.toFixed(2)} cm³
              </span>
            </div>

            <div style={{ fontSize: '1.02rem', color: 'rgba(255,255,255,0.92)', background: 'rgba(0,0,0,0.3)', padding: '12px', borderRadius: '10px' }}>
              <div><strong>Formula:</strong> Volume = side³ = side × side × side</div>
              <div style={{ marginTop: '6px', color: '#e9d5ff', fontWeight: 800, fontSize: '1.08rem' }}>
                {`${sideLength} × ${sideLength} × ${sideLength} = ${volume.toFixed(2)} cm³`}
              </div>
              <div style={{ fontSize: '0.88rem', color: 'rgba(255,255,255,0.78)', marginTop: '6px', fontWeight: 600 }}>
                💡 Volume measures how many $1\text{ cm}^3$ unit blocks fit inside the cube!
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
