import React, { useState, useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import CubeStackDiagram from '../shared/CubeStackDiagram';
import Mascot from '../shared/Mascot';
import { playClickSFX, playCorrectSFX, playRewardSFX } from '../../utils/audio';

const PALETTES = [
  { name: 'Pink', fill: '#ec4899', hover: '#f472b6', hex: 0xec4899 },
  { name: 'Cyan', fill: '#06b6d4', hover: '#38bdf8', hex: 0x06b6d4 },
  { name: 'Amber', fill: '#f59e0b', hover: '#fbbf24', hex: 0xf59e0b },
  { name: 'Emerald', fill: '#10b981', hover: '#34d399', hex: 0x10b981 },
  { name: 'Violet', fill: '#8b5cf6', hover: '#a78bfa', hex: 0x8b5cf6 }
];

/**
 * UnitCubeGridBuilder3D Component
 * Interactive 3D WebGL Block Builder + 2D Layer Grid Pad
 * Allows Grade 5 students to place unit cubes block-by-block, stack layers,
 * manipulate box dimensions, and discover volume through hands-on building.
 */
export default function UnitCubeGridBuilder3D() {
  const [boxLength, setBoxLength] = useState(3);
  const [boxWidth, setBoxWidth] = useState(3);
  const [boxHeight, setBoxHeight] = useState(3);
  const [placedCubes, setPlacedCubes] = useState(new Set()); // Set of "x,y,z"
  const [activeLayer, setActiveLayer] = useState(0); // 0-indexed
  const [selectedPalette, setSelectedPalette] = useState(PALETTES[0]);
  const [isVerified, setIsVerified] = useState(false);
  const [hasWebGLError, setHasWebGLError] = useState(false);

  const containerRef = useRef(null);
  const rendererRef = useRef(null);
  const sceneRef = useRef(null);
  const cameraRef = useRef(null);
  const controlsRef = useRef(null);
  const animFrameRef = useRef(null);
  const pointerDownPosRef = useRef({ x: 0, y: 0 });

  const targetVolume = boxLength * boxWidth * boxHeight;
  const currentVolume = placedCubes.size;
  const activeLayerCount = Array.from(placedCubes).filter((key) => {
    const parts = key.split(',');
    return parseInt(parts[2], 10) === activeLayer;
  }).length;

  // Reset active layer if height changes
  useEffect(() => {
    if (activeLayer >= boxHeight) {
      setActiveLayer(Math.max(0, boxHeight - 1));
    }
  }, [boxHeight, activeLayer]);

  // Toggle single block
  const toggleBlock = (x, y, z) => {
    playClickSFX();
    setIsVerified(false);
    const key = `${x},${y},${z}`;
    setPlacedCubes((prev) => {
      const next = new Set(prev);
      if (next.has(key)) {
        next.delete(key);
      } else {
        next.add(key);
      }
      return next;
    });
  };

  // Helper actions
  const handleFillActiveLayer = () => {
    playClickSFX();
    setIsVerified(false);
    setPlacedCubes((prev) => {
      const next = new Set(prev);
      for (let y = 0; y < boxWidth; y++) {
        for (let x = 0; x < boxLength; x++) {
          next.add(`${x},${y},${activeLayer}`);
        }
      }
      return next;
    });
  };

  const handleFillAll = () => {
    playCorrectSFX();
    setIsVerified(true);
    const newSet = new Set();
    for (let z = 0; z < boxHeight; z++) {
      for (let y = 0; y < boxWidth; y++) {
        for (let x = 0; x < boxLength; x++) {
          newSet.add(`${x},${y},${z}`);
        }
      }
    }
    setPlacedCubes(newSet);
  };

  const handleClearAll = () => {
    playClickSFX();
    setIsVerified(false);
    setPlacedCubes(new Set());
  };

  const handleVerify = () => {
    if (currentVolume === targetVolume) {
      playRewardSFX();
      setIsVerified(true);
    } else {
      playClickSFX();
      setIsVerified(false);
    }
  };

  // Change preset box size
  const applyPreset = (l, w, h) => {
    playClickSFX();
    setIsVerified(false);
    setBoxLength(l);
    setBoxWidth(w);
    setBoxHeight(h);
    setActiveLayer(0);
    setPlacedCubes(new Set());
  };

  // ---------------------------------------------------------------------------
  // Three.js WebGL Scene Initialization & Live Sync
  // ---------------------------------------------------------------------------
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    try {
      // 1. Scene setup
      const scene = new THREE.Scene();
      sceneRef.current = scene;

      // 2. Camera setup
      const width = container.clientWidth || 460;
      const height = container.clientHeight || 340;
      const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
      camera.position.set(boxLength * 1.8 + 2, boxHeight * 1.8 + 3, boxWidth * 1.8 + 4);
      cameraRef.current = camera;

      // 3. Renderer setup
      const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, failIfMajorPerformanceCaveat: false });
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      rendererRef.current = renderer;

      while (container.firstChild) {
        container.removeChild(container.firstChild);
      }
      container.appendChild(renderer.domElement);

      // 4. OrbitControls setup
      const controls = new OrbitControls(camera, renderer.domElement);
      controls.enableDamping = true;
      controls.dampingFactor = 0.08;
      controls.maxDistance = 30;
      controls.minDistance = 4;
      controlsRef.current = controls;

      // 5. Lighting Setup
      const ambientLight = new THREE.AmbientLight(0xffffff, 0.85);
      scene.add(ambientLight);

      const dirLight1 = new THREE.DirectionalLight(0xffffff, 0.9);
      dirLight1.position.set(12, 18, 12);
      dirLight1.castShadow = true;
      scene.add(dirLight1);

      const dirLight2 = new THREE.DirectionalLight(0x38bdf8, 0.4);
      dirLight2.position.set(-10, -10, -10);
      scene.add(dirLight2);

      // Group holding blocks & guide frame
      const builderGroup = new THREE.Group();
      scene.add(builderGroup);

      // Center offset calculation so box center is at (0, yCenter, 0)
      const offsetX = (boxLength - 1) / 2;
      const offsetY = (boxHeight - 1) / 2;
      const offsetZ = (boxWidth - 1) / 2;
      controls.target.set(0, 0, 0);

      // Outer Guide Wireframe Box
      const guideBoxGeo = new THREE.BoxGeometry(boxLength, boxHeight, boxWidth);
      const guideBoxMat = new THREE.MeshBasicMaterial({
        color: 0x38bdf8,
        wireframe: true,
        transparent: true,
        opacity: 0.25
      });
      const guideMesh = new THREE.Mesh(guideBoxGeo, guideBoxMat);
      builderGroup.add(guideMesh);

      // Active Layer Highlight Plane
      const layerY = activeLayer - offsetY;
      const planeGeo = new THREE.PlaneGeometry(boxLength + 0.4, boxWidth + 0.4);
      const planeMat = new THREE.MeshBasicMaterial({
        color: 0xffc107,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.15
      });
      const planeMesh = new THREE.Mesh(planeGeo, planeMat);
      planeMesh.rotation.x = Math.PI / 2;
      planeMesh.position.y = layerY;
      builderGroup.add(planeMesh);

      // Build Placed Cubes Meshes & Active Layer Ghost Meshes
      const interactiveMeshes = [];

      // Placed Cubes
      placedCubes.forEach((key) => {
        const [x, y, z] = key.split(',').map(Number);
        const posX = x - offsetX;
        const posY = z - offsetY; // Z is height index
        const posZ = y - offsetZ;

        const cubeGeo = new THREE.BoxGeometry(0.94, 0.94, 0.94);
        const cubeMat = new THREE.MeshStandardMaterial({
          color: selectedPalette.hex,
          roughness: 0.3,
          metalness: 0.1
        });
        const cubeMesh = new THREE.Mesh(cubeGeo, cubeMat);
        cubeMesh.position.set(posX, posY, posZ);
        cubeMesh.userData = { x, y, z, isPlaced: true };
        builderGroup.add(cubeMesh);
        interactiveMeshes.push(cubeMesh);

        // Edges outline around each unit block
        const edgesGeo = new THREE.EdgesGeometry(cubeGeo);
        const edgesMat = new THREE.LineBasicMaterial({ color: 0xffffff, linewidth: 1.5, transparent: true, opacity: 0.7 });
        const edgeLines = new THREE.LineSegments(edgesGeo, edgesMat);
        cubeMesh.add(edgeLines);
      });

      // Active Layer Ghost Cubes (for empty slots on current layer)
      for (let y = 0; y < boxWidth; y++) {
        for (let x = 0; x < boxLength; x++) {
          const key = `${x},${y},${activeLayer}`;
          if (!placedCubes.has(key)) {
            const posX = x - offsetX;
            const posY = activeLayer - offsetY;
            const posZ = y - offsetZ;

            const ghostGeo = new THREE.BoxGeometry(0.9, 0.9, 0.9);
            const ghostMat = new THREE.MeshBasicMaterial({
              color: 0xffffff,
              wireframe: true,
              transparent: true,
              opacity: 0.2
            });
            const ghostMesh = new THREE.Mesh(ghostGeo, ghostMat);
            ghostMesh.position.set(posX, posY, posZ);
            ghostMesh.userData = { x, y, z: activeLayer, isPlaced: false };
            builderGroup.add(ghostMesh);
            interactiveMeshes.push(ghostMesh);
          }
        }
      }

      // Pointer event handler for 3D Raycaster Clicking
      const raycaster = new THREE.Raycaster();
      const mouse = new THREE.Vector2();

      const handlePointerDown = (e) => {
        pointerDownPosRef.current = { x: e.clientX, y: e.clientY };
      };

      const handlePointerUp = (e) => {
        const dx = e.clientX - pointerDownPosRef.current.x;
        const dy = e.clientY - pointerDownPosRef.current.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        // Only count as click if pointer didn't drag (> 6px)
        if (dist > 6) return;

        const rect = renderer.domElement.getBoundingClientRect();
        mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

        raycaster.setFromCamera(mouse, camera);
        const intersects = raycaster.intersectObjects(interactiveMeshes);

        if (intersects.length > 0) {
          const hit = intersects[0].object;
          if (hit.userData && hit.userData.x !== undefined) {
            const { x, y, z } = hit.userData;
            toggleBlock(x, y, z);
          }
        }
      };

      const domElem = renderer.domElement;
      domElem.addEventListener('pointerdown', handlePointerDown);
      domElem.addEventListener('pointerup', handlePointerUp);

      // Render Loop
      const animate = () => {
        controls.update();
        renderer.render(scene, camera);
        animFrameRef.current = requestAnimationFrame(animate);
      };
      animate();

      return () => {
        if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
        domElem.removeEventListener('pointerdown', handlePointerDown);
        domElem.removeEventListener('pointerup', handlePointerUp);
        renderer.dispose();
      };
    } catch (err) {
      console.warn('Three.js Brick Builder initialization error:', err);
      setHasWebGLError(true);
    }
  }, [boxLength, boxWidth, boxHeight, placedCubes, activeLayer, selectedPalette]);

  // Set camera view angles
  const setCameraView = (view) => {
    playClickSFX();
    const camera = cameraRef.current;
    const controls = controlsRef.current;
    if (!camera || !controls) return;

    if (view === 'front') {
      camera.position.set(0, 0, boxWidth * 3 + 2);
    } else if (view === 'top') {
      camera.position.set(0, boxHeight * 3.5 + 4, 0.001);
    } else if (view === 'side') {
      camera.position.set(boxLength * 3 + 2, 0, 0);
    } else {
      camera.position.set(boxLength * 1.8 + 2, boxHeight * 1.8 + 3, boxWidth * 1.8 + 4);
    }
    controls.target.set(0, 0, 0);
    controls.update();
  };

  return (
    <div style={{ width: '100%', maxWidth: '1080px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '16px' }}>
      
      {/* Header Info */}
      <div style={{ textAlign: 'center' }}>
        <h3 style={{ fontFamily: 'Fredoka, sans-serif', color: '#ffc107', margin: '0 0 6px 0', fontSize: '1.65rem' }}>
          🧱 Interactive 3D Unit Cube & Brick Builder
        </h3>
        <p style={{ color: 'rgba(255,255,255,0.92)', fontSize: '1.05rem', margin: 0, fontWeight: 600 }}>
          Click cells in 3D or on the 2D grid pad to build a custom box layer-by-layer out of 1 cm³ unit blocks!
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(330px, 1fr))', gap: '20px' }}>
        
        {/* LEFT PANEL: 3D WebGL Canvas Viewport */}
        <div className="glass-card" style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '12px', alignItems: 'center' }}>
          
          <div style={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '1.02rem', fontWeight: 800, color: '#38bdf8', fontFamily: 'Fredoka, sans-serif' }}>
              🎥 3D Live Block Viewport
            </span>
            {/* View Preset Buttons */}
            <div style={{ display: 'flex', gap: '6px' }}>
              {[
                { label: '3D Orbit', id: 'orbit' },
                { label: 'Top', id: 'top' },
                { label: 'Front', id: 'front' },
                { label: 'Side', id: 'side' }
              ].map((v) => (
                <button
                  key={v.id}
                  type="button"
                  onClick={() => setCameraView(v.id)}
                  style={{
                    background: 'rgba(255,255,255,0.12)',
                    border: '1px solid rgba(255,255,255,0.25)',
                    color: '#ffffff',
                    padding: '5px 10px',
                    borderRadius: '8px',
                    fontSize: '0.88rem',
                    fontWeight: 800,
                    cursor: 'pointer'
                  }}
                >
                  {v.label}
                </button>
              ))}
            </div>
          </div>

          {/* 3D WebGL Container / Fallback */}
          <div
            style={{
              width: '100%',
              height: '320px',
              borderRadius: '16px',
              background: 'radial-gradient(circle at center, rgba(15, 23, 42, 0.8), rgba(2, 6, 23, 0.95))',
              border: '1px solid rgba(255,255,255,0.15)',
              position: 'relative',
              overflow: 'hidden'
            }}
          >
            {!hasWebGLError ? (
              <div ref={containerRef} style={{ width: '100%', height: '100%', cursor: 'grab' }} />
            ) : (
              <div style={{ width: '100%', height: '100%', padding: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <CubeStackDiagram
                  length={boxLength}
                  width={boxWidth}
                  height={boxHeight}
                  placedCubes={placedCubes}
                  cubeColor={selectedPalette.fill}
                  animated
                  size="large"
                  showFormulaLabel={false}
                />
              </div>
            )}

            {/* Hint overlay */}
            <div
              style={{
                position: 'absolute',
                bottom: '8px',
                left: '12px',
                pointerEvents: 'none',
                fontSize: '0.85rem',
                fontWeight: 700,
                color: 'rgba(255,255,255,0.85)',
                background: 'rgba(0,0,0,0.65)',
                padding: '4px 10px',
                borderRadius: '8px'
              }}
            >
              🖱️ Drag to rotate • Click block to toggle
            </div>
          </div>

          {/* Color Palette Selector */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontSize: '0.92rem', color: 'rgba(255,255,255,0.85)', fontWeight: 800 }}>Block Color:</span>
            {PALETTES.map((p) => (
              <button
                key={p.name}
                type="button"
                onClick={() => { playClickSFX(); setSelectedPalette(p); }}
                style={{
                  width: '26px',
                  height: '26px',
                  borderRadius: '50%',
                  background: p.fill,
                  border: selectedPalette.name === p.name ? '2px solid #ffffff' : '1px solid rgba(255,255,255,0.3)',
                  cursor: 'pointer',
                  transform: selectedPalette.name === p.name ? 'scale(1.2)' : 'scale(1.0)',
                  transition: 'all 0.15s ease'
                }}
                title={`Select ${p.name} Color`}
              />
            ))}
          </div>

        </div>

        {/* RIGHT PANEL: 2D Layer Building Pad & Controls */}
        <div className="glass-card" style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
          
          {/* Layer Selector Tabs */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '1.02rem', fontWeight: 800, color: '#ffc107', fontFamily: 'Fredoka, sans-serif' }}>
                🥞 Layer Selector ({boxHeight} Total Layers):
              </span>
              <span style={{ fontSize: '0.88rem', color: 'rgba(255,255,255,0.85)', fontWeight: 700 }}>
                Active: Layer {activeLayer + 1} ({activeLayerCount}/{boxLength * boxWidth})
              </span>
            </div>
            
            <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
              {Array.from({ length: boxHeight }).map((_, z) => {
                const countInLayer = Array.from(placedCubes).filter((k) => parseInt(k.split(',')[2], 10) === z).length;
                const isFull = countInLayer === boxLength * boxWidth;

                return (
                  <button
                    key={z}
                    type="button"
                    className={`btn ${activeLayer === z ? 'btn-primary' : 'btn-outline'}`}
                    onClick={() => { playClickSFX(); setActiveLayer(z); }}
                    style={{
                      padding: '6px 14px',
                      fontSize: '0.92rem',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '4px'
                    }}
                  >
                    Layer {z + 1} {isFull ? '✓' : `(${countInLayer})`}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Interactive 2D Layer Grid Pad */}
          <div
            style={{
              background: 'rgba(0,0,0,0.3)',
              padding: '14px',
              borderRadius: '14px',
              border: '1px solid rgba(255,255,255,0.12)',
              display: 'flex',
              flexDirection: 'column',
              gap: '8px',
              alignItems: 'center'
            }}
          >
            <div style={{ fontSize: '1rem', color: '#ffc107', fontWeight: 800, fontFamily: 'Fredoka, sans-serif' }}>
              Building Layer {activeLayer + 1} ({boxLength} × {boxWidth} Grid)
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              {Array.from({ length: boxWidth }).map((_, y) => (
                <div key={y} style={{ display: 'flex', gap: '6px' }}>
                  {Array.from({ length: boxLength }).map((_, x) => {
                    const isPlaced = placedCubes.has(`${x},${y},${activeLayer}`);
                    return (
                      <button
                        key={x}
                        type="button"
                        onClick={() => toggleBlock(x, y, activeLayer)}
                        style={{
                          width: '46px',
                          height: '46px',
                          borderRadius: '10px',
                          background: isPlaced
                            ? `linear-gradient(135deg, ${selectedPalette.fill}, ${selectedPalette.hover})`
                            : 'rgba(255,255,255,0.06)',
                          border: isPlaced ? `2px solid #ffffff` : '1px dashed rgba(255,255,255,0.25)',
                          color: '#ffffff',
                          fontWeight: 900,
                          fontSize: '1.3rem',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          boxShadow: isPlaced ? `0 0 12px ${selectedPalette.fill}88` : 'none',
                          transition: 'all 0.15s ease'
                        }}
                        title={`Toggle block at (${x+1}, ${y+1}, Layer ${activeLayer+1})`}
                      >
                        {isPlaced ? '🧊' : '+'}
                      </button>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>

          {/* Quick Helper Action Buttons */}
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', justifyContent: 'center' }}>
            <button type="button" className="btn btn-outline btn-sm" onClick={handleFillActiveLayer} style={{ fontSize: '0.92rem' }}>
              ✨ Fill Layer {activeLayer + 1}
            </button>
            <button type="button" className="btn btn-outline btn-sm" onClick={handleFillAll} style={{ fontSize: '0.92rem' }}>
              🌟 Fill All ({targetVolume} Cubes)
            </button>
            <button type="button" className="btn btn-outline btn-sm" onClick={handleClearAll} style={{ fontSize: '0.92rem' }}>
              🗑️ Clear Grid
            </button>
          </div>

          {/* Target Dimensions Adjuster */}
          <div style={{ background: 'rgba(0,0,0,0.25)', padding: '12px', borderRadius: '12px' }}>
            <div style={{ fontSize: '0.92rem', fontWeight: 800, color: 'rgba(255,255,255,0.85)', marginBottom: '6px' }}>
              Target Box Dimensions Presets:
            </div>
            <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', justifyContent: 'center' }}>
              {[
                { l: 2, w: 2, h: 2, label: '2×2×2 (8 cm³)' },
                { l: 3, w: 3, h: 3, label: '3×3×3 (27 cm³)' },
                { l: 4, w: 3, h: 2, label: '4×3×2 (24 cm³)' },
                { l: 3, w: 2, h: 4, label: '3×2×4 (24 cm³)' }
              ].map((p) => {
                const isActive = boxLength === p.l && boxWidth === p.w && boxHeight === p.h;
                return (
                  <button
                    key={p.label}
                    type="button"
                    onClick={() => applyPreset(p.l, p.w, p.h)}
                    style={{
                      background: isActive ? '#ffc107' : 'rgba(255,255,255,0.08)',
                      color: isActive ? '#000000' : '#ffffff',
                      border: '1px solid rgba(255,255,255,0.2)',
                      borderRadius: '8px',
                      padding: '5px 12px',
                      fontWeight: 800,
                      cursor: 'pointer',
                      fontSize: '0.88rem'
                    }}
                  >
                    {p.label}
                  </button>
                );
              })}
            </div>
          </div>

        </div>

      </div>

      {/* BOTTOM PANEL: Live Volume Counter & Formula Analysis */}
      <div className="glass-card" style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
          <div>
            <span style={{ fontWeight: 800, color: '#38bdf8', fontSize: '1.18rem', fontFamily: 'Fredoka, sans-serif' }}>
              📊 Live Volume Formula Calculation:
            </span>
            <div style={{ fontSize: '1.08rem', color: '#ffc107', fontWeight: 800, marginTop: '4px' }}>
              V = Length × Width × Height = {boxLength} × {boxWidth} × {boxHeight} = {targetVolume} cm³
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: '0.88rem', color: 'rgba(255,255,255,0.8)', fontWeight: 700 }}>Placed Cubes:</div>
              <div style={{ fontSize: '1.5rem', fontWeight: 900, color: currentVolume === targetVolume ? '#4ade80' : '#ffc107' }}>
                {currentVolume} / {targetVolume} cm³
              </div>
            </div>

            <button
              type="button"
              className="btn btn-primary"
              onClick={handleVerify}
              style={{ padding: '12px 22px', fontSize: '1.08rem' }}
            >
              ✓ Verify Box Structure
            </button>
          </div>
        </div>

        {/* Progress Bar */}
        <div style={{ width: '100%', height: '10px', background: 'rgba(255,255,255,0.1)', borderRadius: '5px', overflow: 'hidden' }}>
          <div
            style={{
              height: '100%',
              width: `${Math.min(100, (currentVolume / targetVolume) * 100)}%`,
              background: currentVolume === targetVolume
                ? 'linear-gradient(90deg, #4ade80, #22c55e)'
                : 'linear-gradient(90deg, #38bdf8, #ec4899)',
              transition: 'width 0.3s ease'
            }}
          />
        </div>

        <Mascot
          icon="🦉"
          mood={isVerified || currentVolume === targetVolume ? 'celebrating' : 'thinking'}
          message={
            isVerified || currentVolume === targetVolume
              ? `🎉 Outstanding! You built the box completely with ${targetVolume} unit cubes! Total Volume = ${boxLength} × ${boxWidth} × ${boxHeight} = ${targetVolume} cm³!`
              : `Each layer has ${boxLength} × ${boxWidth} = ${boxLength * boxWidth} unit cubes. You've placed ${currentVolume} cubes out of ${targetVolume} required.`
          }
        />
      </div>

    </div>
  );
}
