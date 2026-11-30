import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * KINETIX — Studio-Lit Architectural Gyroscope
 * Smooth brushed-beige & satin-charcoal gimbal rings orbiting a
 * faceted metallic monolith core with damped mouse-tracking.
 */
export const KineticOrb: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const W = mount.clientWidth || 460;
    const H = mount.clientHeight || 460;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, W / H, 0.1, 100);
    camera.position.set(0, 0, 6.2);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(W, H);
    renderer.setClearColor(0x000000, 0);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    mount.appendChild(renderer.domElement);

    // ── Studio Lighting ──────────────────────────────────────────
    const ambient = new THREE.AmbientLight(0xddd0c8, 0.65);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xfff5ee, 2.4);
    keyLight.position.set(4, 5, 5);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xddd0c8, 1.1);
    fillLight.position.set(-5, -2, 3);
    scene.add(fillLight);

    const rimLight = new THREE.PointLight(0xffffff, 3.0, 14);
    rimLight.position.set(0, 3.5, -3);
    scene.add(rimLight);

    // ── Materials ────────────────────────────────────────────────
    const beigeMetal = new THREE.MeshStandardMaterial({
      color: 0xddd0c8,
      metalness: 0.65,
      roughness: 0.22,
    });

    const darkMetal = new THREE.MeshStandardMaterial({
      color: 0x222222,
      metalness: 0.85,
      roughness: 0.2,
    });

    const coreMat = new THREE.MeshStandardMaterial({
      color: 0xddd0c8,
      metalness: 0.9,
      roughness: 0.14,
      flatShading: true,
    });

    const innerGlowMat = new THREE.MeshStandardMaterial({
      color: 0xeae0da,
      emissive: 0xddd0c8,
      emissiveIntensity: 0.35,
      roughness: 0.3,
      metalness: 0.2,
    });

    // ── Root Group (for damped mouse tilt) ───────────────────────
    const root = new THREE.Group();
    scene.add(root);

    // 1. Faceted Central Monolith Core
    const coreGeo = new THREE.OctahedronGeometry(0.72, 1);
    const core = new THREE.Mesh(coreGeo, coreMat);
    root.add(core);

    const innerSphereGeo = new THREE.SphereGeometry(0.38, 32, 32);
    const innerSphere = new THREE.Mesh(innerSphereGeo, innerGlowMat);
    root.add(innerSphere);

    // 2. Three Precision Machined Gimbal Rings
    const ring1Group = new THREE.Group();
    const ring1Geo = new THREE.TorusGeometry(1.25, 0.045, 32, 128);
    const ring1 = new THREE.Mesh(ring1Geo, beigeMetal);
    ring1Group.add(ring1);

    // Satellite nodes on Ring 1
    const satGeo = new THREE.SphereGeometry(0.085, 24, 24);
    const sat1a = new THREE.Mesh(satGeo, darkMetal);
    sat1a.position.set(1.25, 0, 0);
    const sat1b = new THREE.Mesh(satGeo, darkMetal);
    sat1b.position.set(-1.25, 0, 0);
    ring1Group.add(sat1a, sat1b);
    ring1Group.rotation.set(Math.PI / 3, Math.PI / 6, 0);
    root.add(ring1Group);

    const ring2Group = new THREE.Group();
    const ring2Geo = new THREE.TorusGeometry(1.62, 0.032, 32, 128);
    const ring2 = new THREE.Mesh(ring2Geo, darkMetal);
    ring2Group.add(ring2);

    const sat2a = new THREE.Mesh(satGeo, beigeMetal);
    sat2a.position.set(0, 1.62, 0);
    const sat2b = new THREE.Mesh(satGeo, beigeMetal);
    sat2b.position.set(0, -1.62, 0);
    ring2Group.add(sat2a, sat2b);
    ring2Group.rotation.set(-Math.PI / 4, Math.PI / 4, 0);
    root.add(ring2Group);

    const ring3Group = new THREE.Group();
    const ring3Geo = new THREE.TorusGeometry(1.98, 0.022, 24, 128);
    const ring3 = new THREE.Mesh(ring3Geo, beigeMetal);
    ring3Group.add(ring3);

    const sat3a = new THREE.Mesh(new THREE.SphereGeometry(0.065, 20, 20), beigeMetal);
    sat3a.position.set(1.98, 0, 0);
    ring3Group.add(sat3a);
    ring3Group.rotation.set(Math.PI / 6, -Math.PI / 3, 0);
    root.add(ring3Group);

    // ── Mouse Tracking with Smooth Damping ───────────────────────
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    const onMouseMove = (e: MouseEvent) => {
      const rect = mount.getBoundingClientRect();
      targetX = ((e.clientX - rect.left) / rect.width - 0.5) * 0.8;
      targetY = ((e.clientY - rect.top) / rect.height - 0.5) * 0.8;
    };
    window.addEventListener('mousemove', onMouseMove);

    const onResize = () => {
      const nw = mount.clientWidth;
      const nh = mount.clientHeight;
      if (!nw || !nh) return;
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh);
    };
    window.addEventListener('resize', onResize);

    // ── Animation Loop ───────────────────────────────────────────
    const clock = new THREE.Clock();
    let raf: number;

    const animate = () => {
      raf = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      // Smooth lerp toward mouse
      currentX += (targetX - currentX) * 0.05;
      currentY += (targetY - currentY) * 0.05;
      root.rotation.y = currentX;
      root.rotation.x = currentY;

      // Core rotation & gentle float
      core.rotation.y = t * 0.35;
      core.rotation.x = Math.sin(t * 0.5) * 0.25;
      root.position.y = Math.sin(t * 1.1) * 0.08;

      // Independent gimbal rotations
      ring1Group.rotation.z = t * 0.32;
      ring1Group.rotation.x = Math.PI / 3 + Math.sin(t * 0.4) * 0.15;

      ring2Group.rotation.y = -t * 0.24;
      ring2Group.rotation.z = Math.cos(t * 0.35) * 0.2;

      ring3Group.rotation.x = Math.PI / 6 + t * 0.18;
      ring3Group.rotation.y = -Math.PI / 3 + Math.sin(t * 0.25) * 0.15;

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
      if (mount.contains(renderer.domElement)) mount.removeChild(renderer.domElement);
      [coreGeo, innerSphereGeo, ring1Geo, ring2Geo, ring3Geo, satGeo].forEach((g) => g.dispose());
      [beigeMetal, darkMetal, coreMat, innerGlowMat].forEach((m) => m.dispose());
    };
  }, []);

  return <div ref={mountRef} style={{ width: '100%', height: '100%', minHeight: '360px' }} />;
};
