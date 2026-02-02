"use client";
import React, { useEffect, useRef } from 'react';

export default function ParticleStorm() {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        
        canvas.width = canvas.parentElement?.clientWidth || 600;
        canvas.height = canvas.parentElement?.clientHeight || 400;
        
        const particles: {x:number, y:number, vx:number, vy:number, color:string}[] = [];
        
        // Init
        for(let i=0; i<500; i++) {
            particles.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                vx: 0,
                vy: 0,
                color: Math.random() > 0.5 ? '#6c5ce7' : '#00f2ff'
            });
        }
        
        const animate = () => {
             // Curl Noise Field Logic (Simulated)
             const time = Date.now() * 0.0002;
             
             ctx.fillStyle = 'rgba(0,0,0,0.05)';
             ctx.fillRect(0, 0, canvas.width, canvas.height);
             
             particles.forEach(p => {
                 // Perlin-ish noise approximation
                 const angle = (Math.cos(p.x * 0.005 + time) + Math.sin(p.y * 0.005 + time)) * Math.PI;
                 
                 p.vx += Math.cos(angle) * 0.1;
                 p.vy += Math.sin(angle) * 0.1;
                 
                 p.vx *= 0.99;
                 p.vy *= 0.99;
                 
                 p.x += p.vx;
                 p.y += p.vy;
                 
                 // Wrap
                 if(p.x < 0) p.x = canvas.width;
                 if(p.x > canvas.width) p.x = 0;
                 if(p.y < 0) p.y = canvas.height;
                 if(p.y > canvas.height) p.y = 0;
                 
                 ctx.fillStyle = p.color;
                 ctx.fillRect(p.x, p.y, 2, 2);
             });
             
             requestAnimationFrame(animate);
        };
        animate();
    }, []);

    return (
        <div className="w-full h-full bg-black rounded-lg relative overflow-hidden">
             <canvas ref={canvasRef} className="block w-full h-full"></canvas>
        </div>
    );
}
