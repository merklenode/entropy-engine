"use client";
import React, { useEffect, useRef } from 'react';

export default function RippleEffect() {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    
    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        
        canvas.width = canvas.parentElement?.clientWidth || 600;
        canvas.height = canvas.parentElement?.clientHeight || 400;

        let ripples: {x: number, y:number, r:number, alpha:number}[] = [];
        
        const draw = () => {
             ctx.fillStyle = 'rgba(0, 0, 0, 0.1)'; // Fade effect
             ctx.fillRect(0, 0, canvas.width, canvas.height);
             
             for(let i=ripples.length-1; i>=0; i--) {
                 const r = ripples[i];
                 r.r += 2;
                 r.alpha -= 0.01;
                 
                 if(r.alpha <= 0) {
                     ripples.splice(i, 1);
                     continue;
                 }
                 
                 ctx.beginPath();
                 ctx.strokeStyle = `rgba(108, 92, 231, ${r.alpha})`;
                 ctx.lineWidth = 2;
                 ctx.arc(r.x, r.y, r.r, 0, Math.PI*2);
                 ctx.stroke();
             }
             
             requestAnimationFrame(draw);
        };
        
        const handleClick = (e: MouseEvent) => {
            const rect = canvas.getBoundingClientRect();
            ripples.push({
                x: e.clientX - rect.left,
                y: e.clientY - rect.top,
                r: 10,
                alpha: 1.0
            });
        };
        
        // Auto ripples
        setInterval(() => {
            if(Math.random() > 0.7) {
                 ripples.push({
                    x: Math.random() * canvas.width,
                    y: Math.random() * canvas.height,
                    r: 10,
                    alpha: 1.0
                });
            }
        }, 500);

        canvas.addEventListener('click', handleClick);
        draw();
        
        return () => canvas.removeEventListener('click', handleClick);
    }, []);

    return (
        <div className="w-full h-full bg-black rounded-lg relative overflow-hidden">
             <canvas ref={canvasRef} className="block w-full h-full cursor-pointer"></canvas>
             <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-xs text-white/50">
                 Click to create positive ripples.
             </div>
        </div>
    );
}
