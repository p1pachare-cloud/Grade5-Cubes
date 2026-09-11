import React, { useState } from 'react';
import CubeStackDiagram from '../shared/CubeStackDiagram';
import GridCell from '../shared/GridCell';
import CubePool from '../shared/CubePool';
import Mascot from '../shared/Mascot';

export default function CubeStackerStation({ onComplete }) {
  const target = { length: 3, width: 2, height: 2 };
  const totalCubesNeeded = target.length * target.width * target.height; // 12

  const [placed, setPlaced] = useState([]);
  const [activeLayer, setActiveLayer] = useState(0); // 0 or 1
  const [errorMsg, setErrorMsg] = useState('');

  const toggleCell = (x, y) => {
    const existingIndex = placed.findIndex(c => c.x === x && c.y === y && c.z === activeLayer);
    if (existingIndex >= 0) {
      setPlaced(placed.filter((_, idx) => idx !== existingIndex));
      setErrorMsg('');
    } else {
      if (placed.length < totalCubesNeeded) {
        setPlaced([...placed, { x, y, z: activeLayer }]);
        setErrorMsg('');
      }
    }
  };

  const handleAddCubeAuto = () => {
    if (placed.length >= totalCubesNeeded) return;
    for (let z = 0; z < target.height; z++) {
      for (let y = 0; y < target.width; y++) {
        for (let x = 0; x < target.length; x++) {
          if (!placed.some(c => c.x === x && c.y === y && c.z === z)) {
            setPlaced([...placed, { x, y, z }]);
            return;
          }
        }
      }
    }
  };

  const handleSubmit = () => {
    if (placed.length === totalCubesNeeded) {
      onComplete();
    } else {
      setErrorMsg(`Place all ${totalCubesNeeded} unit cubes to finish the box! (${placed.length}/${totalCubesNeeded} placed)`);
    }
  };

  return (
    <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <Mascot mood="thinking" message="Station A: Build a box that is 3 long, 2 wide, and 2 tall!" />

      <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', margin: '12px 0' }}>
        <button
          type="button"
          className={`btn-secondary ${activeLayer === 0 ? 'active' : ''}`}
          onClick={() => setActiveLayer(0)}
        >
          Layer 1 (Bottom)
        </button>
        <button
          type="button"
          className={`btn-secondary ${activeLayer === 1 ? 'active' : ''}`}
          onClick={() => setActiveLayer(1)}
        >
          Layer 2 (Top)
        </button>
      </div>

      <div
        style={{
          background: 'rgba(255, 255, 255, 0.05)',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          padding: '14px 20px',
          borderRadius: '16px',
          margin: '8px auto',
          maxWidth: '360px',
          width: '100%'
        }}
      >
        <h4 style={{ marginBottom: '10px', color: '#ffffff', fontFamily: 'Fredoka, sans-serif' }}>
          Editing Layer {activeLayer + 1} Grid (3 × 2)
        </h4>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', alignItems: 'center' }}>
          {Array.from({ length: target.width }).map((_, y) => (
            <div key={y} style={{ display: 'flex', gap: '8px' }}>
              {Array.from({ length: target.length }).map((_, x) => {
                const isFilled = placed.some(c => c.x === x && c.y === y && c.z === activeLayer);
                return (
                  <GridCell
                    key={x}
                    x={x}
                    y={y}
                    z={activeLayer}
                    filled={isFilled}
                    onClick={() => toggleCell(x, y)}
                  />
                );
              })}
            </div>
          ))}
        </div>
      </div>

      <CubePool count={totalCubesNeeded} placedCount={placed.length} onAddCube={handleAddCubeAuto} />

      <div style={{ margin: '8px 0', width: '100%' }}>
        <h4 style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.88rem', marginBottom: '4px' }}>3D Live Render Preview:</h4>
        <div style={{ height: '120px', display: 'flex', justifyContent: 'center' }}>
          <CubeStackDiagram length={target.length} width={target.width} height={target.height} placedCubes={placed} cubeColor="#e91e63" animated size="medium" showFormulaLabel={false} />
        </div>
      </div>

      {errorMsg && <div style={{ color: '#ef5350', fontWeight: 700, margin: '6px 0', fontSize: '0.9rem' }}>{errorMsg}</div>}

      <button type="button" onClick={handleSubmit} className="btn btn-primary" style={{ marginTop: '8px' }}>
        Verify Box (12 Cubes) ✓
      </button>
    </div>
  );
}
