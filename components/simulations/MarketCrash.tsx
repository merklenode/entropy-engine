"use client";
import React, { useEffect, useRef, useState } from 'react';

export default function MarketCrash() {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [crashed, setCrashed] = useState(false);
    
    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        
        canvas.width = canvas.parentElement?.clientWidth || 600;
        canvas.height = canvas.parentElement?.clientHeight || 400;

        let prices: number[] = [canvas.height / 2];
        let velocity = 0;
        let isRunning = true;
        
        const animate = () => {
            if(!isRunning) return;
            
            let lastPrice = prices[prices.length - 1];
            
            if (!crashed) {
                // Bull Market: Steady upwards trend with noise
                velocity += (Math.random() - 0.4) * 0.5;
                velocity *= 0.95; // Friction
                lastPrice -= 0.5 + velocity; 
            } else {
                // Crash: Massive downward spikes
                velocity += (Math.random() - 0.2) * 2.0; 
                lastPrice += 5 + Math.abs(velocity); // Drop fast
            }
            
            // Bounds
            if(lastPrice < 50) lastPrice = 50;
            if(lastPrice > canvas.height - 50) lastPrice = canvas.height - 50;
            
            prices.push(lastPrice);
            if(prices.length > canvas.width) prices.shift();
            
            // Draw
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            // Gradient area
            const grad = ctx.createLinearGradient(0, 0, 0, canvas.height);
            grad.addColorStop(0, crashed ? 'rgba(255, 0, 85, 0.5)' : 'rgba(0, 242, 255, 0.5)');
            grad.addColorStop(1, 'rgba(0,0,0,0)');
            
            ctx.beginPath();
            ctx.moveTo(0, canvas.height);
            prices.forEach((p, i) => ctx.lineTo(i, p));
            ctx.lineTo(prices.length, canvas.height);
            ctx.fillStyle = grad;
            ctx.fill();
            
            // Line
            ctx.beginPath();
            ctx.strokeStyle = crashed ? '#ff0055' : '#00f2ff';
            ctx.lineWidth = 2;
            prices.forEach((p, i) => {
                if(i===0) ctx.moveTo(i, p);
                else ctx.lineTo(i, p);
            });
            ctx.stroke();

            requestAnimationFrame(animate);
        };
        
        animate();
        
        return () => { isRunning = false; };
    }, [crashed]);

    return (
        <div className="w-full h-full bg-black rounded-lg relative overflow-hidden">
             <canvas ref={canvasRef} className="block w-full h-full"></canvas>
             {!crashed && (
                 <button 
                    onClick={() => setCrashed(true)}
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-red-500 hover:bg-red-600 text-white font-bold py-3 px-6 rounded-full shadow-lg shadow-red-500/50 scale-125 animate-pulse"
                 >
                     SELL!
                 </button>
             )}
             {crashed && (
                 <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-red-500 text-4xl font-bold uppercase tracking-widest border-4 border-red-500 p-4 rounded rotate-12">
                     PANIC
                 </div>
             )}
        </div>
    );
}
