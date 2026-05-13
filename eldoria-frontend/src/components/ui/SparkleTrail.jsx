import { useEffect, useRef } from 'react';

/**
 * SparkleTrail — follows the cursor with a trail of magic sparkles.
 * Rendered on a full-screen canvas overlay.
 */
export default function SparkleTrail() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let W = window.innerWidth;
    let H = window.innerHeight;
    canvas.width = W;
    canvas.height = H;

    const sparks = [];
    let mouse = { x: W / 2, y: H / 2 };
    let animId;

    const onMove = (e) => {
      mouse = { x: e.clientX, y: e.clientY };
      // Emit 2–3 sparkles per move
      for (let i = 0; i < 3; i++) {
        sparks.push({
          x: mouse.x + (Math.random() - 0.5) * 12,
          y: mouse.y + (Math.random() - 0.5) * 12,
          vx: (Math.random() - 0.5) * 1.5,
          vy: -1 - Math.random() * 2,
          r: 1.5 + Math.random() * 2.5,
          alpha: 1,
          decay: 0.025 + Math.random() * 0.03,
          hue: [260, 180, 45, 210][Math.floor(Math.random() * 4)],
        });
      }
    };

    const resize = () => {
      W = window.innerWidth;
      H = window.innerHeight;
      canvas.width = W;
      canvas.height = H;
    };

    window.addEventListener('mousemove', onMove);
    window.addEventListener('resize', resize);

    const draw = () => {
      ctx.clearRect(0, 0, W, H);

      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.x += s.vx;
        s.y += s.vy;
        s.vy += 0.04; // gravity
        s.alpha -= s.decay;

        if (s.alpha <= 0) { sparks.splice(i, 1); continue; }

        ctx.save();
        ctx.globalAlpha = s.alpha;

        // Glow halo
        const grad = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.r * 3.5);
        grad.addColorStop(0, `hsla(${s.hue}, 90%, 85%, 1)`);
        grad.addColorStop(1, `hsla(${s.hue}, 80%, 65%, 0)`);
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r * 3.5, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();

        // Core
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `hsl(${s.hue}, 100%, 92%)`;
        ctx.shadowColor = `hsl(${s.hue}, 90%, 70%)`;
        ctx.shadowBlur = 8;
        ctx.fill();

        ctx.restore();
      }

      animId = requestAnimationFrame(draw);
    };

    draw();
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-[9999]"
    />
  );
}
