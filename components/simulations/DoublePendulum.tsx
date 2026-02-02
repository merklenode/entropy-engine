"use client";
import React, { useEffect, useRef } from 'react';

type Props = {
    className?: string;
};

export default function DoublePendulum({ className }: Props) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const requestIdRef = useRef<number>();

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        canvas.width = canvas.clientWidth;
        canvas.height = canvas.clientHeight;
        
        // Trail canvas (offscreen)
        const trailCanvas = document.createElement('canvas');
        trailCanvas.width = canvas.width;
        trailCanvas.height = canvas.height;
        const trailCtx = trailCanvas.getContext('2d');
        if(!trailCtx) return;

        const g = 1;
        const m1 = 10;
        const m2 = 10;
        const r1 = 100;
        const r2 = 100;
        const cx = canvas.width / 2;
        const cy = canvas.height / 3;

        let pendulums = [
            { a1: Math.PI/2, a2: Math.PI/2, a1_v: 0, a2_v: 0, color: '#00f2ff' },
            { a1: Math.PI/2 + 0.001, a2: Math.PI/2 + 0.001, a1_v: 0, a2_v: 0, color: '#ff0055' }
        ];

        const animate = () => {
            // Update
            pendulums.forEach(p => {
                 const { a1, a2, a1_v, a2_v } = p;
                 const num1 = -g * (2 * m1 + m2) * Math.sin(a1);
                 const num2 = -m2 * g * Math.sin(a1 - 2 * a2);
                 const num3 = -2 * Math.sin(a1 - a2) * m2;
                 const num4 = a2_v * a2_v * r2 + a1_v * a1_v * r1 * Math.cos(a1 - a2);
                 const den = r1 * (2 * m1 + m2 - m2 * Math.cos(2 * a1 - 2 * a2));
                 const a1_a = (num1 + num2 + num3 * num4) / den;

                 const num5 = 2 * Math.sin(a1 - a2);
                 const num6 = (a1_v * a1_v * r1 * (m1 + m2));
                 const num7 = g * (m1 + m2) * Math.cos(a1);
                 const num8 = a2_v * a2_v * r2 * m2 * Math.cos(a1 - a2);
                 const den2 = r2 * (2 * m1 + m2 - m2 * Math.cos(2 * a1 - 2 * a2));
                 const a2_a = (num5 * (num6 + num7 + num8)) / den2;

                 p.a1_v += a1_a;
                 p.a2_v += a2_a;
                 p.a1 += p.a1_v;
                 p.a2 += p.a2_v;
                 p.a1_v *= 0.999;
                 p.a2_v *= 0.999;
            });

            // Draw
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            ctx.drawImage(trailCanvas, 0, 0);
            
            // Fade trails
            trailCtx.fillStyle = 'rgba(15, 15, 37, 0.05)';
            trailCtx.fillRect(0, 0, canvas.width, canvas.height);

            pendulums.forEach(p => {
                const x1 = r1 * Math.sin(p.a1) + cx;
                const y1 = r1 * Math.cos(p.a1) + cy;
                const x2 = x1 + r2 * Math.sin(p.a2);
                const y2 = y1 + r2 * Math.cos(p.a2);

                // Arms
                ctx.beginPath();
                ctx.strokeStyle = 'rgba(255,255,255,0.2)';
                ctx.moveTo(cx, cy);
                ctx.lineTo(x1, y1);
                ctx.lineTo(x2, y2);
                ctx.stroke();

                // Bob
                ctx.beginPath();
                ctx.fillStyle = '#fff';
                ctx.arc(x2, y2, 4, 0, Math.PI*2);
                ctx.fill();

                // Trail
                trailCtx.beginPath();
                trailCtx.fillStyle = p.color;
                trailCtx.arc(x2, y2, 1.5, 0, Math.PI*2);
                trailCtx.fill();
            });

            requestIdRef.current = requestAnimationFrame(animate);
        };

        animate();

        return () => {
            if (requestIdRef.current) cancelAnimationFrame(requestIdRef.current);
        };
    }, []);

    return (
        <div className={`relative w-full h-full bg-black/40 rounded-lg overflow-hidden ${className}`}>
             <canvas ref={canvasRef} className="w-full h-full block" />
        </div>
    );
}
