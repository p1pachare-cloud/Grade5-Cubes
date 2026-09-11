import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

/**
 * CubeCanvas3D Component
 * Interactive Three.js WebGL 3D Canvas with automatic 2D fallback protection
 */
export default function CubeCanvas3D({
  sideLength = 4,
  showFaces = false,
  showEdges = false,
  showVertices = false,
  isNetUnfolded = false,
  rotationSpeed = 0
}) {
  const containerRef = useRef(null);
  const sceneRef = useRef(null);
  const rendererRef = useRef(null);
  const cubeGroupRef = useRef(null);
  const netGroupRef = useRef(null);
  const facesGroupRef = useRef(null);
  const edgesGroupRef = useRef(null);
  const verticesGroupRef = useRef(null);
  const controlsRef = useRef(null);
  const animationFrameRef = useRef(null);
  const unfoldProgressRef = useRef(0);
  const faceMeshesRef = useRef([]);

  const [hasWebGLError, setHasWebGLError] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    try {
      // 1. Scene setup
      const scene = new THREE.Scene();
      sceneRef.current = scene;

      // 2. Camera setup
      const width = container.clientWidth || 500;
      const height = container.clientHeight || 380;
      const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
      camera.position.set(7, 6, 9);

      // 3. Renderer setup
      const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, failIfMajorPerformanceCaveat: false });
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      rendererRef.current = renderer;

      // Clear previous canvas if any
      while (container.firstChild) {
        container.removeChild(container.firstChild);
      }
      container.appendChild(renderer.domElement);

      // 4. Orbit Controls setup
      let controls = null;
      try {
        controls = new OrbitControls(camera, renderer.domElement);
        controls.enableDamping = true;
        controls.dampingFactor = 0.05;
        controls.maxDistance = 25;
        controls.minDistance = 3;
        controlsRef.current = controls;
      } catch (err) {
        console.warn('OrbitControls warning:', err);
      }

      // 5. Lighting Setup
      const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
      scene.add(ambientLight);

      const dirLight1 = new THREE.DirectionalLight(0xffffff, 0.9);
      dirLight1.position.set(10, 15, 10);
      dirLight1.castShadow = true;
      scene.add(dirLight1);

      const dirLight2 = new THREE.DirectionalLight(0x4080ff, 0.4);
      dirLight2.position.set(-10, -10, -10);
      scene.add(dirLight2);

      // 6. Main Groups
      const mainGroup = new THREE.Group();
      scene.add(mainGroup);
      cubeGroupRef.current = mainGroup;

      const facesGroup = new THREE.Group();
      const edgesGroup = new THREE.Group();
      const verticesGroup = new THREE.Group();
      const netGroup = new THREE.Group();

      mainGroup.add(facesGroup);
      mainGroup.add(edgesGroup);
      mainGroup.add(verticesGroup);
      mainGroup.add(netGroup);

      facesGroupRef.current = facesGroup;
      edgesGroupRef.current = edgesGroup;
      verticesGroupRef.current = verticesGroup;
      netGroupRef.current = netGroup;

      // Animation Loop
      const animate = () => {
        animationFrameRef.current = requestAnimationFrame(animate);

        if (rotationSpeed > 0 && mainGroup && !isNetUnfolded) {
          mainGroup.rotation.y += rotationSpeed * 0.01;
        }

        const targetProgress = isNetUnfolded ? 1 : 0;
        unfoldProgressRef.current += (targetProgress - unfoldProgressRef.current) * 0.08;

        updateNetUnfold(unfoldProgressRef.current, sideLength);

        if (controls) controls.update();
        renderer.render(scene, camera);
      };

      animate();

      const handleResize = () => {
        if (!container || !rendererRef.current) return;
        const w = container.clientWidth || 500;
        const h = container.clientHeight || 380;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        rendererRef.current.setSize(w, h);
      };

      window.addEventListener('resize', handleResize);

      return () => {
        window.removeEventListener('resize', handleResize);
        if (animationFrameRef.current) {
          cancelAnimationFrame(animationFrameRef.current);
        }
        if (rendererRef.current && rendererRef.current.domElement) {
          rendererRef.current.dispose();
        }
      };
    } catch (error) {
      console.error('WebGL/Three.js render error:', error);
      setHasWebGLError(true);
    }
  }, []);

  // Update Geometry & Highlights
  useEffect(() => {
    if (!cubeGroupRef.current || hasWebGLError) return;

    try {
      const scaleFactor = Math.max(0.8, Math.min(sideLength * 0.45, 4.5));
      const half = scaleFactor / 2;

      while (facesGroupRef.current.children.length > 0) {
        facesGroupRef.current.remove(facesGroupRef.current.children[0]);
      }
      while (edgesGroupRef.current.children.length > 0) {
        edgesGroupRef.current.remove(edgesGroupRef.current.children[0]);
      }
      while (verticesGroupRef.current.children.length > 0) {
        verticesGroupRef.current.remove(verticesGroupRef.current.children[0]);
      }
      while (netGroupRef.current.children.length > 0) {
        netGroupRef.current.remove(netGroupRef.current.children[0]);
      }

      faceMeshesRef.current = [];

      // 1. Core Cube Mesh
      const cubeGeo = new THREE.BoxGeometry(scaleFactor, scaleFactor, scaleFactor);
      const faceColors = [0x3b82f6, 0xef4444, 0x10b981, 0xf59e0b, 0x8b5cf6, 0xec4899];

      const materials = faceColors.map((color) =>
        new THREE.MeshStandardMaterial({
          color: color,
          metalness: 0.2,
          roughness: 0.3,
          transparent: true,
          opacity: isNetUnfolded ? 0 : 0.88,
          side: THREE.DoubleSide
        })
      );

      const cubeMesh = new THREE.Mesh(cubeGeo, materials);
      cubeMesh.castShadow = true;
      cubeMesh.receiveShadow = true;
      facesGroupRef.current.add(cubeMesh);

      const wireGeo = new THREE.EdgesGeometry(cubeGeo);
      const wireMat = new THREE.LineBasicMaterial({
        color: 0xffffff,
        linewidth: 2,
        transparent: true,
        opacity: isNetUnfolded ? 0.2 : 0.9
      });
      const wireframe = new THREE.LineSegments(wireGeo, wireMat);
      facesGroupRef.current.add(wireframe);

      // 2. Faces Highlight
      if (showFaces && !isNetUnfolded) {
        const faceNormals = [
          { dir: new THREE.Vector3(0, 0, 1), num: '1 (Front)', color: 0x60a5fa },
          { dir: new THREE.Vector3(0, 0, -1), num: '2 (Back)', color: 0xf87171 },
          { dir: new THREE.Vector3(0, 1, 0), num: '3 (Top)', color: 0x34d399 },
          { dir: new THREE.Vector3(0, -1, 0), num: '4 (Bottom)', color: 0xfbbf24 },
          { dir: new THREE.Vector3(1, 0, 0), num: '5 (Right)', color: 0xa78bfa },
          { dir: new THREE.Vector3(-1, 0, 0), num: '6 (Left)', color: 0xf472b6 }
        ];

        faceNormals.forEach((fn) => {
          const planeGeo = new THREE.PlaneGeometry(scaleFactor * 0.95, scaleFactor * 0.95);
          const planeMat = new THREE.MeshStandardMaterial({
            color: fn.color,
            transparent: true,
            opacity: 0.9,
            side: THREE.DoubleSide,
            emissive: fn.color,
            emissiveIntensity: 0.3
          });
          const planeMesh = new THREE.Mesh(planeGeo, planeMat);
          planeMesh.position.copy(fn.dir.clone().multiplyScalar(half + 0.02));
          planeMesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), fn.dir);
          facesGroupRef.current.add(planeMesh);
        });
      }

      // 3. Edges Highlight
      if (showEdges) {
        const edgeRadius = Math.max(0.06, scaleFactor * 0.035);
        const edgeMat = new THREE.MeshStandardMaterial({
          color: 0x38bdf8,
          emissive: 0x0284c7,
          emissiveIntensity: 0.8,
          metalness: 0.8,
          roughness: 0.2
        });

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

        edgesCoords.forEach((e) => {
          const p1 = new THREE.Vector3(...e.start);
          const p2 = new THREE.Vector3(...e.end);
          const distance = p1.distanceTo(p2);
          const cylGeo = new THREE.CylinderGeometry(edgeRadius, edgeRadius, distance, 16);
          const cylMesh = new THREE.Mesh(cylGeo, edgeMat);

          const midpoint = p1.clone().add(p2).multiplyScalar(0.5);
          cylMesh.position.copy(midpoint);

          // Orient default Y-axis cylinder (0,1,0) directly to edge direction
          const dir = p2.clone().sub(p1).normalize();
          cylMesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);

          edgesGroupRef.current.add(cylMesh);
        });
      }

      // 4. Vertices Highlight
      if (showVertices) {
        const vertexRadius = Math.max(0.12, scaleFactor * 0.07);
        const vertexMat = new THREE.MeshStandardMaterial({
          color: 0xef4444,
          emissive: 0xd97706,
          emissiveIntensity: 0.9,
          metalness: 0.5,
          roughness: 0.1
        });

        const corners = [
          [-half, -half, -half],
          [-half, -half, half],
          [-half, half, -half],
          [-half, half, half],
          [half, -half, -half],
          [half, -half, half],
          [half, half, -half],
          [half, half, half]
        ];

        corners.forEach((c) => {
          const sphereGeo = new THREE.SphereGeometry(vertexRadius, 16, 16);
          const sphereMesh = new THREE.Mesh(sphereGeo, vertexMat);
          sphereMesh.position.set(...c);
          verticesGroupRef.current.add(sphereMesh);
        });
      }

      // 5. Net Unfolding Setup
      const netColors = [0x3b82f6, 0xef4444, 0x10b981, 0xf59e0b, 0x8b5cf6, 0xec4899];
      const faceNames = ['Base', 'Front', 'Back', 'Left', 'Right', 'Top'];

      const faceMeshes = [];
      for (let i = 0; i < 6; i++) {
        const pGeo = new THREE.PlaneGeometry(scaleFactor, scaleFactor);
        const pMat = new THREE.MeshStandardMaterial({
          color: netColors[i],
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.9,
          metalness: 0.2,
          roughness: 0.3
        });
        const pMesh = new THREE.Mesh(pGeo, pMat);
        pMesh.castShadow = true;

        const edges = new THREE.EdgesGeometry(pGeo);
        const lineMat = new THREE.LineBasicMaterial({ color: 0xffffff, linewidth: 2 });
        const lineSeg = new THREE.LineSegments(edges, lineMat);
        pMesh.add(lineSeg);

        const hingeGroup = new THREE.Group();
        hingeGroup.add(pMesh);
        netGroupRef.current.add(hingeGroup);

        faceMeshes.push({ mesh: pMesh, hinge: hingeGroup, id: i, name: faceNames[i] });
      }

      faceMeshesRef.current = faceMeshes;
    } catch (err) {
      console.error('Error updating Three.js geometry:', err);
    }

  }, [sideLength, showFaces, showEdges, showVertices, isNetUnfolded, hasWebGLError]);

  const updateNetUnfold = (progress, sLength) => {
    if (!netGroupRef.current || faceMeshesRef.current.length < 6) return;

    const scaleFactor = Math.max(0.8, Math.min(sLength * 0.45, 4.5));
    const half = scaleFactor / 2;
    const meshes = faceMeshesRef.current;

    netGroupRef.current.visible = progress > 0.01;
    if (facesGroupRef.current) {
      facesGroupRef.current.visible = progress < 0.99;
    }

    const angle = progress * (Math.PI / 2);

    meshes[0].hinge.position.set(0, -half, 0);
    meshes[0].mesh.rotation.x = -Math.PI / 2;
    meshes[0].mesh.position.set(0, 0, 0);

    meshes[1].hinge.position.set(0, -half, half);
    meshes[1].hinge.rotation.x = angle;
    meshes[1].mesh.position.set(0, half, 0);
    meshes[1].mesh.rotation.x = 0;

    meshes[2].hinge.position.set(0, -half, -half);
    meshes[2].hinge.rotation.x = -angle;
    meshes[2].mesh.position.set(0, half, 0);
    meshes[2].mesh.rotation.x = 0;

    meshes[3].hinge.position.set(-half, -half, 0);
    meshes[3].hinge.rotation.z = angle;
    meshes[3].mesh.position.set(0, half, 0);
    meshes[3].mesh.rotation.y = Math.PI / 2;

    meshes[4].hinge.position.set(half, -half, 0);
    meshes[4].hinge.rotation.z = -angle;
    meshes[4].mesh.position.set(0, half, 0);
    meshes[4].mesh.rotation.y = Math.PI / 2;

    const backHingeZ = -half - Math.sin(angle) * scaleFactor;
    const backHingeY = -half + Math.cos(angle) * scaleFactor;
    meshes[5].hinge.position.set(0, backHingeY, backHingeZ);
    meshes[5].hinge.rotation.x = -angle * 2;
    meshes[5].mesh.position.set(0, half, 0);
    meshes[5].mesh.rotation.x = 0;
  };

  // Render 2D Fallback if WebGL fails
  if (hasWebGLError) {
    return (
      <div className="cube-canvas-wrapper" style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: 'rgba(0,0,0,0.3)', borderRadius: '16px', padding: '20px', textAlign: 'center' }}>
        <div style={{ fontSize: '3rem', marginBottom: '8px' }}>🧊</div>
        <h3 style={{ color: '#ffc107', fontFamily: 'Fredoka, sans-serif', margin: '0 0 6px 0' }}>
          Interactive Cube Diagram ({sideLength} cm)
        </h3>
        <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.88rem' }}>
          Side length $s = {sideLength}\text{ cm}$, Surface Area = ${6 * sideLength * sideLength}\text{ cm}^2$, Volume = ${Math.pow(sideLength, 3)}\text{ cm}^3$
        </p>
      </div>
    );
  }

  return (
    <div className="cube-canvas-wrapper" style={{ width: '100%', height: '100%', position: 'relative' }}>
      <div
        ref={containerRef}
        className="cube-canvas-container"
        style={{ width: '100%', height: '100%', minHeight: '380px', borderRadius: '16px', overflow: 'hidden' }}
      />

      <div
        style={{
          position: 'absolute',
          bottom: '12px',
          left: '12px',
          background: 'rgba(0, 0, 0, 0.55)',
          backdropFilter: 'blur(8px)',
          color: 'rgba(255, 255, 255, 0.9)',
          padding: '6px 14px',
          borderRadius: '20px',
          fontSize: '0.8rem',
          pointerEvents: 'none',
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          fontWeight: 600,
          border: '1px solid rgba(255, 255, 255, 0.15)'
        }}
      >
        <span>🔄 Drag to Rotate</span>
        <span>•</span>
        <span>🔍 Scroll to Zoom</span>
      </div>

      {isNetUnfolded && (
        <div
          style={{
            position: 'absolute',
            top: '12px',
            right: '12px',
            background: 'rgba(16, 185, 129, 0.9)',
            color: '#ffffff',
            padding: '6px 14px',
            borderRadius: '20px',
            fontSize: '0.85rem',
            fontWeight: 800,
            boxShadow: '0 4px 12px rgba(16, 185, 129, 0.4)',
            animation: 'pulse 2s infinite'
          }}
        >
          📄 2D Net Unfolded (6 Equal Squares)
        </div>
      )}
    </div>
  );
}
