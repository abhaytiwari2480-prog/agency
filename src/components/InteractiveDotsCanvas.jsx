import React, { useEffect, useRef } from 'react';

/**
 * InteractiveDotsCanvas
 * Crisp, refined, and subtle interactive canvas.
 * - Clean neutral-silver pearl and delicate mist motes (no overwhelming blue, no blurry haze).
 * - Crisp rendering without heavy blur filters or giant glow halos.
 * - Silky fluid vortex & swirl physics around cursor (fun to play with and responsive).
 * - Faint, delicate constellation threads that light up subtly near the mouse.
 * - Soft ripple waves on click.
 */
export default function InteractiveDotsCanvas({ className = '' }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !canvas.parentElement) return;

    // Skip continuous ambient particle canvas on touch/mobile screens to keep touch scrolling 60 FPS
    const isCoarseOrSmall =
      (window.matchMedia && window.matchMedia('(pointer: coarse)').matches) ||
      window.innerWidth < 768;
    if (isCoarseOrSmall) return;

    const ctx = canvas.getContext('2d');
    let animationFrameId = null;
    let isVisible = true;
    let width = (canvas.width = canvas.parentElement.offsetWidth);
    let height = (canvas.height = canvas.parentElement.offsetHeight);

    // Mouse tracker with velocity
    const mouse = {
      x: null,
      y: null,
      targetX: null,
      targetY: null,
      vx: 0,
      vy: 0,
      radius: 150,
      isHovering: false
    };

    let ripples = [];

    // Responsive resize handler
    const handleResize = () => {
      if (!canvas || !canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.offsetWidth;
      height = canvas.height = canvas.parentElement.offsetHeight;
      initParticles();
    };

    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      const currentX = e.clientX - rect.left;
      const currentY = e.clientY - rect.top;

      if (mouse.targetX !== null) {
        mouse.vx = (currentX - mouse.targetX) * 0.4;
        mouse.vy = (currentY - mouse.targetY) * 0.4;
      }

      mouse.targetX = currentX;
      mouse.targetY = currentY;
      mouse.isHovering = true;
    };

    const handleMouseLeave = () => {
      mouse.targetX = null;
      mouse.targetY = null;
      mouse.isHovering = false;
      mouse.vx = 0;
      mouse.vy = 0;
    };

    const handleMouseDown = (e) => {
      const rect = canvas.getBoundingClientRect();
      const clickX = e.clientX - rect.left;
      const clickY = e.clientY - rect.top;
      ripples.push(new RippleWave(clickX, clickY));
    };

    // Refined, subtle neutral palette: soft silver slate, pearl grey, and subtle ice mist
    const PALETTE = [
      { r: 148, g: 163, b: 184 }, // Slate silver
      { r: 160, g: 174, b: 192 }, // Cool pearl
      { r: 178, g: 190, b: 205 }, // Muted mist
      { r: 125, g: 145, b: 165 }, // Crisp slate
      { r: 165, g: 180, b: 200 }  // Soft dove
    ];

    // Crisp Clean Particle Class (No fuzzy blur, crystal clear dots)
    class Particle {
      constructor() {
        this.originX = Math.random() * width;
        this.originY = Math.random() * height;
        this.x = this.originX;
        this.y = this.originY;
        this.vx = 0;
        this.vy = 0;

        // Crisp, small radius (1.2px - 2.2px)
        this.radius = Math.random() * 1.0 + 1.2;

        const c = PALETTE[Math.floor(Math.random() * PALETTE.length)];
        this.r = c.r;
        this.g = c.g;
        this.b = c.b;

        // Subtle, gentle opacity (0.22 - 0.45) - perfectly clear & easy on the eyes
        this.baseAlpha = Math.random() * 0.22 + 0.22;
        this.alpha = this.baseAlpha;

        this.driftSpeed = Math.random() * 0.3 + 0.15;
        this.driftOffset = Math.random() * Math.PI * 2;
        this.driftRadius = Math.random() * 18 + 8;
      }

      draw() {
        ctx.beginPath();
        // Sharp, crisp circle — NO giant blurry gradients
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${this.r}, ${this.g}, ${this.b}, ${this.alpha})`;
        ctx.fill();
      }

      update(time) {
        // 1. Natural ambient floating in air
        const ambientX = this.originX + Math.cos(time * this.driftSpeed + this.driftOffset) * this.driftRadius;
        const ambientY = this.originY + Math.sin(time * this.driftSpeed + this.driftOffset) * this.driftRadius;

        // 2. Playful Mouse Interaction (Smooth swirl vortex around cursor)
        if (mouse.x !== null && mouse.y !== null && mouse.isHovering) {
          const dx = this.x - mouse.x;
          const dy = this.y - mouse.y;
          const dist = Math.hypot(dx, dy);

          if (dist < mouse.radius && dist > 1) {
            const force = (1 - dist / mouse.radius);

            // Tangential swirl vector for playful orbital movement
            const tangentX = -dy / dist;
            const tangentY = dx / dist;

            // Outward soft push so space around cursor stays clear
            const normalX = dx / dist;
            const normalY = dy / dist;

            const swirlPower = 2.0 * force;
            this.vx += tangentX * swirlPower + normalX * (force * 1.5);
            this.vy += tangentY * swirlPower + normalY * (force * 1.5);

            this.vx += mouse.vx * force * 0.1;
            this.vy += mouse.vy * force * 0.1;

            this.alpha = Math.min(0.75, this.baseAlpha + force * 0.35);
          } else {
            this.alpha = this.baseAlpha;
          }
        } else {
          this.alpha = this.baseAlpha;
        }

        // 3. Ripple wave interaction
        for (let i = 0; i < ripples.length; i++) {
          const rip = ripples[i];
          const rdx = this.x - rip.x;
          const rdy = this.y - rip.y;
          const rdist = Math.hypot(rdx, rdy);
          const waveDist = Math.abs(rdist - rip.radius);

          if (waveDist < 25 && rdist > 0) {
            const waveForce = (1 - waveDist / 25) * rip.strength * 2.0;
            this.vx += (rdx / rdist) * waveForce;
            this.vy += (rdy / rdist) * waveForce;
          }
        }

        // 4. Smooth spring back toward ambient floating path
        const springForce = 0.04;
        const friction = 0.88;

        this.vx += (ambientX - this.x) * springForce;
        this.vy += (ambientY - this.y) * springForce;

        this.vx *= friction;
        this.vy *= friction;

        this.x += this.vx;
        this.y += this.vy;

        // Wrap around boundaries cleanly
        if (this.originX < -30) this.originX = width + 30;
        if (this.originX > width + 30) this.originX = -30;
        if (this.originY < -30) this.originY = height + 30;
        if (this.originY > height + 30) this.originY = -30;

        this.draw();
      }
    }

    // Expanding clean ripple wave on click
    class RippleWave {
      constructor(x, y) {
        this.x = x;
        this.y = y;
        this.radius = 4;
        this.maxRadius = Math.min(width, height) * 0.3 + 140;
        this.strength = 1.0;
        this.speed = 3.8;
      }

      update() {
        this.radius += this.speed;
        this.strength = Math.max(0, 1 - this.radius / this.maxRadius);
      }

      draw() {
        if (this.strength <= 0) return;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(148, 163, 184, ${this.strength * 0.25})`;
        ctx.lineWidth = 1.0;
        ctx.stroke();
      }
    }

    let particles = [];
    const initParticles = () => {
      particles = [];
      // Lightweight balanced particle count (35 - 55 particles for zero scroll lag)
      const count = Math.min(Math.max(Math.floor((width * height) / 22000), 35), 55);
      for (let i = 0; i < count; i++) {
        particles.push(new Particle());
      }
    };

    initParticles();

    // Subtle, ultra-fine connecting lines using fast squared-distance checks
    const drawConstellationThreads = () => {
      const maxDist = 90;
      const maxDistSq = maxDist * maxDist;
      const mouseDistSqMax = 140 * 140;
      ctx.lineWidth = 0.6;
      for (let i = 0; i < particles.length; i++) {
        const p1 = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const distSq = dx * dx + dy * dy;

          if (distSq < maxDistSq) {
            const ratio = 1 - Math.sqrt(distSq) / maxDist;
            let lineAlpha = ratio * 0.12;

            if (mouse.x !== null && mouse.y !== null && mouse.isHovering) {
              const mdx = p1.x - mouse.x;
              const mdy = p1.y - mouse.y;
              const mDistSq = mdx * mdx + mdy * mdy;
              if (mDistSq < mouseDistSqMax) {
                lineAlpha += (1 - Math.sqrt(mDistSq) / 140) * 0.16;
              }
            }

            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(148, 163, 184, ${lineAlpha})`;
            ctx.stroke();
          }
        }
      }
    };

    // Pause animation loop automatically when scrolled offscreen
    let startTime = performance.now();
    const animate = () => {
      if (!isVisible) {
        animationFrameId = null;
        return;
      }
      const now = performance.now();
      const time = (now - startTime) * 0.0012;

      ctx.clearRect(0, 0, width, height);

      // Smooth mouse interpolation
      if (mouse.targetX !== null && mouse.targetY !== null) {
        if (mouse.x === null) {
          mouse.x = mouse.targetX;
          mouse.y = mouse.targetY;
        } else {
          mouse.x += (mouse.targetX - mouse.x) * 0.25;
          mouse.y += (mouse.targetY - mouse.y) * 0.25;
        }
      } else {
        mouse.x = null;
        mouse.y = null;
      }

      // 1. Delicate constellation threads
      drawConstellationThreads();

      // 2. Crisp particles
      particles.forEach((p) => p.update(time));

      // 3. Ripple waves
      for (let i = ripples.length - 1; i >= 0; i--) {
        const r = ripples[i];
        r.update();
        r.draw();
        if (r.strength <= 0 || r.radius >= r.maxRadius) {
          ripples.splice(i, 1);
        }
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    const parent = canvas.parentElement;
    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible && animationFrameId === null) {
          animationFrameId = requestAnimationFrame(animate);
        } else if (!isVisible && animationFrameId !== null) {
          cancelAnimationFrame(animationFrameId);
          animationFrameId = null;
        }
      },
      { threshold: 0.01 }
    );
    observer.observe(parent);

    animate();

    parent.addEventListener('mousemove', handleMouseMove, { passive: true });
    parent.addEventListener('mouseleave', handleMouseLeave);
    parent.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('resize', handleResize);

    return () => {
      observer.disconnect();
      if (animationFrameId !== null) cancelAnimationFrame(animationFrameId);
      parent.removeEventListener('mousemove', handleMouseMove);
      parent.removeEventListener('mouseleave', handleMouseLeave);
      parent.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className={`absolute inset-0 pointer-events-none z-0 ${className}`}
    />
  );
}
