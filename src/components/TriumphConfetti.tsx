import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  color: string;
  size: number;
  rotation: number;
  rotationSpeed: number;
  opacity: number;
}

const CONFETTI_COLORS = [
  '#EE0033', // Viettel Red
  '#6366F1', // Indigo
  '#F59E0B', // Amber/Gold
  '#10B981', // Emerald
  '#EC4899', // Pink
];

export default function TriumphConfetti() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const particles: Particle[] = [];

    // Helper to spawn a single particle
    const spawnParticle = (side: 'left' | 'right') => {
      const isLeft = side === 'left';
      particles.push({
        x: isLeft ? 0 : width,
        y: height - 50,
        vx: (isLeft ? 1 : -1) * (Math.random() * 8 + 6),
        vy: - (Math.random() * 12 + 10),
        color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
        size: Math.random() * 8 + 6,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.15,
        opacity: 1,
      });
    };

    // Initial bursts
    for (let i = 0; i < 60; i++) {
      spawnParticle('left');
      spawnParticle('right');
    }

    // Spawn more gradually
    const spawnInterval = setInterval(() => {
      if (particles.length < 250) {
        spawnParticle('left');
        spawnParticle('right');
      }
    }, 120);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      particles.forEach((p, idx) => {
        // Apply physics
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.28; // Gravity
        p.vx *= 0.98; // Friction
        p.rotation += p.rotationSpeed;

        // Fade out as it falls
        if (p.vy > 0) {
          p.opacity -= 0.008;
        }

        // Draw particle
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = Math.max(0, p.opacity);
        
        // Render rectangular confetti ribbon
        ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
        ctx.restore();

        // Remove dead particles
        if (p.opacity <= 0 || p.y > height + 20 || p.x < -20 || p.x > width + 20) {
          particles.splice(idx, 1);
        }
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      clearInterval(spawnInterval);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-50 block w-full h-full"
    />
  );
}
