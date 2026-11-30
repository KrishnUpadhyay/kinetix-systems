import React, { useRef, useEffect } from 'react';

export const KineticHeroCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || window.innerWidth);
    let height = (canvas.height = canvas.parentElement?.clientHeight || window.innerHeight);

    // Target and current rotation angles with damping for buttery smooth motion
    let targetRotX = 0.35;
    let targetRotY = 0.45;
    let rotX = targetRotX;
    let rotY = targetRotY;
    let rotZ = 0;
    let scrollSpeed = 0;

    // Handle mouse movement for subtle 3D parallax tilt
    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const mouseX = (e.clientX - rect.left) / width - 0.5;
      const mouseY = (e.clientY - rect.top) / height - 0.5;
      targetRotY = mouseX * 1.4;
      targetRotX = -mouseY * 1.4;
    };

    // Handle scroll for kinetic acceleration
    const handleScroll = () => {
      scrollSpeed = window.scrollY * 0.001;
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('scroll', handleScroll, { passive: true });

    const handleResize = () => {
      if (!canvas || !canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = canvas.parentElement.clientHeight;
    };
    window.addEventListener('resize', handleResize);

    // 3D Vertices for a custom kinetic polyhedral structure (Connected Momentum Lattice)
    const baseVertices = [
      // Outer diamond bounds
      { x: 0, y: -160, z: 0 },
      { x: 0, y: 160, z: 0 },
      { x: -140, y: 0, z: -140 },
      { x: 140, y: 0, z: -140 },
      { x: 140, y: 0, z: 140 },
      { x: -140, y: 0, z: 140 },
      // Inner core cage
      { x: -65, y: -65, z: -65 },
      { x: 65, y: -65, z: -65 },
      { x: 65, y: -65, z: 65 },
      { x: -65, y: -65, z: 65 },
      { x: -65, y: 65, z: -65 },
      { x: 65, y: 65, z: -65 },
      { x: 65, y: 65, z: 65 },
      { x: -65, y: 65, z: 65 },
    ];

    // Edges connecting the kinetic vertices
    const edges = [
      // Outer octahedron struts
      [0, 2], [0, 3], [0, 4], [0, 5],
      [1, 2], [1, 3], [1, 4], [1, 5],
      [2, 3], [3, 4], [4, 5], [5, 2],
      // Inner cube edges
      [6, 7], [7, 8], [8, 9], [9, 6],
      [10, 11], [11, 12], [12, 13], [13, 10],
      [6, 10], [7, 11], [8, 12], [9, 13],
      // Cross-connection tension vectors
      [0, 6], [0, 8], [1, 10], [1, 12],
      [2, 9], [3, 7], [4, 8], [5, 6],
    ];

    // Data pulse particles travelling along edges
    const particles = Array.from({ length: 18 }, () => ({
      edgeIndex: Math.floor(Math.random() * edges.length),
      progress: Math.random(),
      speed: 0.006 + Math.random() * 0.012,
      color: Math.random() > 0.4 ? '#38D9FF' : '#4263FF',
    }));

    // Orbiting kinetic rings
    const ringRadius = 190;
    const ringPointsCount = 36;

    let time = 0;

    const render = () => {
      time += 0.015;

      // Smooth damping interpolation
      rotX += (targetRotX - rotX) * 0.05;
      rotY += (targetRotY - rotY) * 0.05;
      rotZ = time * 0.2 + scrollSpeed;

      ctx.clearRect(0, 0, width, height);

      const centerX = width * 0.5;
      const centerY = height * 0.5;
      const fov = 420;

      // 3D Rotation Matrix helper
      const project = (p: { x: number; y: number; z: number }) => {
        // Rotate around Y
        const cosY = Math.cos(rotY + time * 0.15);
        const sinY = Math.sin(rotY + time * 0.15);
        let x1 = p.x * cosY + p.z * sinY;
        let z1 = -p.x * sinY + p.z * cosY;

        // Rotate around X
        const cosX = Math.cos(rotX);
        const sinX = Math.sin(rotX);
        let y2 = p.y * cosX - z1 * sinX;
        let z2 = p.y * sinX + z1 * cosX;

        // Rotate around Z
        const cosZ = Math.cos(rotZ * 0.3);
        const sinZ = Math.sin(rotZ * 0.3);
        let x3 = x1 * cosZ - y2 * sinZ;
        let y3 = x1 * sinZ + y2 * cosZ;

        // Perspective Projection
        const scale = fov / (fov + z2 + 260);
        return {
          x: centerX + x3 * scale,
          y: centerY + y3 * scale,
          scale,
          z: z2,
        };
      };

      // Draw Orbiting Kinetic Ring
      ctx.beginPath();
      for (let i = 0; i <= ringPointsCount; i++) {
        const theta = (i / ringPointsCount) * Math.PI * 2;
        const rx = Math.cos(theta) * ringRadius;
        const rz = Math.sin(theta) * ringRadius;
        const ry = Math.sin(theta * 2 + time) * 25;
        const proj = project({ x: rx, y: ry, z: rz });
        if (i === 0) ctx.moveTo(proj.x, proj.y);
        else ctx.lineTo(proj.x, proj.y);
      }
      ctx.strokeStyle = 'rgba(56, 217, 255, 0.18)';
      ctx.lineWidth = 1;
      ctx.setLineDash([4, 6]);
      ctx.stroke();
      ctx.setLineDash([]);

      // Project all vertices
      const projected = baseVertices.map((v) => project(v));

      // Draw Edges
      edges.forEach(([i, j], edgeIdx) => {
        const p1 = projected[i];
        const p2 = projected[j];

        // Depth-based opacity
        const avgZ = (p1.z + p2.z) / 2;
        const alpha = Math.max(0.12, Math.min(0.85, (avgZ + 200) / 400));

        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);

        const isOuter = edgeIdx < 12;
        if (isOuter) {
          ctx.strokeStyle = `rgba(56, 217, 255, ${alpha * 0.75})`;
          ctx.lineWidth = 1.35;
        } else {
          ctx.strokeStyle = `rgba(66, 99, 255, ${alpha * 0.5})`;
          ctx.lineWidth = 0.85;
        }
        ctx.stroke();
      });

      // Draw Traveling Momentum Particles
      particles.forEach((pt) => {
        pt.progress += pt.speed;
        if (pt.progress > 1) {
          pt.progress = 0;
          pt.edgeIndex = Math.floor(Math.random() * edges.length);
        }

        const [startIdx, endIdx] = edges[pt.edgeIndex];
        const p1 = projected[startIdx];
        const p2 = projected[endIdx];

        const currX = p1.x + (p2.x - p1.x) * pt.progress;
        const currY = p1.y + (p2.y - p1.y) * pt.progress;

        ctx.beginPath();
        ctx.arc(currX, currY, 2.2, 0, Math.PI * 2);
        ctx.fillStyle = pt.color;
        ctx.shadowColor = pt.color;
        ctx.shadowBlur = 8;
        ctx.fill();
        ctx.shadowBlur = 0; // reset
      });

      // Draw Vertices (Nodes)
      projected.forEach((p, idx) => {
        const isCore = idx >= 6;
        ctx.beginPath();
        ctx.arc(p.x, p.y, isCore ? 3.2 : 4.5, 0, Math.PI * 2);
        ctx.fillStyle = isCore ? '#4263FF' : '#38D9FF';
        ctx.fill();

        // Outer glow on main apex nodes
        if (!isCore) {
          ctx.beginPath();
          ctx.arc(p.x, p.y, 8, 0, Math.PI * 2);
          ctx.strokeStyle = 'rgba(56, 217, 255, 0.3)';
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      <canvas ref={canvasRef} className="w-full h-full opacity-90" />
      
      {/* Architectural Coordinate Overlay HUD */}
      <div className="absolute top-8 right-8 hidden lg:flex flex-col text-right font-mono-tech text-[10px] text-[#8993A8]/70 space-y-1">
        <div>SYS_REF // KIN-CORE-v4.8</div>
        <div className="text-[#38D9FF]/90">LAT 37.7749° N / LON 122.4194° W</div>
        <div>VECTOR STATUS // SYNCHRONIZED</div>
      </div>

      <div className="absolute bottom-8 left-8 hidden lg:flex items-center space-x-3 font-mono-tech text-[10px] text-[#8993A8]/70">
        <span className="w-2 h-2 rounded-full bg-[#38D9FF] animate-pulse"></span>
        <span>MOMENTUM FIELD ACTIVE</span>
        <span className="text-[#38D9FF]">60 FPS // GPU ACCELERATED</span>
      </div>
    </div>
  );
};
