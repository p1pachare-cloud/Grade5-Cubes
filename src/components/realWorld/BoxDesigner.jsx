import React, { useState } from 'react';
import CubeStackDiagram from '../shared/CubeStackDiagram';
import { playClickSFX } from '../../utils/audio';

/**
 * BoxDesigner Component
 * Takes a target volume (e.g. 64 cm³) and finds all integer factor combinations (L x W x H = Volume).
 * Demonstrates that volume can be achieved in multiple ways.
 */
export default function BoxDesigner() {
  const [targetVolume, setTargetVolume] = useState(64);
  const [selectedTripletIndex, setSelectedTripletIndex] = useState(0);

  // Compute all factor triplets (L, W, H) such that L * W * H = targetVolume
  const findFactorTriplets = (vol) => {
    const triplets = [];
    for (let l = 1; l <= vol; l++) {
      if (vol % l !== 0) continue;
      for (let w = 1; w <= vol / l; w++) {
        if ((vol / l) % w !== 0) continue;
        const h = vol / (l * w);
        // Only add unique ordered combinations to avoid duplicate representations
        if (l >= w && w >= h) {
          const isCube = l === w && w === h;
          triplets.push({
            length: l,
            width: w,
            height: h,
            isCube,
            surfaceArea: 2 * (l * w + w * h + l * h)
          });
        }
      }
    }
    return triplets;
  };

  const triplets = findFactorTriplets(targetVolume);
  const selectedTriplet = triplets[selectedTripletIndex] || triplets[0] || { length: 4, width: 4, height: 4, surfaceArea: 96, isCube: true };

  const handleVolumeChange = (vol) => {
    playClickSFX();
    setTargetVolume(vol);
    setSelectedTripletIndex(0);
  };

  return (
    <div className="glass-card" style={{ padding: '24px', width: '100%', maxWidth: '950px', margin: '0 auto' }}>
      <h3 style={{ fontFamily: 'Fredoka, sans-serif', color: '#ffc107', margin: '0 0 6px 0', fontSize: '1.65rem' }}>
        📐 Interactive Box Designer (Volume & Factoring Studio)
      </h3>
      <p style={{ color: 'rgba(255,255,255,0.92)', fontSize: '1.05rem', marginBottom: '18px', fontWeight: 600 }}>
        Enter a target volume to generate all possible box shape combinations ($L \times W \times H = V$).
      </p>

      {/* Target Volume Presets */}
      <div style={{ display: 'flex', gap: '10px', alignItems: 'center', marginBottom: '18px', flexWrap: 'wrap' }}>
        <span style={{ fontWeight: 800, fontSize: '1.02rem', color: '#38bdf8' }}>Select Target Volume:</span>
        {[16, 24, 36, 64, 100].map((vol) => (
          <button
            key={vol}
            type="button"
            className={`btn ${targetVolume === vol ? 'btn-primary' : 'btn-outline'}`}
            onClick={() => handleVolumeChange(vol)}
            style={{ padding: '8px 18px', fontSize: '0.98rem' }}
          >
            {vol} cm³
          </button>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(280px, 1fr) minmax(320px, 1.2fr)', gap: '20px' }}>
        
        {/* LEFT COLUMN: Factor Combinations List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <div style={{ fontSize: '0.95rem', fontWeight: 800, color: 'rgba(255,255,255,0.85)' }}>
            Found {triplets.length} Valid Dimension Combinations for {targetVolume} cm³:
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', maxHeight: '300px', overflowY: 'auto' }}>
            {triplets.map((trip, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => { playClickSFX(); setSelectedTripletIndex(idx); }}
                style={{
                  padding: '14px 16px',
                  borderRadius: '12px',
                  background: selectedTripletIndex === idx ? 'rgba(255, 193, 7, 0.22)' : 'rgba(255,255,255,0.06)',
                  border: selectedTripletIndex === idx ? '2px solid #ffc107' : '1px solid rgba(255,255,255,0.18)',
                  color: '#ffffff',
                  textAlign: 'left',
                  cursor: 'pointer',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  transition: 'all 0.2s ease'
                }}
              >
                <div>
                  <div style={{ fontWeight: 800, fontSize: '1.08rem', color: selectedTripletIndex === idx ? '#ffc107' : '#ffffff', fontFamily: 'Fredoka, sans-serif' }}>
                    {trip.length} × {trip.width} × {trip.height} cm
                  </div>
                  <div style={{ fontSize: '0.88rem', color: 'rgba(255,255,255,0.78)', fontWeight: 600 }}>
                    Surface Area = {trip.surfaceArea} cm²
                  </div>
                </div>

                <span
                  style={{
                    fontSize: '0.82rem',
                    fontWeight: 800,
                    padding: '3px 10px',
                    borderRadius: '8px',
                    background: trip.isCube ? 'rgba(16, 185, 129, 0.25)' : 'rgba(168, 85, 247, 0.25)',
                    color: trip.isCube ? '#6ee7b7' : '#c084fc'
                  }}
                >
                  {trip.isCube ? 'Cube 🧊' : 'Cuboid 📦'}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* RIGHT COLUMN: 3D Visualization Preview & Dimension Breakdown */}
        <div style={{ background: 'rgba(0,0,0,0.3)', borderRadius: '16px', padding: '16px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ height: '160px', display: 'flex', justifyContent: 'center' }}>
            <CubeStackDiagram
              length={selectedTriplet.length}
              width={selectedTriplet.width}
              height={selectedTriplet.height}
              cubeColor={selectedTriplet.isCube ? '#10b981' : '#a855f7'}
              animated
              size="medium"
              showFormulaLabel={false}
            />
          </div>

          <div style={{ marginTop: '12px', textAlign: 'center' }}>
            <div style={{ fontSize: '1.3rem', fontWeight: 900, color: '#ffc107', fontFamily: 'Fredoka, sans-serif' }}>
              {selectedTriplet.length} × {selectedTriplet.width} × {selectedTriplet.height} cm Box
            </div>
            <div style={{ fontSize: '0.98rem', color: 'rgba(255,255,255,0.9)', marginTop: '4px', fontWeight: 700 }}>
              Volume = {targetVolume} cm³ | Surface Area = {selectedTriplet.surfaceArea} cm²
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
