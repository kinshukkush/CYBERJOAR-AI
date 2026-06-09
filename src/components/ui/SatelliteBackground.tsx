import { useEffect, useRef, useState } from "react";

interface Tile {
  x: number;
  y: number;
  pulse: number;
  type: "normal" | "highlight";
  hoverIntensity: number;
}

interface Satellite {
  angle: number;
  radius: number;
  speed: number;
  tilt: number;
  trail: { x: number; y: number }[];
  ping: number;
  pingTimer: number;
  glow: number;
  rotation: number;
}

interface GroundNode {
  x: number;
  y: number;
  pulse: number;
  active: boolean;
  intensity: number;
  signalStrength: number;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  opacity: number;
  color: string;
  life: number;
}

interface DataStream {
  x: number;
  y: number;
  targetX: number;
  targetY: number;
  progress: number;
  type: "send" | "receive";
  particles: { x: number; y: number; opacity: number }[];
}

export default function SatelliteBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const coordRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let W = 0,
      H = 0,
      rafId = 0,
      time = 0;

    // --- State ---
    let tiles: Tile[] = [];
    let satellites: Satellite[] = [];
    let nodes: GroundNode[] = [];
    let particles: Particle[] = [];
    let dataStreams: DataStream[] = [];
    let mouse = { x: 0, y: 0 };

    function init(w: number, h: number) {
      W = w;
      H = h;

      tiles = [];
      for (let i = 0; i < 20; i++)
        for (let j = 0; j < 13; j++)
          tiles.push({
            x: i,
            y: j,
            pulse: Math.random() * Math.PI * 2,
            type: Math.random() > 0.85 ? "highlight" : "normal",
            hoverIntensity: 0,
          });

      satellites = Array.from({ length: 8 }, (_, i) => ({
        angle: (i / 8) * Math.PI * 2,
        radius: 120 + Math.random() * 110,
        speed: 0.00025 + Math.random() * 0.00045,
        tilt: (Math.random() - 0.5) * 1.1,
        trail: [],
        ping: 0,
        pingTimer: Math.random() * 250,
        glow: 0,
        rotation: 0,
      }));

      nodes = Array.from({ length: 12 }, (_, i) => ({
        x: 0.08 + (i % 4) * 0.28 + Math.random() * 0.05,
        y: 0.15 + Math.floor(i / 4) * 0.35 + Math.random() * 0.08,
        pulse: Math.random() * Math.PI * 2,
        active: Math.random() > 0.3,
        intensity: Math.random() * 0.5 + 0.3,
        signalStrength: Math.random(),
      }));

      particles = Array.from({ length: 120 }, () => ({
        x: Math.random(),
        y: Math.random(),
        vx: (Math.random() - 0.5) * 0.00025,
        vy: (Math.random() - 0.5) * 0.00025,
        size: Math.random() * 2.5 + 0.3,
        opacity: Math.random() * 0.5 + 0.1,
        color: ["rgba(244,63,94", "rgba(168,85,247", "rgba(59,130,246"][
          Math.floor(Math.random() * 3)
        ],
        life: 1,
      }));
    }

    // --- Enhanced Draw layers ---
    function drawAdvancedBackground() {
      // Deep gradient background
      const grd = ctx.createLinearGradient(0, 0, W, H);
      grd.addColorStop(0, "#0a0e27");
      grd.addColorStop(0.5, "#0f172a");
      grd.addColorStop(1, "#0d1628");
      ctx.fillStyle = grd;
      ctx.fillRect(0, 0, W, H);

      // Radial glow
      const radialGrd = ctx.createRadialGradient(W / 2, H / 2, 0, W / 2, H / 2, W * 0.65);
      radialGrd.addColorStop(0, "rgba(244,63,94,0.08)");
      radialGrd.addColorStop(0.5, "rgba(168,85,247,0.04)");
      radialGrd.addColorStop(1, "rgba(15,23,42,0)");
      ctx.fillStyle = radialGrd;
      ctx.fillRect(0, 0, W, H);
    }

    function drawEnhancedGrid() {
      const tW = W / 20,
        tH = H / 13;
      tiles.forEach((tile) => {
        const x = tile.x * tW,
          y = tile.y * tH;
        const p = Math.sin(time * 0.0012 + tile.pulse) * 0.5 + 0.5;
        const distToMouse = Math.hypot(mouse.x - (x + tW / 2), mouse.y - (y + tH / 2));
        const hoverEffect = Math.max(0, 1 - distToMouse / 200);
        tile.hoverIntensity += (hoverEffect - tile.hoverIntensity) * 0.15;

        if (tile.type === "highlight") {
          // Glow effect
          ctx.fillStyle = `rgba(244,63,94,${0.03 + p * 0.05 + tile.hoverIntensity * 0.08})`;
          ctx.fillRect(x, y, tW, tH);

          // Center dot with animation
          ctx.shadowColor = `rgba(244,63,94,${0.3 + tile.hoverIntensity * 0.4})`;
          ctx.shadowBlur = 8 + tile.hoverIntensity * 12;
          ctx.fillStyle = `rgba(244,63,94,${0.3 + p * 0.4 + tile.hoverIntensity * 0.3})`;
          ctx.fillRect(x + tW / 2 - 2, y + tH / 2 - 2, 4, 4);
          ctx.shadowBlur = 0;
        }

        // Enhanced grid lines
        const gridOpacity = 0.02 + p * 0.015 + tile.hoverIntensity * 0.03;
        ctx.strokeStyle = `rgba(244,63,94,${gridOpacity})`;
        ctx.lineWidth = 0.7;
        ctx.strokeRect(x, y, tW, tH);
      });
    }

    function drawAnimatedContours() {
      for (let i = 0; i < 8; i++) {
        const yOff =
          (i / 8) * H +
          Math.sin(time * 0.0006 + i * 0.5) * 22 +
          Math.cos(time * 0.0004 + i) * 15;
        ctx.beginPath();
        ctx.strokeStyle = `rgba(244,63,94,${0.03 + Math.sin(time * 0.001 + i) * 0.02})`;
        ctx.lineWidth = 1.2;
        ctx.moveTo(0, yOff);
        for (let x = 0; x <= W; x += 30) {
          const y =
            yOff +
            Math.sin(x * 0.012 + time * 0.0008 + i * 1.5) * 16 +
            Math.sin(x * 0.006 + i * 0.9) * 28 +
            Math.cos(x * 0.008 + time * 0.0005) * 8;
          ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
    }

    function drawEnhancedOrbitRings() {
      const cx = W * 0.5,
        cy = H * 0.5;
      satellites.forEach((sat, idx) => {
        // Outer glow ring
        ctx.beginPath();
        ctx.ellipse(
          cx,
          cy,
          sat.radius + 8,
          (sat.radius + 8) * 0.4,
          0,
          0,
          Math.PI * 2
        );
        ctx.strokeStyle = `rgba(244,63,94,${0.03 + Math.sin(time * 0.001 + idx) * 0.015})`;
        ctx.lineWidth = 2;
        ctx.stroke();

        // Main orbit ring
        ctx.beginPath();
        ctx.ellipse(cx, cy, sat.radius, sat.radius * 0.4, 0, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(244,63,94,${0.1 + Math.sin(time * 0.0008 + idx * 0.5) * 0.05})`;
        ctx.lineWidth = 1;
        ctx.setLineDash([3, 7]);
        ctx.stroke();
        ctx.setLineDash([]);

        // Inner glow ring
        ctx.beginPath();
        ctx.ellipse(
          cx,
          cy,
          sat.radius - 6,
          (sat.radius - 6) * 0.4,
          0,
          0,
          Math.PI * 2
        );
        ctx.strokeStyle = `rgba(168,85,247,${0.02 + Math.sin(time * 0.0012 + idx) * 0.015})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      });
    }

    function drawEnhancedParticles() {
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = 1;
        if (p.x > 1) p.x = 0;
        if (p.y < 0) p.y = 1;
        if (p.y > 1) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x * W, p.y * H, p.size, 0, Math.PI * 2);
        ctx.shadowColor = `${p.color},0.4)`;
        ctx.shadowBlur = 6;
        ctx.fillStyle = `${p.color},${p.opacity * 0.4})`;
        ctx.fill();
        ctx.shadowBlur = 0;
      });
    }

    function drawEnhancedNodes(satPositions: { x: number; y: number }[]) {
      nodes.forEach((node, idx) => {
        const x = node.x * W,
          y = node.y * H;
        node.pulse += 0.035;
        const p = Math.sin(node.pulse) * 0.5 + 0.5;
        node.signalStrength = node.active ? Math.sin(time * 0.002 + idx) * 0.3 + 0.6 : 0.2;

        if (node.active) {
          // Outer pulsing rings
          for (let ring = 0; ring < 3; ring++) {
            ctx.beginPath();
            const ringRadius = 8 + p * 12 + ring * 6;
            ctx.arc(x, y, ringRadius, 0, Math.PI * 2);
            ctx.strokeStyle = `rgba(244,63,94,${Math.max(0, 0.15 - ring * 0.05) * p})`;
            ctx.lineWidth = 1.5;
            ctx.stroke();
          }

          // Core glow
          ctx.beginPath();
          ctx.arc(x, y, 7, 0, Math.PI * 2);
          ctx.shadowColor = "rgba(244,63,94,0.6)";
          ctx.shadowBlur = 12;
          ctx.fillStyle = `rgba(244,63,94,${0.6 + p * 0.4})`;
          ctx.fill();
          ctx.shadowBlur = 0;

          // Center point
          ctx.beginPath();
          ctx.arc(x, y, 2.5, 0, Math.PI * 2);
          ctx.fillStyle = "#fff";
          ctx.fill();

          // Enhanced signal lines with gradient effect
          satPositions.forEach((sp, spIdx) => {
            if (Math.random() > 0.996) {
              const dist = Math.hypot(sp.x - x, sp.y - y);
              if (dist < 350) {
                const gradient = ctx.createLinearGradient(x, y, sp.x, sp.y);
                gradient.addColorStop(0, "rgba(244,63,94,0.3)");
                gradient.addColorStop(0.5, "rgba(168,85,247,0.2)");
                gradient.addColorStop(1, "rgba(59,130,246,0.15)");

                ctx.beginPath();
                ctx.strokeStyle = gradient;
                ctx.lineWidth = 1.2;
                ctx.setLineDash([4, 6]);
                ctx.moveTo(x, y);
                ctx.lineTo(sp.x, sp.y);
                ctx.stroke();
                ctx.setLineDash([]);

                // Data packet animation
                if (Math.random() > 0.98) {
                  dataStreams.push({
                    x: x,
                    y: y,
                    targetX: sp.x,
                    targetY: sp.y,
                    progress: 0,
                    type: Math.random() > 0.5 ? "send" : "receive",
                    particles: [],
                  });
                }
              }
            }
          });
        } else {
          // Inactive node
          ctx.beginPath();
          ctx.arc(x, y, 4, 0, Math.PI * 2);
          ctx.fillStyle = "rgba(244,63,94,0.15)";
          ctx.fill();

          ctx.beginPath();
          ctx.arc(x, y, 6, 0, Math.PI * 2);
          ctx.strokeStyle = "rgba(244,63,94,0.08)";
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      });
    }

    function drawDataStreams() {
      dataStreams = dataStreams.filter((stream) => {
        stream.progress += 0.008;

        if (stream.progress < 1) {
          const currentX = stream.x + (stream.targetX - stream.x) * stream.progress;
          const currentY = stream.y + (stream.targetY - stream.y) * stream.progress;

          // Trail particles
          if (Math.random() > 0.4) {
            stream.particles.push({
              x: currentX,
              y: currentY,
              opacity: 0.8,
            });
          }

          // Draw trail
          stream.particles.forEach((p, idx) => {
            p.opacity -= 0.03;
            const size = 1.5 - (idx / stream.particles.length) * 1;
            ctx.beginPath();
            ctx.arc(p.x, p.y, size, 0, Math.PI * 2);
            const color =
              stream.type === "send" ? "rgba(244,63,94" : "rgba(59,130,246";
            ctx.fillStyle = `${color},${p.opacity * 0.5})`;
            ctx.shadowColor = `${color},${p.opacity * 0.6})`;
            ctx.shadowBlur = 8;
            ctx.fill();
            ctx.shadowBlur = 0;
          });

          stream.particles = stream.particles.filter((p) => p.opacity > 0);

          // Main packet
          ctx.beginPath();
          ctx.arc(currentX, currentY, 3, 0, Math.PI * 2);
          const packetColor = stream.type === "send" ? "rgba(244,63,94,1)" : "rgba(59,130,246,1)";
          ctx.shadowColor = packetColor;
          ctx.shadowBlur = 12;
          ctx.fillStyle = packetColor;
          ctx.fill();
          ctx.shadowBlur = 0;

          return true;
        }
        return false;
      });
    }

    function drawEnhancedSatellites(): { x: number; y: number }[] {
      const cx = W * 0.5,
        cy = H * 0.5;
      const positions: { x: number; y: number }[] = [];

      satellites.forEach((sat, idx) => {
        sat.angle += sat.speed;
        sat.rotation += sat.speed * 50;
        sat.pingTimer--;

        if (sat.pingTimer <= 0) {
          sat.ping = 1;
          sat.glow = 1;
          sat.pingTimer = 180 + Math.random() * 220;
        }

        if (sat.ping > 0) sat.ping -= 0.016;
        if (sat.glow > 0) sat.glow -= 0.012;

        const ex = Math.cos(sat.angle) * sat.radius;
        const ey = Math.sin(sat.angle) * sat.radius * 0.4;
        const sx = cx + ex;
        const sy = cy + ey + sat.tilt * ex * 0.35;
        positions.push({ x: sx, y: sy });

        sat.trail.push({ x: sx, y: sy });
        if (sat.trail.length > 55) sat.trail.shift();

        // Enhanced trail with gradient
        for (let i = 1; i < sat.trail.length; i++) {
          const t = i / sat.trail.length;
          const gradient = ctx.createLinearGradient(
            sat.trail[i - 1].x,
            sat.trail[i - 1].y,
            sat.trail[i].x,
            sat.trail[i].y
          );
          gradient.addColorStop(0, `rgba(244,63,94,${t * 0.15})`);
          gradient.addColorStop(1, `rgba(168,85,247,${t * 0.2})`);

          ctx.beginPath();
          ctx.strokeStyle = gradient;
          ctx.lineWidth = t * 2;
          ctx.moveTo(sat.trail[i - 1].x, sat.trail[i - 1].y);
          ctx.lineTo(sat.trail[i].x, sat.trail[i].y);
          ctx.stroke();
        }

        ctx.save();
        ctx.translate(sx, sy);
        ctx.rotate(sat.angle);

        // Enhanced satellite glow
        if (sat.glow > 0) {
          ctx.shadowColor = `rgba(244,63,94,${sat.glow * 0.5})`;
          ctx.shadowBlur = 16 + sat.glow * 8;
          ctx.fillStyle = `rgba(244,63,94,${sat.glow * 0.2})`;
          ctx.beginPath();
          ctx.arc(0, 0, 18, 0, Math.PI * 2);
          ctx.fill();
          ctx.shadowBlur = 0;
        }

        // Solar panels with gradient
        const panelGradient = ctx.createLinearGradient(-13, -2, -13, 2);
        panelGradient.addColorStop(0, "rgba(148,163,184,0.9)");
        panelGradient.addColorStop(1, "rgba(100,116,139,0.7)");
        ctx.fillStyle = panelGradient;
        ctx.fillRect(-14, -2.5, 9, 5);
        ctx.fillRect(5, -2.5, 9, 5);

        // Body with glow
        ctx.shadowColor = "rgba(244,63,94,0.3)";
        ctx.shadowBlur = 8;
        ctx.fillStyle = "rgba(255,255,255,0.95)";
        ctx.fillRect(-4, -3, 8, 6);
        ctx.shadowBlur = 0;

        // Antenna with animation
        ctx.strokeStyle = "rgba(255,255,255,0.7)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(0, -3);
        ctx.lineTo(
          Math.sin(sat.rotation * 0.05) * 2,
          -9 + Math.cos(sat.rotation * 0.05) * 1
        );
        ctx.stroke();

        // Center indicator
        ctx.beginPath();
        ctx.arc(0, 0, 1.5, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(244,63,94,0.8)";
        ctx.fill();

        ctx.restore();

        // Enhanced ping waves
        if (sat.ping > 0) {
          for (let wave = 0; wave < 2; wave++) {
            const r = (1 - sat.ping) * 52 + wave * 12;
            ctx.beginPath();
            ctx.arc(sx, sy, r, 0, Math.PI * 2);
            ctx.strokeStyle = `rgba(244,63,94,${sat.ping * (0.4 - wave * 0.15)})`;
            ctx.lineWidth = 1.5 - wave * 0.5;
            ctx.stroke();
          }
        }

        // Satellite label
        if (idx % 2 === 0) {
          ctx.save();
          ctx.font = 'italic 10px "Space Mono", monospace';
          ctx.fillStyle = `rgba(244,63,94,${0.4 + sat.glow * 0.3})`;
          ctx.textAlign = "center";
          ctx.fillText(`SAT-${String(idx + 1).padStart(2, "0")}`, sx, sy - 20);
          ctx.restore();
        }
      });

      return positions;
    }

    function drawEnhancedHUD() {
      const cx = W * 0.5,
        cy = H * 0.5;

      // Crosshair with glow
      ctx.shadowColor = "rgba(244,63,94,0.4)";
      ctx.shadowBlur = 10;
      ctx.strokeStyle = "rgba(244,63,94,0.25)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(cx - 28, cy);
      ctx.lineTo(cx + 28, cy);
      ctx.moveTo(cx, cy - 28);
      ctx.lineTo(cx, cy + 28);
      ctx.stroke();
      ctx.shadowBlur = 0;

      // Central circle with rotating ring
      ctx.beginPath();
      ctx.arc(cx, cy, 10, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(244,63,94,0.2)";
      ctx.lineWidth = 1;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(cx, cy, 12, time * 0.005, time * 0.005 + Math.PI * 0.5);
      ctx.strokeStyle = "rgba(168,85,247,0.3)";
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Corner HUD elements
      const corners = [
        { x: 40, y: 40, label: "SATELLITES", value: satellites.length },
        { x: W - 40, y: 40, label: "NODES", value: nodes.length },
        {
          x: 40,
          y: H - 40,
          label: "SIGNAL",
          value: Math.round(nodes.filter((n) => n.active).length * 10) + "%",
        },
        {
          x: W - 40,
          y: H - 40,
          label: "UPTIME",
          value: Math.round((time % 36000) / 100) + "H",
        },
      ];

      corners.forEach((corner) => {
        ctx.save();
        ctx.font = 'bold 11px "Space Mono", monospace';
        ctx.fillStyle = "rgba(244,63,94,0.6)";
        ctx.textAlign = corner.x < W / 2 ? "left" : "right";
        ctx.fillText(corner.label, corner.x, corner.y);

        ctx.font = 'bold 14px "Space Mono", monospace';
        ctx.fillStyle = "rgba(244,63,94,1)";
        ctx.fillText(
          String(corner.value),
          corner.x,
          corner.y + 16
        );
        ctx.restore();
      });
    }

    // --- Main loop ---
    function frame() {
      time++;

      drawAdvancedBackground();
      drawEnhancedGrid();
      drawAnimatedContours();
      drawEnhancedOrbitRings();
      drawEnhancedParticles();
      const satPos = drawEnhancedSatellites();
      drawEnhancedNodes(satPos);
      drawDataStreams();
      drawEnhancedHUD();

      if (time % 20 === 0 && coordRef.current) {
        const lat = (28.6139 + Math.sin(time * 0.0002) * 0.005).toFixed(4);
        const lon = (77.209 + Math.cos(time * 0.0003) * 0.005).toFixed(4);
        const alt = Math.round(420 + Math.sin(time * 0.001) * 3);
        const satCount = satellites.filter((s) => s.ping > 0.3).length;
        coordRef.current.innerHTML = `<span style="color: #f43f5e;">LAT:</span> ${lat}° N  <span style="color: #a855f7;">|</span>  <span style="color: #f43f5e;">LON:</span> ${lon}° E  <span style="color: #a855f7;">|</span>  <span style="color: #f43f5e;">ALT:</span> ${alt} KM  <span style="color: #a855f7;">|</span>  <span style="color: #3b82f6;">ACTIVE:</span> ${satCount}`;
      }

      rafId = requestAnimationFrame(frame);
    }

    // --- Resize ---
    function handleResize() {
      const w = window.innerWidth,
        h = window.innerHeight;
      canvas.width = w;
      canvas.height = h;
      init(w, h);
    }

    // --- Mouse tracking ---
    function handleMouseMove(e: MouseEvent) {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      setMousePos({ x: e.clientX, y: e.clientY });
    }

    function handleMouseEnter() {
      setIsHovering(true);
    }

    function handleMouseLeave() {
      setIsHovering(false);
    }

    handleResize();
    frame();
    window.addEventListener("resize", handleResize);
    canvas.addEventListener("mousemove", handleMouseMove);
    canvas.addEventListener("mouseenter", handleMouseEnter);
    canvas.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", handleResize);
      canvas.removeEventListener("mousemove", handleMouseMove);
      canvas.removeEventListener("mouseenter", handleMouseEnter);
      canvas.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        overflow: "hidden",
        zIndex: 0,
        background: "#0a0e27",
      }}
    >
      <canvas
        ref={canvasRef}
        style={{
          display: "block",
          mixBlendMode: "screen",
        }}
      />

      {/* Enhanced corner brackets with animations */}
      {(["tl", "tr", "bl", "br"] as const).map((pos) => (
        <div
          key={pos}
          style={{
            position: "absolute",
            width: 32,
            height: 32,
            opacity: isHovering ? 0.6 : 0.4,
            transition: "opacity 0.3s ease",
            ...(pos.startsWith("t") ? { top: 20 } : { bottom: 20 }),
            ...(pos.endsWith("l") ? { left: 20 } : { right: 20 }),
            borderTop: pos.startsWith("t") ? "2px solid #f43f5e" : undefined,
            borderBottom: pos.startsWith("b") ? "2px solid #f43f5e" : undefined,
            borderLeft: pos.endsWith("l") ? "2px solid #f43f5e" : undefined,
            borderRight: pos.endsWith("r") ? "2px solid #f43f5e" : undefined,
            boxShadow: `inset 0 0 12px rgba(244,63,94,${isHovering ? 0.3 : 0.1})`,
          }}
        />
      ))}

      {/* Animated scan line */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 3,
          background:
            "linear-gradient(90deg,transparent,rgba(244,63,94,0.4),rgba(168,85,247,0.6),rgba(244,63,94,0.4),transparent)",
          animation: "satScan 3.5s linear infinite",
          opacity: 0.4,
          boxShadow: "0 0 20px rgba(244,63,94,0.3)",
        }}
      />

      {/* Gradient lines effect */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background:
            "linear-gradient(0deg, rgba(244,63,94,0.02) 0%, transparent 50%, rgba(168,85,247,0.02) 100%)",
          pointerEvents: "none",
          animation: "gradientShift 8s ease-in-out infinite",
        }}
      />

      {/* Coord display with enhanced styling */}
      <div
        ref={coordRef}
        style={{
          position: "absolute",
          bottom: 20,
          left: 20,
          color: "#f43f5e",
          fontSize: 12,
          fontFamily: '"Space Mono", "Courier New", monospace',
          letterSpacing: "0.12em",
          opacity: 0.85,
          fontWeight: 600,
          textShadow: "0 0 10px rgba(244,63,94,0.3)",
          lineHeight: 1.6,
          padding: "12px 16px",
          border: "1px solid rgba(244,63,94,0.2)",
          borderRadius: "4px",
          background: "rgba(15,23,42,0.4)",
          backdropFilter: "blur(8px)",
          transition: "all 0.3s ease",
        }}
      >
        LAT: 28.6139° N | LON: 77.2090° E | ALT: 420 KM | ACTIVE: 0
      </div>

      {/* Top info panel */}
      <div
        style={{
          position: "absolute",
          top: 20,
          right: 20,
          padding: "12px 20px",
          background: "rgba(15,23,42,0.5)",
          border: "1px solid rgba(168,85,247,0.3)",
          borderRadius: "6px",
          color: "#a855f7",
          fontFamily: '"Space Mono", monospace',
          fontSize: 11,
          opacity: isHovering ? 1 : 0.6,
          transition: "all 0.4s ease",
          backdropFilter: "blur(8px)",
          letterSpacing: "0.1em",
          textShadow: "0 0 8px rgba(168,85,247,0.2)",
        }}
      >
        <div style={{ marginBottom: "6px" }}>SYSTEM STATUS</div>
        <div style={{ fontSize: 10, opacity: 0.7 }}>🟢 OPERATIONAL</div>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Mono:wght@400;700&display=swap');

        @keyframes satScan {
          0% {
            top: 0;
          }
          100% {
            top: 100%;
          }
        }

        @keyframes gradientShift {
          0%, 100% {
            opacity: 0.02;
          }
          50% {
            opacity: 0.05;
          }
        }

        @keyframes glitch {
          0% {
            transform: translate(0);
          }
          20% {
            transform: translate(-2px, 2px);
          }
          40% {
            transform: translate(-2px, -2px);
          }
          60% {
            transform: translate(2px, 2px);
          }
          80% {
            transform: translate(2px, -2px);
          }
          100% {
            transform: translate(0);
          }
        }

        @keyframes pulse-glow {
          0%, 100% {
            box-shadow: 0 0 5px rgba(244, 63, 94, 0.3);
          }
          50% {
            box-shadow: 0 0 20px rgba(244, 63, 94, 0.6);
          }
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-5px);
          }
        }

        canvas {
          transition: filter 0.3s ease;
        }

        canvas:hover {
          filter: brightness(1.05) contrast(1.1);
        }
      `}</style>
    </div>
  );
}