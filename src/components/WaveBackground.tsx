"use client";

import { useEffect, useRef } from "react";

export default function WaveBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    let phase = 0;

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener("resize", handleResize);

    const animate = () => {
      // Create deep purple gradient matching reference image
      const grad = ctx.createLinearGradient(0, 0, width, height);
      grad.addColorStop(0, "#0c011e");
      grad.addColorStop(0.5, "#1f023d");
      grad.addColorStop(1, "#05000d");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      // Draw vector wave ribbons
      ctx.lineWidth = 1;
      
      const waveGroups = 3;
      const linesPerGroup = 14;
      
      for (let w = 0; w < waveGroups; w++) {
        // Vary frequency and amplitude for overlapping layered waves
        const freq = 0.0018 + w * 0.0006;
        const amp = 60 + w * 25;
        const wavePhase = phase + w * (Math.PI / 3);
        // Vertical positioning
        const centerY = height * 0.52 + (w - 1) * 50;

        for (let l = 0; l < linesPerGroup; l++) {
          const progress = l / linesPerGroup;
          // Fade outer lines
          const alpha = (1 - progress) * 0.18 * (w === 0 ? 1 : 0.7);
          
          // Color transitioning from indigo-purple to pink/magenta
          const hue = 265 + progress * 55; // 265 (purple) to 320 (magenta)
          ctx.strokeStyle = `hsla(${hue}, 100%, 65%, ${alpha})`;
          ctx.beginPath();
          
          for (let x = 0; x < width; x += 8) {
            // Double-sinusoid equations for natural flow
            const angle = x * freq + wavePhase + l * 0.07;
            const subMod = Math.cos(x * 0.0004 - phase * 0.3) * 35;
            const y = centerY + Math.sin(angle) * (amp + subMod);
            
            if (x === 0) {
              ctx.moveTo(x, y);
            } else {
              ctx.lineTo(x, y);
            }
          }
          ctx.stroke();
        }
      }

      phase += 0.006; // Wave propagation rate
      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none z-0"
    />
  );
}
