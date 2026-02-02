"use client";
import React, { useEffect, useRef, useState } from 'react';

type Props = {
    className?: string;
};

export default function LogisticMap({ className }: Props) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [r, setR] = useState(3.0);
    const [isAnimating, setIsAnimating] = useState(false);
    const requestIdRef = useRef<number>();

    const draw = (growthRate: number) => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        // Reset if we are drawing the full diagram (static mode logic could go here)
        // But for this interactive specific demo, let's visualize population over time
        
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        ctx.strokeStyle = '#6c5ce7';
        ctx.lineWidth = 2;
        ctx.beginPath();
        
        let population = 0.5;
        const maxGen = 100;
        const stepX = canvas.width / maxGen;
        
        ctx.moveTo(0, canvas.height - (population * canvas.height));

        for(let i=0; i<maxGen; i++) {
            population = growthRate * population * (1 - population);
            const x = (i+1) * stepX;
            const y = canvas.height - (population * canvas.height);
            ctx.lineTo(x, y);
        }
        ctx.stroke();

        // Draw "r" value
        ctx.fillStyle = 'rgba(255,255,255,0.5)';
        ctx.font = '12px monospace';
        ctx.fillText(`Growth Rate (r): ${growthRate.toFixed(2)}`, 10, 20);
    };

    useEffect(() => {
        const canvas = canvasRef.current;
        if(canvas) {
            canvas.width = canvas.parentElement?.clientWidth || 300;
            canvas.height = canvas.parentElement?.clientHeight || 200;
            draw(r);
        }
    }, [r]);

    const animateChaos = () => {
        if(isAnimating) return;
        setIsAnimating(true);
        let currentR = 2.0;
        
        const loop = () => {
            currentR += 0.01;
            if(currentR > 4.0) {
                currentR = 2.0;
                setIsAnimating(false);
                setR(3.0); // Reset to default interesting value
                return;
            }
            setR(currentR);
            draw(currentR);
            requestIdRef.current = requestAnimationFrame(loop);
        };
        loop();
    };

    return (
        <div className={`relative w-full h-full bg-black rounded-lg overflow-hidden flex flex-col ${className}`}>
             <canvas ref={canvasRef} className="w-full flex-1 block" />
             <div className="absolute bottom-4 left-4 right-4 flex gap-4 items-center bg-black/80 p-3 rounded-lg border border-white/10 backdrop-blur-md">
                <div className="flex-1 flex flex-col">
                    <label className="text-xs text-gray-400 mb-1">Growth Rate (r): {r.toFixed(2)}</label>
                    <input 
                        type="range" 
                        min="2.0" 
                        max="4.0" 
                        step="0.01" 
                        value={r}
                        disabled={isAnimating}
                        onChange={(e) => setR(parseFloat(e.target.value))}
                        className="w-full accent-[#6c5ce7]"
                    />
                </div>
                <button 
                    onClick={animateChaos}
                    disabled={isAnimating}
                    className="bg-[#6c5ce7] hover:bg-[#5a4ad1] text-white text-xs px-3 py-2 rounded transition-colors disabled:opacity-50"
                >
                    {isAnimating ? 'Running...' : 'Play Demo'}
                </button>
             </div>
        </div>
    );
}
