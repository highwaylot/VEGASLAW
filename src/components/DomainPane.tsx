import { useEffect, useRef } from 'react';
import { useStore } from '../state/store';

const BOUNDS = 400;

export function DomainPane() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const vessels = useStore((s) => s.vessels);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.fillStyle = '#0a0d0a';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.strokeStyle = '#1e2a1c';
    ctx.strokeRect(1, 1, canvas.width - 2, canvas.height - 2);

    for (const v of vessels) {
      ctx.beginPath();
      ctx.fillStyle = '#39ff6a';
      ctx.shadowColor = '#39ff6a';
      ctx.shadowBlur = 8;
      ctx.arc(v.x, v.y, 5, 0, Math.PI * 2);
      ctx.fill();
    }
  }, [vessels]);

  return (
    <canvas
      ref={canvasRef}
      width={BOUNDS}
      height={BOUNDS}
      style={{ width: '100%', height: '100%' }}
    />
  );
}

export { BOUNDS };
