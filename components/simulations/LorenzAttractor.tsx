"use client";
import React, { useEffect, useRef, useState } from 'react';

type Props = {
    className?: string;
    interactive?: boolean;
    scale?: number;
    speed?: number;
};

export default function LorenzAttractor({ className, interactive = true, scale = 12, speed = 1 }: Props) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [stats, setStats] = useState({ time: 0, divergence: 0 });
    const requestIdRef = useRef<number>();

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        // Init
        canvas.width = canvas.clientWidth;
        canvas.height = canvas.clientHeight;

        let particles = [
            { x: 0.1, y: 0, z: 0, color: '#00f2ff', trail: [] as {x:number, y:number, z:number}[] },
            { x: 0.1001, y: 0, z: 0, color: '#ff0055', trail: [] as {x:number, y:number, z:number}[] }
        ];

        const sigma = 10;
        const rho = 28;
        const beta = 8/3;
        const dt = 0.01;
        let time = 0;
        
        const centerX = canvas.width / 2;
        const centerY = canvas.height / 2 + 30;

        const project = (p: {x:number, y:number, z:number}) => {
            return {
                x: p.x * scale + centerX,
                y: -p.z * scale + centerY + (canvas.height * 0.4) 
            };
        };

        const animate = () => {
            const steps = 2 * speed;
            for(let i=0; i<steps; i++) {
                time += dt;
                particles.forEach(p => {
                    const dx = (sigma * (p.y - p.x)) * dt;
                    const dy = (p.x * (rho - p.z) - p.y) * dt;
                    const dz = (p.x * p.y - beta * p.z) * dt;
                    
                    p.x += dx;
                    p.y += dy;
                    p.z += dz;
                    
                    p.trail.push({x: p.x, y: p.y, z: p.z});
                    if(p.trail.length > 1500) p.trail.shift();
                });
            }
            
            // Draw
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            particles.forEach(p => {
                ctx.beginPath();
                ctx.strokeStyle = p.color;
                ctx.lineWidth = 1.5;
                if(p.trail.length > 0) {
                    const start = project(p.trail[0]);
                    ctx.moveTo(start.x, start.y);
                    for(let i=1; i<p.trail.length; i++) {
                        const pt = project(p.trail[i]);
                        ctx.lineTo(pt.x, pt.y);
                    }
                }
                ctx.stroke();
            });
            
            // Stats
            if(interactive) {
                const p1 = particles[0];
                const p2 = particles[1];
                const dist = Math.sqrt(Math.pow(p2.x-p1.x,2) + Math.pow(p2.y-p1.y,2) + Math.pow(p2.z-p1.z,2));
                setStats({ time, divergence: dist });
            }

            requestIdRef.current = requestAnimationFrame(animate);
        };

        animate();

        return () => {
            if (requestIdRef.current) cancelAnimationFrame(requestIdRef.current);
        };
    }, [scale, speed]);

    return (
        <div className={`relative w-full h-full bg-black/40 rounded-lg overflow-hidden ${className}`}>
            <canvas ref={canvasRef} className="w-full h-full block" />
            
            {interactive && (
                <div className="absolute top-4 left-4 flex flex-col gap-2 font-mono text-xs text-white/80 bg-black/50 p-2 rounded border border-white/10">
                    <div>TIME: {stats.time.toFixed(2)}</div>
                    <div>DIV: {stats.divergence.toFixed(6)}</div>
                </div>
            )}
        </div>
    );
}
