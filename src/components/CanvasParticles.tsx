import React, { useEffect, useRef } from 'react';

type ParticleMode = 'petals' | 'fog' | 'fireflies' | 'stars' | 'all';

interface CanvasParticlesProps {
  mode: ParticleMode;
  densityModifier?: number; // 0.1 to 2.0 to customize performance/visuals
}

export const CanvasParticles: React.FC<CanvasParticlesProps> = ({
  mode,
  densityModifier = 1,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mouseRef = useRef({ x: -1000, y: -1000 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Particle classes/definitions
    // 1. Petals
    interface Petal {
      x: number;
      y: number;
      size: number;
      speedX: number;
      speedY: number;
      angle: number;
      spin: number;
      opacity: number;
      color: string;
    }

    // 2. Fog
    interface FogBlob {
      x: number;
      y: number;
      radius: number;
      vx: number;
      opacity: number;
    }

    // 3. Fireflies
    interface Firefly {
      x: number;
      y: number;
      size: number;
      vx: number;
      vy: number;
      angle: number;
      angleSpeed: number;
      pulse: number;
      pulseSpeed: number;
      glowColor: string;
    }

    // 4. Stars
    interface Star {
      x: number;
      y: number;
      size: number;
      alpha: number;
      twinkleSpeed: number;
    }

    interface ShootingStar {
      x: number;
      y: number;
      len: number;
      speed: number;
      dx: number;
      dy: number;
      active: boolean;
      delay: number;
    }

    // Particle Arrays
    let petals: Petal[] = [];
    let fogBlobs: FogBlob[] = [];
    let fireflies: Firefly[] = [];
    let stars: Star[] = [];
    let shootingStar: ShootingStar = {
      x: 0,
      y: 0,
      len: 0,
      speed: 0,
      dx: 0,
      dy: 0,
      active: false,
      delay: 100,
    };

    // Helper functions
    const initPetals = (count: number) => {
      petals = [];
      const petalColors = [
        'rgba(255, 182, 193, 0.7)', // Pink
        'rgba(255, 192, 203, 0.6)', // Light Pink
        'rgba(219, 112, 147, 0.5)', // Pale Violet Red
        'rgba(255, 240, 245, 0.8)', // Lavender Blush
      ];
      for (let i = 0; i < count; i++) {
        petals.push({
          x: Math.random() * width,
          y: Math.random() * height - height,
          size: Math.random() * 8 + 6,
          speedX: Math.random() * 1.5 - 0.5,
          speedY: Math.random() * 1.5 + 1.0,
          angle: Math.random() * Math.PI * 2,
          spin: Math.random() * 0.02 - 0.01,
          opacity: Math.random() * 0.5 + 0.3,
          color: petalColors[Math.floor(Math.random() * petalColors.length)],
        });
      }
    };

    const initFog = (count: number) => {
      fogBlobs = [];
      for (let i = 0; i < count; i++) {
        fogBlobs.push({
          x: Math.random() * width,
          y: height - Math.random() * 200,
          radius: Math.random() * 150 + 150,
          vx: Math.random() * 0.2 + 0.05,
          opacity: Math.random() * 0.08 + 0.02,
        });
      }
    };

    const initFireflies = (count: number) => {
      fireflies = [];
      for (let i = 0; i < count; i++) {
        fireflies.push({
          x: Math.random() * width,
          y: Math.random() * height,
          size: Math.random() * 2.5 + 1.5,
          vx: Math.random() * 0.6 - 0.3,
          vy: Math.random() * 0.6 - 0.3,
          angle: Math.random() * Math.PI * 2,
          angleSpeed: Math.random() * 0.02 - 0.01,
          pulse: Math.random(),
          pulseSpeed: Math.random() * 0.015 + 0.005,
          glowColor: Math.random() > 0.3 ? 'rgba(212, 175, 55, ' : 'rgba(120, 230, 180, ', // Gold or Soft Cyan/Green
        });
      }
    };

    const initStars = (count: number) => {
      stars = [];
      for (let i = 0; i < count; i++) {
        stars.push({
          x: Math.random() * width,
          y: Math.random() * height * 0.8, // stars mostly upper screen
          size: Math.random() * 1.5 + 0.5,
          alpha: Math.random(),
          twinkleSpeed: Math.random() * 0.01 + 0.005,
        });
      }
      resetShootingStar();
    };

    const resetShootingStar = () => {
      shootingStar.active = false;
      shootingStar.delay = Math.floor(Math.random() * 300) + 150; // frames
    };

    const triggerShootingStar = () => {
      shootingStar.x = Math.random() * width * 0.8;
      shootingStar.y = Math.random() * height * 0.3;
      shootingStar.len = Math.random() * 80 + 50;
      shootingStar.speed = Math.random() * 8 + 6;
      const angle = Math.PI / 6 + Math.random() * (Math.PI / 12); // around 30 deg
      shootingStar.dx = Math.cos(angle) * shootingStar.speed;
      shootingStar.dy = Math.sin(angle) * shootingStar.speed;
      shootingStar.active = true;
    };

    // Initialize based on mode
    const reinit = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;

      const pCount = Math.floor(40 * densityModifier);
      const fCount = Math.floor(10 * densityModifier);
      const ffCount = Math.floor(50 * densityModifier);
      const sCount = Math.floor(120 * densityModifier);

      if (mode === 'petals' || mode === 'all') initPetals(pCount);
      if (mode === 'fog' || mode === 'all') initFog(fCount);
      if (mode === 'fireflies' || mode === 'all') initFireflies(ffCount);
      if (mode === 'stars' || mode === 'all') initStars(sCount);
    };

    reinit();

    // Resize event
    const handleResize = () => {
      reinit();
    };
    window.addEventListener('resize', handleResize);

    // Mouse movement listeners for interactive fireflies
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;
    };
    const handleMouseLeave = () => {
      mouseRef.current.x = -1000;
      mouseRef.current.y = -1000;
    };
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseout', handleMouseLeave);

    // Render loop
    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // 1. Draw Stars
      if (mode === 'stars' || mode === 'all') {
        ctx.fillStyle = '#ffffff';
        stars.forEach((star) => {
          star.alpha += star.twinkleSpeed;
          if (star.alpha > 1 || star.alpha < 0.2) {
            star.twinkleSpeed = -star.twinkleSpeed;
          }
          ctx.globalAlpha = star.alpha;
          ctx.beginPath();
          ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
          ctx.fill();
        });
        ctx.globalAlpha = 1.0;

        // Draw Shooting Star
        if (shootingStar.active) {
          ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)';
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(shootingStar.x, shootingStar.y);
          ctx.lineTo(
            shootingStar.x - shootingStar.dx * 1.5,
            shootingStar.y - shootingStar.dy * 1.5
          );
          ctx.stroke();

          // Move
          shootingStar.x += shootingStar.dx;
          shootingStar.y += shootingStar.dy;

          // Check bound
          if (
            shootingStar.x > width ||
            shootingStar.y > height ||
            shootingStar.x < 0 ||
            shootingStar.y < 0
          ) {
            resetShootingStar();
          }
        } else {
          shootingStar.delay--;
          if (shootingStar.delay <= 0) {
            triggerShootingStar();
          }
        }
      }

      // 2. Draw Fog (soft atmospheric blobs at the bottom)
      if (mode === 'fog' || mode === 'all') {
        fogBlobs.forEach((blob) => {
          blob.x += blob.vx;
          if (blob.x - blob.radius > width) {
            blob.x = -blob.radius;
          }

          const grad = ctx.createRadialGradient(
            blob.x,
            blob.y,
            0,
            blob.x,
            blob.y,
            blob.radius
          );
          grad.addColorStop(0, `rgba(40, 36, 60, ${blob.opacity})`);
          grad.addColorStop(0.5, `rgba(20, 18, 30, ${blob.opacity * 0.4})`);
          grad.addColorStop(1, 'rgba(0, 0, 0, 0)');

          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(blob.x, blob.y, blob.radius, 0, Math.PI * 2);
          ctx.fill();
        });
      }

      // 3. Draw Petals
      if (mode === 'petals' || mode === 'all') {
        petals.forEach((petal) => {
          // Update
          petal.y += petal.speedY;
          petal.x += petal.speedX + Math.sin(petal.y / 30) * 0.5;
          petal.angle += petal.spin;

          // Boundary check
          if (petal.y > height + 20) {
            petal.y = -20;
            petal.x = Math.random() * width;
            petal.speedY = Math.random() * 1.5 + 1.0;
            petal.speedX = Math.random() * 1.5 - 0.5;
          }

          // Draw a soft organic petal shape
          ctx.save();
          ctx.translate(petal.x, petal.y);
          ctx.rotate(petal.angle);
          ctx.globalAlpha = petal.opacity;
          ctx.fillStyle = petal.color;

          ctx.beginPath();
          // Draw curved leaf/petal shape
          ctx.moveTo(0, 0);
          ctx.quadraticCurveTo(petal.size, -petal.size / 2, petal.size, petal.size);
          ctx.quadraticCurveTo(-petal.size / 2, petal.size, 0, 0);
          ctx.closePath();
          ctx.fill();

          // Highlight edge
          ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
          ctx.lineWidth = 0.5;
          ctx.stroke();

          ctx.restore();
        });
        ctx.globalAlpha = 1.0;
      }

      // 4. Draw Fireflies
      if (mode === 'fireflies' || mode === 'all') {
        const mouse = mouseRef.current;
        fireflies.forEach((ff) => {
          // Pulse glow
          ff.pulse += ff.pulseSpeed;
          const alpha = (Math.sin(ff.pulse) + 1) / 2 * 0.6 + 0.2; // Opacity swings 0.2 -> 0.8

          // Natural movement
          ff.angle += ff.angleSpeed;
          ff.x += ff.vx + Math.cos(ff.angle) * 0.2;
          ff.y += ff.vy + Math.sin(ff.angle) * 0.2;

          // Mouse interaction (gentle repulsion)
          if (mouse.x > 0 && mouse.y > 0) {
            const dx = ff.x - mouse.x;
            const dy = ff.y - mouse.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 150) {
              const force = (150 - dist) / 150;
              const angle = Math.atan2(dy, dx);
              ff.x += Math.cos(angle) * force * 3;
              ff.y += Math.sin(angle) * force * 3;
            }
          }

          // Screen boundaries wrap
          if (ff.x < -10) ff.x = width + 10;
          if (ff.x > width + 10) ff.x = -10;
          if (ff.y < -10) ff.y = height + 10;
          if (ff.y > height + 10) ff.y = -10;

          // Draw firefly core
          ctx.beginPath();
          ctx.arc(ff.x, ff.y, ff.size, 0, Math.PI * 2);
          ctx.fillStyle = ff.glowColor + alpha + ')';
          ctx.fill();

          // Draw outer soft glow
          const glowGrad = ctx.createRadialGradient(
            ff.x,
            ff.y,
            ff.size * 0.5,
            ff.x,
            ff.y,
            ff.size * 5
          );
          glowGrad.addColorStop(0, ff.glowColor + alpha * 0.4 + ')');
          glowGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
          ctx.fillStyle = glowGrad;
          ctx.beginPath();
          ctx.arc(ff.x, ff.y, ff.size * 5, 0, Math.PI * 2);
          ctx.fill();
        });
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    // Clean up
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseout', handleMouseLeave);
    };
  }, [mode, densityModifier]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none z-10 block"
    />
  );
};
