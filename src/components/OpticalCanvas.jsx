import { useEffect, useRef } from "react";

export default function OpticalCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let animationFrameId;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    // Mouse coordinates
    let mouse = { x: width * 0.5, y: height * 0.35, targetX: width * 0.5, targetY: height * 0.35 };

    const handleMouseMove = (e) => {
      mouse.targetX = e.clientX;
      mouse.targetY = e.clientY;
    };
    window.addEventListener("mousemove", handleMouseMove);

    // Particles simulating light caustics and lens photons
    const particleCount = 30;
    const particles = [];
    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 2.2 + 1,
        speedX: (Math.random() - 0.5) * 0.4,
        speedY: (Math.random() - 0.5) * 0.4,
        alpha: Math.random() * 0.45 + 0.15,
        hue: Math.random() > 0.6 ? 42 : 195, // Amber or Cyan
      });
    }

    let time = 0;

    const render = () => {
      time += 0.01;
      // Smooth mouse follow
      mouse.x += (mouse.targetX - mouse.x) * 0.05;
      mouse.y += (mouse.targetY - mouse.y) * 0.05;

      ctx.clearRect(0, 0, width, height);

      const isLight = document.documentElement.getAttribute("data-theme") === "light";

      // Draw subtle optical caustic glow around mouse
      const gradient = ctx.createRadialGradient(
        mouse.x,
        mouse.y,
        10,
        mouse.x,
        mouse.y,
        width > 768 ? 400 : 220
      );

      if (isLight) {
        gradient.addColorStop(0, "rgba(6, 182, 212, 0.06)");
        gradient.addColorStop(0.35, "rgba(245, 158, 11, 0.03)");
        gradient.addColorStop(1, "rgba(255, 255, 255, 0)");
      } else {
        gradient.addColorStop(0, "rgba(6, 182, 212, 0.12)");
        gradient.addColorStop(0.3, "rgba(245, 158, 11, 0.06)");
        gradient.addColorStop(0.7, "rgba(147, 51, 234, 0.03)");
        gradient.addColorStop(1, "rgba(7, 10, 18, 0)");
      }

      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);

      // Draw floating optical refraction rings
      ctx.save();
      ctx.strokeStyle = isLight ? "rgba(6, 182, 212, 0.05)" : "rgba(56, 189, 248, 0.04)";
      ctx.lineWidth = 1;
      const ringCount = 2;
      for (let r = 1; r <= ringCount; r++) {
        const rad = (r * 180 + Math.sin(time + r) * 20) % (Math.max(width, height) * 0.6);
        ctx.beginPath();
        ctx.arc(mouse.x, mouse.y, rad, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.restore();

      // Render photons
      particles.forEach((p) => {
        p.x += p.speedX;
        p.y += p.speedY;

        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        // Subtle pull towards lens focus (mouse)
        const dx = mouse.x - p.x;
        const dy = mouse.y - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 200 && dist > 20) {
          p.x += (dx / dist) * 0.3;
          p.y += (dy / dist) * 0.3;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        if (isLight) {
          ctx.fillStyle = `hsla(${p.hue}, 85%, 45%, ${p.alpha * 0.35})`;
        } else {
          ctx.fillStyle = `hsla(${p.hue}, 90%, 65%, ${p.alpha})`;
          ctx.shadowBlur = 10;
          ctx.shadowColor = `hsla(${p.hue}, 90%, 65%, 0.8)`;
        }
        ctx.fill();
        ctx.shadowBlur = 0;
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        zIndex: 0
      }}
      aria-hidden="true"
    />
  );
}
