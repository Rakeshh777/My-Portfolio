import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'motion/react';
import { Page } from '../types';

interface StarfieldProps {
  currentPage: Page;
}

interface Star {
  x: number;
  y: number;
  z: number;
  size: number;
  speed: number;
  opacity: number;
}

export default function Starfield({}: StarfieldProps) {
  const reduceMotion = useReducedMotion();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = window.innerWidth;
    let height = window.innerHeight;

    canvas.width = width;
    canvas.height = height;

    const STAR_COUNT = 350;
    const DEPTH = 1000;
    let stars: Star[] = [];

    // Initialize stars distributed in 3D space
    const initStars = () => {
      stars = [];
      for (let i = 0; i < STAR_COUNT; i++) {
        stars.push({
          x: (Math.random() - 0.5) * 3000,
          y: (Math.random() - 0.5) * 3000,
          z: Math.random() * DEPTH,
          size: Math.random() * 1.5 + 0.3,
          speed: Math.random() * 0.4 + 0.2,
          opacity: Math.random() * 0.7 + 0.3,
        });
      }
    };

    initStars();

    let mouseX = 0;
    let mouseY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 30;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 30;
    };

    window.addEventListener('mousemove', handleMouseMove);

    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
      if (reduceMotion) animate(); // Resizing clears the canvas, and no loop will redraw it.
    };

    window.addEventListener('resize', handleResize);

    let time = 0;

    const animate = () => {
      ctx.fillStyle = '#050505';
      ctx.fillRect(0, 0, width, height);

      time += 0.008; // slow, elegant orbit speed for the 30-degree perspective center

      // Elevation orbit of 30 degrees (radius is proportional to viewport)
      const orbitRadius = Math.min(width, height) * 0.08;
      const orbitX = Math.cos(time) * orbitRadius;
      const orbitY = Math.sin(time) * orbitRadius;

      // Add a subtle radial gradient highlight that follows the orbital center and mouse
      const gradient = ctx.createRadialGradient(
        width / 2 + orbitX + mouseX * 2,
        height / 2 + orbitY + mouseY * 2,
        10,
        width / 2 + orbitX,
        height / 2 + orbitY,
        width * 0.8
      );
      gradient.addColorStop(0, 'rgba(255, 255, 255, 0.03)');
      gradient.addColorStop(0.5, 'rgba(205, 189, 255, 0.01)');
      gradient.addColorStop(1, 'transparent');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);

      // Render all stars with a 3D zoom + clockwise rotation vortex effect
      stars.forEach((star) => {
        // Zoom forward
        star.z -= star.speed * 4.5;
        
        if (star.z <= 0) {
          star.z = DEPTH;
          star.x = (Math.random() - 0.5) * 3000;
          star.y = (Math.random() - 0.5) * 3000;
          star.opacity = Math.random() * 0.7 + 0.3;
        }

        // Apply constant clockwise rotation around the Z-axis (center of travel)
        const rotAngle = 0.0025; // Gentle rotation speed
        const cosVal = Math.cos(rotAngle);
        const sinVal = Math.sin(rotAngle);
        const originalX = star.x;
        star.x = originalX * cosVal - star.y * sinVal;
        star.y = originalX * sinVal + star.y * cosVal;

        // Perspective projection
        const fov = 250;
        const scale = fov / (fov + star.z);
        const x2d = star.x * scale + width / 2 + orbitX + mouseX * 0.5;
        const y2d = star.y * scale + height / 2 + orbitY + mouseY * 0.5;

        if (x2d >= 0 && x2d <= width && y2d >= 0 && y2d <= height) {
          // Fade in from depth, fade out when extremely close to the screen
          const depthFade = (DEPTH - star.z) / (DEPTH * 0.85);
          const edgeFade = Math.max(0, Math.min(1, star.z / 80)); // fades out below z=80
          const opacity = Math.min(star.opacity, depthFade) * edgeFade;

          ctx.fillStyle = `rgba(240, 240, 255, ${opacity})`;
          ctx.beginPath();
          ctx.arc(x2d, y2d, star.size * scale * 2.2, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      // With reduced motion, draw the stars once and leave them still.
      if (!reduceMotion) animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
    };
  }, [reduceMotion]); // Not tied to currentPage, so the animation is seamless when navigating

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none z-0"
      style={{ background: '#050505' }}
    />
  );
}
