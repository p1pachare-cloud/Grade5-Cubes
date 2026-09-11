import React, { useState } from 'react';
import { playClickSFX } from '../../utils/audio';

/**
 * RealObjectScaleViewer Component
 * Interactive relative 3D scale comparison viewer rendering real objects at realistic relative dimensions.
 */
export default function RealObjectScaleViewer() {
  const [selectedIndex, setSelectedIndex] = useState(2); // Rubik's cube by default

  const realObjects = [
    {
      name: 'Sugar Cube',
      icon: '🧊',
      scaleCm: 1.5,
      dimensions: '1.5 cm × 1.5 cm × 1.5 cm',
      volume: '3.38 cm³',
      surfaceArea: '13.5 cm²',
      description: 'Tiny sugar cube block for tea and coffee.'
    },
    {
      name: 'Playing Die',
      icon: '🎲',
      scaleCm: 1.6,
      dimensions: '1.6 cm × 1.6 cm × 1.6 cm',
      volume: '4.1 cm³',
      surfaceArea: '15.4 cm²',
      description: 'Standard 6-sided game die.'
    },
    {
      name: 'Rubik’s Cube',
      icon: '🧩',
      scaleCm: 5.7,
      dimensions: '5.7 cm × 5.7 cm × 5.7 cm',
      volume: '185.2 cm³',
      surfaceArea: '194.9 cm²',
      description: 'Classic 3×3 puzzle made of 27 unit cubes.'
    },
    {
      name: 'Storage Crate',
      icon: '📦',
      scaleCm: 30,
      dimensions: '30 cm × 30 cm × 30 cm',
      volume: '27,000 cm³ (27 L)',
      surfaceArea: '5,400 cm²',
      description: 'Cube container for organizing toys.'
    },
    {
      name: 'Refrigerator',
      icon: '🧊',
      scaleCm: 80,
      dimensions: '80 cm × 80 cm × 170 cm',
      volume: '1,088,000 cm³',
      surfaceArea: '67,200 cm²',
      description: 'Tall kitchen appliance (Rectangular Prism).'
    },
    {
      name: 'Shipping Container',
      icon: '🚢',
      scaleCm: 240,
      dimensions: '240 cm × 240 cm × 600 cm',
      volume: '34,560,000 cm³ (34.5 m³)',
      surfaceArea: '691,200 cm²',
      description: 'Intermodal freight container for global cargo.'
    }
  ];

  const currentObj = realObjects[selectedIndex];

  return (
    <div style={{ width: '100%', maxWidth: '1000px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '16px' }}>
      
      <div style={{ textAlign: 'center' }}>
        <h3 style={{ fontFamily: 'Fredoka, sans-serif', color: '#ffc107', margin: '0 0 6px 0', fontSize: '1.65rem' }}>
          📏 Real-World Relative Scale Comparison Studio
        </h3>
        <p style={{ color: 'rgba(255,255,255,0.92)', fontSize: '1.05rem', margin: 0, fontWeight: 600 }}>
          Select real objects to compare their actual measurements, surface area, and volume capacity!
        </p>
      </div>

      {/* Object Selector Pills */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', justifyContent: 'center' }}>
        {realObjects.map((obj, i) => (
          <button
            key={i}
            type="button"
            className={`btn ${selectedIndex === i ? 'btn-primary' : 'btn-outline'}`}
            onClick={() => { playClickSFX(); setSelectedIndex(i); }}
            style={{ padding: '10px 18px', fontSize: '0.98rem' }}
          >
            {obj.icon} {obj.name}
          </button>
        ))}
      </div>

      {/* Visual Relative Scale Comparison Display */}
      <div className="glass-card" style={{ padding: '24px', display: 'grid', gridTemplateColumns: 'minmax(280px, 1.2fr) minmax(280px, 1fr)', gap: '20px' }}>
        
        {/* Scale Render Box */}
        <div style={{ background: 'rgba(0,0,0,0.3)', borderRadius: '16px', padding: '20px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '260px' }}>
          <div
            style={{
              fontSize: `${Math.max(2.5, Math.min(currentObj.scaleCm * 0.15, 6))}rem`,
              transition: 'all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)',
              filter: 'drop-shadow(0 0 20px rgba(255, 193, 7, 0.4))'
            }}
          >
            {currentObj.icon}
          </div>

          <div style={{ marginTop: '16px', fontWeight: 900, color: '#ffc107', fontSize: '1.45rem', fontFamily: 'Fredoka, sans-serif' }}>
            {currentObj.name}
          </div>

          <div style={{ fontSize: '0.98rem', color: '#38bdf8', marginTop: '6px', fontWeight: 800 }}>
            Relative Side Scale: {currentObj.scaleCm} cm
          </div>
        </div>

        {/* Real Specs Breakdown Card */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', justifyContent: 'center' }}>
          <div style={{ background: 'rgba(56, 189, 248, 0.15)', padding: '14px', borderRadius: '12px', borderLeft: '4px solid #38bdf8' }}>
            <div style={{ fontSize: '0.92rem', color: 'rgba(255,255,255,0.85)', fontWeight: 800 }}>Real Dimensions:</div>
            <div style={{ fontSize: '1.25rem', fontWeight: 800, color: '#ffffff', marginTop: '2px' }}>
              {currentObj.dimensions}
            </div>
          </div>

          <div style={{ background: 'rgba(16, 185, 129, 0.15)', padding: '14px', borderRadius: '12px', borderLeft: '4px solid #10b981' }}>
            <div style={{ fontSize: '0.92rem', color: 'rgba(255,255,255,0.85)', fontWeight: 800 }}>Surface Area (Wrapping Material):</div>
            <div style={{ fontSize: '1.25rem', fontWeight: 800, color: '#10b981', marginTop: '2px' }}>
              {currentObj.surfaceArea}
            </div>
          </div>

          <div style={{ background: 'rgba(168, 85, 247, 0.15)', padding: '14px', borderRadius: '12px', borderLeft: '4px solid #c084fc' }}>
            <div style={{ fontSize: '0.92rem', color: 'rgba(255,255,255,0.85)', fontWeight: 800 }}>Volume (Space Inside):</div>
            <div style={{ fontSize: '1.25rem', fontWeight: 800, color: '#c084fc', marginTop: '2px' }}>
              {currentObj.volume}
            </div>
          </div>

          <div style={{ fontSize: '0.95rem', color: 'rgba(255,255,255,0.9)', lineHeight: '1.45', fontWeight: 600 }}>
            💡 {currentObj.description}
          </div>
        </div>

      </div>
    </div>
  );
}
