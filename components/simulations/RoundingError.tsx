"use client";
import React, { useEffect, useRef, useState } from 'react';

export default function RoundingError() {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [step, setStep] = useState(0);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        
        canvas.width = canvas.parentElement?.clientWidth || 600;
        canvas.height = canvas.parentElement?.clientHeight || 400;

        const w = canvas.width;
        const h = canvas.height;
        
        // Simulation Data
        const trueValueStart = 0.506127;
        const roundedValueStart = 0.506;
        const growthRate = 1.05; // Artificial exponential divergence

        const trueValues: number[] = [];
        const roundedValues: number[] = [];
        
        // Generate Data
        let t = trueValueStart;
        let r = roundedValueStart;
        for(let i=0; i<100; i++) {
            t = t * growthRate; // Simplified divergence model
            r = r * growthRate;
             // Add some chaotic noise that amplifies the difference
            if(i > 20) {
                 t += Math.sin(i * 0.2) * (i-20) * 0.05;
                 r += Math.sin(i * 0.22) * (i-20) * 0.05;
            }
            trueValues.push(t);
            roundedValues.push(r);
        }

        // Draw
        const draw = (currentStep: number) => {
            ctx.clearRect(0, 0, w, h);
            
            // Grid
            ctx.strokeStyle = 'rgba(255,255,255,0.05)';
            ctx.lineWidth = 1;
            for(let i=0; i<w; i+=50) { ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, h); ctx.stroke(); }
            for(let i=0; i<h; i+=50) { ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(w, i); ctx.stroke(); }

            // Plot Lines
            const plot = (data: number[], color: string, label: string) => {
                ctx.beginPath();
                ctx.strokeStyle = color;
                ctx.lineWidth = 3;
                const yScale = h / 200; // scaling factor
                
                for(let i=0; i<Math.min(data.length, currentStep); i++) {
                    const x = (i / 100) * w;
                    // Center roughly
                    const y = h/2 - (data[i] * 5); 
                    if(i===0) ctx.moveTo(x, y);
                    else ctx.lineTo(x, y);
                }
                ctx.stroke();
                
                // Dot at head
                if(currentStep > 0 && currentStep < data.length) {
                    const i = Math.floor(currentStep);
                    const x = (i / 100) * w;
                    const y = h/2 - (data[i] * 5);
                    ctx.fillStyle = color;
                    ctx.beginPath();
                    ctx.arc(x, y, 6, 0, Math.PI*2);
                    ctx.fill();
                    
                    // Label
                    ctx.font = '12px monospace';
                    ctx.fillText(label, x + 10, y);
                }
            };

            plot(trueValues, '#00f2ff', '0.506127');
            plot(roundedValues, '#ff0055', '0.506');
        };
        
        let frameId: number;
        const animate = () => {
             setStep(prev => {
                 const next = prev + 0.2;
                 if(next > 110) return 0; // Loop
                 draw(next);
                 return next;
             });
             frameId = requestAnimationFrame(animate);
        };
        frameId = requestAnimationFrame(animate);

        return () => cancelAnimationFrame(frameId);
    }, []);

    return (
        <div className="w-full h-full bg-black rounded-lg relative overflow-hidden">
            <canvas ref={canvasRef} className="block w-full h-full"></canvas>
            <div className="absolute top-4 left-4 text-xs text-white/50 font-mono">
                Divergence Visualization
            </div>
        </div>
    );
}
