import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { playClickSFX } from '../../utils/audio';

/**
 * CubeAnatomy3D Component
 * Interactive Three.js 3D Cube with:
 * 1. Raycaster Click Inspection for Faces (6), Edges (12), and Vertices (8).
 * 2. Drag vs Click distinction (drag rotates 3D view, click selects element).
 * 3. Quick View Angle Preset Buttons (Front, Back 180°, Top, Bottom, Left, Right).
 * 4. Auto-spin toggle button.
 */
export default function CubeAnatomy3D() {
  const containerRef = useRef(null);
  const [clickedFaces, setClickedFaces] = useState(new Set());
  const [clickedEdges, setClickedEdges] = useState(new Set());
  const [clickedVertices, setClickedVertices] = useState(new Set());
  const [activeInspectorMode, setActiveInspectorMode] = useState('faces'); // 'faces', 'edges', 'vertices'
  const [autoRotate, setAutoRotate] = useState(false);
  const [webGLError, setWebGLError] = useState(false);

  const cameraRef = useRef(null);
  const controlsRef = useRef(null);

  const clickedFacesRef = useRef(clickedFaces);
  const clickedEdgesRef = useRef(clickedEdges);
  const clickedVerticesRef = useRef(clickedVertices);
  const activeModeRef = useRef(activeInspectorMode);
  const autoRotateRef = useRef(autoRotate);

  clickedFacesRef.current = clickedFaces;
  clickedEdgesRef.current = clickedEdges;
  clickedVerticesRef.current = clickedVertices;
  activeModeRef.current = activeInspectorMode;
  autoRotateRef.current = autoRotate;

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let scene, camera, renderer, controls, animationFrameId;
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();

    let pointerDownPos = { x: 0, y: 0 };

    const faceMeshes = [];
    const edgeMeshes = [];
    const vertexMeshes = [];

    try {
      scene = new THREE.Scene();
      const width = container.clientWidth || 500;
      const height = container.clientHeight || 380;

      camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
      camera.position.set(6, 5, 8);
      cameraRef.current = camera;

      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

      while (container.firstChild) {
        container.removeChild(container.firstChild);
      }
      container.appendChild(renderer.domElement);

      controls = new OrbitControls(camera, renderer.domElement);
      controls.enableDamping = true;
      controls.dampingFactor = 0.08;
      controls.rotateSpeed = 0.8;
      controlsRef.current = controls;

      // Lights
      scene.add(new THREE.AmbientLight(0xffffff, 0.8));
      const dirLight = new THREE.DirectionalLight(0xffffff, 0.9);
      dirLight.position.set(10, 15, 10);
      scene.add(dirLight);

      const dirLight2 = new THREE.DirectionalLight(0x4080ff, 0.4);
      dirLight2.position.set(-10, -10, -10);
      scene.add(dirLight2);

      const half = 1.5;

      // --- 6 FACES ---
      const faceColors = [0x3b82f6, 0xef4444, 0x10b981, 0xf59e0b, 0x8b5cf6, 0xec4899];
      const faceNormals = [
        { dir: new THREE.Vector3(0, 0, 1), name: 'Front Face 1' },
        { dir: new THREE.Vector3(0, 0, -1), name: 'Back Face 2' },
        { dir: new THREE.Vector3(0, 1, 0), name: 'Top Face 3' },
        { dir: new THREE.Vector3(0, -1, 0), name: 'Bottom Face 4' },
        { dir: new THREE.Vector3(1, 0, 0), name: 'Right Face 5' },
        { dir: new THREE.Vector3(-1, 0, 0), name: 'Left Face 6' }
      ];

      faceNormals.forEach((fn, idx) => {
        const geo = new THREE.PlaneGeometry(2.9, 2.9);
        const mat = new THREE.MeshStandardMaterial({
          color: faceColors[idx],
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.85,
          metalness: 0.2
        });
        const mesh = new THREE.Mesh(geo, mat);
        mesh.position.copy(fn.dir.clone().multiplyScalar(half + 0.01));
        mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), fn.dir);
        mesh.userData = { type: 'face', id: idx, defaultColor: faceColors[idx] };
        scene.add(mesh);
        faceMeshes.push(mesh);
      });

      // Inner Core Box
      const coreGeo = new THREE.BoxGeometry(3, 3, 3);
      const coreMat = new THREE.MeshStandardMaterial({ color: 0x1e293b });
      scene.add(new THREE.Mesh(coreGeo, coreMat));

      // --- 12 EDGES ---
      const edgesCoords = [
        { start: [-half, half, half], end: [half, half, half] },
        { start: [-half, -half, half], end: [half, -half, half] },
        { start: [-half, half, -half], end: [half, half, -half] },
        { start: [-half, -half, -half], end: [half, -half, -half] },
        { start: [half, -half, half], end: [half, half, half] },
        { start: [-half, -half, half], end: [-half, half, half] },
        { start: [half, -half, -half], end: [half, half, -half] },
        { start: [-half, -half, -half], end: [-half, half, -half] },
        { start: [half, half, -half], end: [half, half, half] },
        { start: [-half, half, -half], end: [-half, half, half] },
        { start: [half, -half, -half], end: [half, -half, half] },
        { start: [-half, -half, -half], end: [-half, -half, half] }
      ];

      edgesCoords.forEach((e, idx) => {
        const p1 = new THREE.Vector3(...e.start);
        const p2 = new THREE.Vector3(...e.end);
        const distance = p1.distanceTo(p2);
        const cylGeo = new THREE.CylinderGeometry(0.12, 0.12, distance, 16);
        const mat = new THREE.MeshStandardMaterial({
          color: 0x38bdf8,
          emissive: 0x0284c7,
          emissiveIntensity: 0.6
        });
        const mesh = new THREE.Mesh(cylGeo, mat);
        const midpoint = p1.clone().add(p2).multiplyScalar(0.5);
        mesh.position.copy(midpoint);

        // Orient default Y-axis cylinder (0,1,0) directly to edge direction
        const dir = p2.clone().sub(p1).normalize();
        mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);

        mesh.userData = { type: 'edge', id: idx };
        scene.add(mesh);
        edgeMeshes.push(mesh);
      });

      // --- 8 VERTICES ---
      const corners = [
        [-half, -half, -half], [-half, -half, half],
        [-half, half, -half],  [-half, half, half],
        [half, -half, -half],  [half, -half, half],
        [half, half, -half],   [half, half, half]
      ];

      corners.forEach((c, idx) => {
        const sphereGeo = new THREE.SphereGeometry(0.24, 16, 16);
        const mat = new THREE.MeshStandardMaterial({
          color: 0xef4444,
          emissive: 0xb91c1c,
          emissiveIntensity: 0.8
        });
        const mesh = new THREE.Mesh(sphereGeo, mat);
        mesh.position.set(...c);
        mesh.userData = { type: 'vertex', id: idx };
        scene.add(mesh);
        vertexMeshes.push(mesh);
      });

      // Record Pointer Down for Drag vs Click Discrimination
      const onPointerDown = (event) => {
        pointerDownPos = { x: event.clientX, y: event.clientY };
      };

      // Handle Click Selection on Pointer Up (Only if distance < 6px)
      const onPointerUp = (event) => {
        const dist = Math.hypot(event.clientX - pointerDownPos.x, event.clientY - pointerDownPos.y);
        if (dist > 6) return; // Mouse was dragged to rotate -> do NOT register click

        const rect = renderer.domElement.getBoundingClientRect();
        mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
        mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

        raycaster.setFromCamera(mouse, camera);
        const targets = activeModeRef.current === 'faces'
          ? faceMeshes
          : activeModeRef.current === 'edges'
          ? edgeMeshes
          : vertexMeshes;

        const intersects = raycaster.intersectObjects(targets);
        if (intersects.length > 0) {
          const hit = intersects[0].object;
          const type = hit.userData.type;
          const id = hit.userData.id;
          playClickSFX();

          if (type === 'face') {
            setClickedFaces((prev) => {
              const next = new Set(prev);
              if (next.has(id)) next.delete(id);
              else next.add(id);
              return next;
            });
          } else if (type === 'edge') {
            setClickedEdges((prev) => {
              const next = new Set(prev);
              if (next.has(id)) next.delete(id);
              else next.add(id);
              return next;
            });
          } else if (type === 'vertex') {
            setClickedVertices((prev) => {
              const next = new Set(prev);
              if (next.has(id)) next.delete(id);
              else next.add(id);
              return next;
            });
          }
        }
      };

      renderer.domElement.addEventListener('pointerdown', onPointerDown);
      renderer.domElement.addEventListener('pointerup', onPointerUp);

      // Render Loop
      const animate = () => {
        animationFrameId = requestAnimationFrame(animate);

        // Auto Rotation option
        if (autoRotateRef.current && controls) {
          controls.autoRotate = true;
          controls.autoRotateSpeed = 2.0;
        } else if (controls) {
          controls.autoRotate = false;
        }

        // Visual updates based on mode and clicked sets
        faceMeshes.forEach((f) => {
          const isClicked = clickedFacesRef.current.has(f.userData.id);
          const isModeActive = activeModeRef.current === 'faces';
          f.material.opacity = isModeActive ? (isClicked ? 1 : 0.65) : 0.2;
          f.material.emissive.setHex(isClicked ? 0xffc107 : 0x000000);
          f.material.emissiveIntensity = isClicked ? 0.8 : 0;
        });

        edgeMeshes.forEach((e) => {
          const isClicked = clickedEdgesRef.current.has(e.userData.id);
          const isModeActive = activeModeRef.current === 'edges';
          e.visible = isModeActive || isClicked;
          e.material.emissive.setHex(isClicked ? 0xffff00 : 0x0284c7);
          e.material.emissiveIntensity = isClicked ? 1.0 : 0.4;
        });

        vertexMeshes.forEach((v) => {
          const isClicked = clickedVerticesRef.current.has(v.userData.id);
          const isModeActive = activeModeRef.current === 'vertices';
          v.visible = isModeActive || isClicked;
          v.material.emissive.setHex(isClicked ? 0xffff00 : 0xb91c1c);
          v.material.emissiveIntensity = isClicked ? 1.0 : 0.5;
        });

        controls.update();
        renderer.render(scene, camera);
      };

      animate();

      return () => {
        if (renderer?.domElement) {
          renderer.domElement.removeEventListener('pointerdown', onPointerDown);
          renderer.domElement.removeEventListener('pointerup', onPointerUp);
        }
        if (animationFrameId) cancelAnimationFrame(animationFrameId);
        if (renderer) renderer.dispose();
      };
    } catch (err) {
      console.error('Three.js Anatomy Canvas Error:', err);
      setWebGLError(true);
    }
  }, []);

  // Quick Preset View Angle Camera Setters
  const setCameraView = (x, y, z) => {
    playClickSFX();
    if (cameraRef.current && controlsRef.current) {
      cameraRef.current.position.set(x, y, z);
      controlsRef.current.target.set(0, 0, 0);
      controlsRef.current.update();
    }
  };

  const handleResetAll = () => {
    playClickSFX();
    setClickedFaces(new Set());
    setClickedEdges(new Set());
    setClickedVertices(new Set());
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', width: '100%' }}>
      
      {/* Inspector Mode Selector Tabs */}
      <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
        <button
          type="button"
          className={`btn ${activeInspectorMode === 'faces' ? 'btn-primary' : 'btn-outline'}`}
          onClick={() => { playClickSFX(); setActiveInspectorMode('faces'); }}
          style={{ padding: '8px 16px', fontSize: '0.9rem' }}
        >
          🟨 Click 6 Faces ({clickedFaces.size}/6)
        </button>

        <button
          type="button"
          className={`btn ${activeInspectorMode === 'edges' ? 'btn-primary' : 'btn-outline'}`}
          onClick={() => { playClickSFX(); setActiveInspectorMode('edges'); }}
          style={{ padding: '8px 16px', fontSize: '0.9rem' }}
        >
          🟦 Click 12 Edges ({clickedEdges.size}/12)
        </button>

        <button
          type="button"
          className={`btn ${activeInspectorMode === 'vertices' ? 'btn-primary' : 'btn-outline'}`}
          onClick={() => { playClickSFX(); setActiveInspectorMode('vertices'); }}
          style={{ padding: '8px 16px', fontSize: '0.9rem' }}
        >
          🔴 Click 8 Vertices ({clickedVertices.size}/8)
        </button>
      </div>

      {/* 3D Canvas Container */}
      <div className="glass-card" style={{ height: '380px', position: 'relative', padding: '4px' }}>
        <div ref={containerRef} style={{ width: '100%', height: '100%', borderRadius: '14px', overflow: 'hidden' }} />

        {/* Live Top Instruction Overlay */}
        <div
          style={{
            position: 'absolute',
            top: '12px',
            left: '12px',
            background: 'rgba(10, 10, 46, 0.88)',
            border: '1px solid rgba(255, 193, 7, 0.4)',
            color: '#ffc107',
            padding: '6px 14px',
            borderRadius: '20px',
            fontSize: '0.82rem',
            fontWeight: 800,
            backdropFilter: 'blur(8px)',
            pointerEvents: 'none'
          }}
        >
          {activeInspectorMode === 'faces' && `👆 Drag to rotate 3D view | Click faces to count them (${clickedFaces.size}/6)`}
          {activeInspectorMode === 'edges' && `👆 Drag to rotate 3D view | Click glowing blue edges (${clickedEdges.size}/12)`}
          {activeInspectorMode === 'vertices' && `👆 Drag to rotate 3D view | Click red corner points (${clickedVertices.size}/8)`}
        </div>

        {/* Quick Rotation & View Preset Bar */}
        <div
          style={{
            position: 'absolute',
            bottom: '12px',
            left: '12px',
            display: 'flex',
            gap: '6px',
            flexWrap: 'wrap',
            background: 'rgba(0, 0, 0, 0.65)',
            backdropFilter: 'blur(8px)',
            padding: '6px 10px',
            borderRadius: '20px',
            border: '1px solid rgba(255, 255, 255, 0.15)'
          }}
        >
          <span style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.7)', fontWeight: 700, alignSelf: 'center', marginRight: '4px' }}>
            Rotate View:
          </span>
          <button type="button" onClick={() => setCameraView(0, 0, 9)} style={presetBtnStyle} title="View Front Face">
            👁️ Front
          </button>
          <button type="button" onClick={() => setCameraView(0, 0, -9)} style={presetBtnStyle} title="Rotate 180° to View Back Face">
            🔄 Back (180°)
          </button>
          <button type="button" onClick={() => setCameraView(0, 9, 0)} style={presetBtnStyle} title="View Top Face">
            ⬆️ Top
          </button>
          <button type="button" onClick={() => setCameraView(0, -9, 0)} style={presetBtnStyle} title="View Bottom Face">
            ⬇️ Bottom
          </button>
          <button type="button" onClick={() => setCameraView(-9, 0, 0)} style={presetBtnStyle} title="View Left Face">
            ◀️ Left
          </button>
          <button type="button" onClick={() => setCameraView(9, 0, 0)} style={presetBtnStyle} title="View Right Face">
            ▶️ Right
          </button>
          <button
            type="button"
            onClick={() => { playClickSFX(); setAutoRotate(!autoRotate); }}
            style={{ ...presetBtnStyle, background: autoRotate ? '#ffc107' : undefined, color: autoRotate ? '#000000' : undefined }}
          >
            {autoRotate ? '⏸ Stop Spin' : '🎲 Auto Spin'}
          </button>
        </div>

        {/* Reset Highlights Button */}
        <button
          type="button"
          onClick={handleResetAll}
          style={{
            position: 'absolute',
            bottom: '12px',
            right: '12px',
            background: 'rgba(255, 255, 255, 0.15)',
            border: '1px solid rgba(255, 255, 255, 0.3)',
            color: '#ffffff',
            padding: '6px 12px',
            borderRadius: '14px',
            fontSize: '0.78rem',
            fontWeight: 800,
            cursor: 'pointer'
          }}
        >
          🧹 Reset
        </button>
      </div>

      {/* Live Counter Badges Summary */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px', textAlign: 'center' }}>
        <div style={{ background: clickedFaces.size === 6 ? 'rgba(16, 185, 129, 0.25)' : 'rgba(59, 130, 246, 0.15)', padding: '10px', borderRadius: '12px', border: `1px solid ${clickedFaces.size === 6 ? '#10b981' : 'rgba(59, 130, 246, 0.3)'}` }}>
          <div style={{ fontSize: '1.4rem', fontWeight: 900, color: clickedFaces.size === 6 ? '#6ee7b7' : '#60a5fa' }}>
            {clickedFaces.size} / 6
          </div>
          <div style={{ fontSize: '0.8rem', fontWeight: 700 }}>Square Faces</div>
        </div>

        <div style={{ background: clickedEdges.size === 12 ? 'rgba(16, 185, 129, 0.25)' : 'rgba(56, 189, 248, 0.15)', padding: '10px', borderRadius: '12px', border: `1px solid ${clickedEdges.size === 12 ? '#10b981' : 'rgba(56, 189, 248, 0.3)'}` }}>
          <div style={{ fontSize: '1.4rem', fontWeight: 900, color: clickedEdges.size === 12 ? '#6ee7b7' : '#38bdf8' }}>
            {clickedEdges.size} / 12
          </div>
          <div style={{ fontSize: '0.8rem', fontWeight: 700 }}>Equal Edges</div>
        </div>

        <div style={{ background: clickedVertices.size === 8 ? 'rgba(16, 185, 129, 0.25)' : 'rgba(239, 68, 68, 0.15)', padding: '10px', borderRadius: '12px', border: `1px solid ${clickedVertices.size === 8 ? '#10b981' : 'rgba(239, 68, 68, 0.3)'}` }}>
          <div style={{ fontSize: '1.4rem', fontWeight: 900, color: clickedVertices.size === 8 ? '#6ee7b7' : '#f87171' }}>
            {clickedVertices.size} / 8
          </div>
          <div style={{ fontSize: '0.8rem', fontWeight: 700 }}>Corner Vertices</div>
        </div>
      </div>
    </div>
  );
}

const presetBtnStyle = {
  background: 'rgba(255, 255, 255, 0.12)',
  border: '1px solid rgba(255, 255, 255, 0.2)',
  color: '#ffffff',
  padding: '4px 8px',
  borderRadius: '10px',
  fontSize: '0.75rem',
  fontWeight: 700,
  cursor: 'pointer',
  transition: 'all 0.15s ease'
};
