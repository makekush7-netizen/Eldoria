import { useEffect, useRef } from 'react';

const RUNES = ['✦', '✧', '◈', '⟡', '⋆', '✵', '❋', '⊹'];

export default function MagicParticles({ count = 55 }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let animId;
    let W = window.innerWidth;
    let H = window.innerHeight;

    canvas.width = W;
    canvas.height = H;

    // Build particles
    const particles = Array.from({ length: count }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      r: 0.5 + Math.random() * 1.8,          // radius for dot particles
      vx: (Math.random() - 0.5) * 0.35,
      vy: -0.15 - Math.random() * 0.4,
      alpha: 0.3 + Math.random() * 0.7,
      alphaDir: Math.random() > 0.5 ? 1 : -1,
      alphaSpeed: 0.004 + Math.random() * 0.008,
      hue: [260, 180, 210, 45][Math.floor(Math.random() * 4)], // lavender/cyan/blue/gold
      isRune: Math.random() < 0.22,
      rune: RUNES[Math.floor(Math.random() * RUNES.length)],
      fontSize: 10 + Math.random() * 10,
      rotation: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 0.015,
      twinklePhase: Math.random() * Math.PI * 2,
    }));

    const resize = () => {
      W = window.innerWidth;
      H = window.innerHeight;
      canvas.width = W;
      canvas.height = H;
    };
    window.addEventListener('resize', resize);

    let frame = 0;
    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      frame++;

      particles.forEach((p) => {
        // Drift
        p.x += p.vx;
        p.y += p.vy;
        p.rotation += p.rotSpeed;

        // Twinkle
        p.twinklePhase += 0.04;
        const twinkle = 0.5 + 0.5 * Math.sin(p.twinklePhase);
        const finalAlpha = p.alpha * twinkle;

        // Wrap around
        if (p.y < -20) { p.y = H + 20; p.x = Math.random() * W; }
        if (p.x < -20) { p.x = W + 20; }
        if (p.x > W + 20) { p.x = -20; }

        ctx.save();
        ctx.globalAlpha = Math.max(0, Math.min(1, finalAlpha));

        if (p.isRune) {
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rotation);
          ctx.font = `${p.fontSize}px serif`;
          ctx.fillStyle = `hsl(${p.hue}, 80%, 75%)`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          // soft glow
          ctx.shadowColor = `hsl(${p.hue}, 90%, 70%)`;
          ctx.shadowBlur = 8;
          ctx.fillText(p.rune, 0, 0);
        } else {
          // Glowing dot
          const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 4);
          grad.addColorStop(0, `hsla(${p.hue}, 90%, 85%, 1)`);
          grad.addColorStop(0.5, `hsla(${p.hue}, 80%, 70%, 0.4)`);
          grad.addColorStop(1, `hsla(${p.hue}, 70%, 60%, 0)`);
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r * 4, 0, Math.PI * 2);
          ctx.fillStyle = grad;
          ctx.fill();

          // Core bright dot
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fillStyle = `hsl(${p.hue}, 100%, 92%)`;
          ctx.shadowColor = `hsl(${p.hue}, 90%, 70%)`;
          ctx.shadowBlur = 6;
          ctx.fill();
        }

        ctx.restore();
      });

      animId = requestAnimationFrame(draw);
    };

    draw();
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, [count]);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 z-0"
      style={{ opacity: 0.85 }}
    />
  );
}
