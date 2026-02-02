"use client";
import React, { useEffect, useRef, useState } from 'react';

export default function ControlGame() {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [score, setScore] = useState(0);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        
        canvas.width = canvas.parentElement?.clientWidth || 600;
        canvas.height = canvas.parentElement?.clientHeight || 400;
        
        const centerX = canvas.width / 2;
        const centerY = canvas.height / 2;
        const radius = 100;
        
        // Target Ball
        let bx = centerX;
        let by = centerY;
        let vx = 0;
        let vy = 0;
        
        // Mouse Input (Target influence)
        let mx = centerX;
        let my = centerY;
        
        const handleMove = (e: MouseEvent) => {
            const rect = canvas.getBoundingClientRect();
            mx = e.clientX - rect.left;
            my = e.clientY - rect.top;
        };
        canvas.addEventListener('mousemove', handleMove);
        
        let isRunning = true;
        const animate = () => {
            if(!isRunning) return;
            
            // Random Chaos Force
            vx += (Math.random() - 0.5) * 2.0; 
            vy += (Math.random() - 0.5) * 2.0;
            
            // User "Control" Force (Trying to pull ball to mouse)
            // But it's laggy and weak
            const dx = mx - bx;
            const dy = my - by;
            vx += dx * 0.01; 
            vy += dy * 0.01;
            
            // Friction
            vx *= 0.95;
            vy *= 0.95;
            
            bx += vx;
            by += vy;
            
            // Boundaries
            if(bx < 0 || bx > canvas.width) vx *= -1;
            if(by < 0 || by > canvas.height) vy *= -1;
            
            // Check Score (If inside circle)
            const distToCenter = Math.sqrt(Math.pow(bx - centerX, 2) + Math.pow(by - centerY, 2));
            if(distToCenter < radius) {
                setScore(s => s + 1);
            }

            // Draw
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            // Safe Zone
            ctx.beginPath();
            ctx.strokeStyle = '#00f2ff';
            ctx.setLineDash([5, 5]);
            ctx.lineWidth = 2;
            ctx.arc(centerX, centerY, radius, 0, Math.PI*2);
            ctx.stroke();
            ctx.setLineDash([]);
            
            // Mouse Tether
            ctx.beginPath();
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
            ctx.moveTo(bx, by);
            ctx.lineTo(mx, my);
            ctx.stroke();
            
            // Ball
            ctx.beginPath();
            ctx.fillStyle = distToCenter < radius ? '#00f2ff' : '#ff0055';
            ctx.arc(bx, by, 10, 0, Math.PI*2);
            ctx.fill();
            
            requestAnimationFrame(animate);
        };
        animate();

        return () => {
            isRunning = false;
            canvas.removeEventListener('mousemove', handleMove);
        };
    }, []);

    return (
        <div className="w-full h-full bg-black rounded-lg relative overflow-hidden cursor-none">
             <canvas ref={canvasRef} className="block w-full h-full"></canvas>
             <div className="absolute top-4 left-4 text-xs text-white/50 pointer-events-none">
                 Try to keep the ball in the circle. The chaos makes it drift.
             </div>
             <div className="absolute top-4 right-4 text-xl font-mono text-white font-bold pointer-events-none">
                 {score}
             </div>
        </div>
    );
}
