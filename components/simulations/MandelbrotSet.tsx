"use client";
import React, { useEffect, useRef } from 'react';

type Props = {
    className?: string;
};

export default function MandelbrotSet({ className }: Props) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const viewRef = useRef({ xMin: -2.0, xMax: 1.0, yMin: -1.5, yMax: 1.5 });

    const render = (ctx: CanvasRenderingContext2D, width: number, height: number) => {
        const { xMin, xMax, yMin, yMax } = viewRef.current;
        const imageData = ctx.createImageData(width, height);
        const data = imageData.data;
        const maxIter = 100;

        for (let x = 0; x < width; x++) {
            for (let y = 0; y < height; y++) {
                const zx0 = xMin + (x / width) * (xMax - xMin);
                const zy0 = yMin + (y / height) * (yMax - yMin);
                let zx = 0;
                let zy = 0;
                let iter = 0;

                while ((zx * zx + zy * zy < 4) && (iter < maxIter)) {
                    const xtemp = zx * zx - zy * zy + zx0;
                    zy = 2 * zx * zy + zy0;
                    zx = xtemp;
                    iter++;
                }

                const pIndex = (y * width + x) * 4;
                if (iter === maxIter) {
                    data[pIndex] = 0;
                    data[pIndex+1] = 0;
                    data[pIndex+2] = 0;
                    data[pIndex+3] = 255;
                } else {
                    const c = iter * 5;
                    data[pIndex] = c % 255;
                    data[pIndex+1] = (c * 2) % 255;
                    data[pIndex+2] = (c * 5) % 255;
                    data[pIndex+3] = 255;
                }
            }
        }
        ctx.putImageData(imageData, 0, 0);
    };

    const handleClick = (e: React.MouseEvent) => {
        const canvas = canvasRef.current;
        if(!canvas) return;
        const rect = canvas.getBoundingClientRect();
        const ex = e.clientX - rect.left;
        const ey = e.clientY - rect.top;

        const { xMin, xMax, yMin, yMax } = viewRef.current;
        const clickX = xMin + (ex / canvas.width) * (xMax - xMin);
        const clickY = yMin + (ey / canvas.height) * (yMax - yMin);
        const zoom = 0.5;
        const width = (xMax - xMin) * zoom;
        const height = (yMax - yMin) * zoom;

        viewRef.current = {
            xMin: clickX - width/2,
            xMax: clickX + width/2,
            yMin: clickY - height/2,
            yMax: clickY + height/2
        };
        
        const ctx = canvas.getContext('2d');
        if(ctx) render(ctx, canvas.width, canvas.height);
    };

    useEffect(() => {
        const canvas = canvasRef.current;
        if(!canvas) return;
        const ctx = canvas.getContext('2d');
        if(!ctx) return;
        
        if (canvas.parentElement) {
            canvas.width = canvas.parentElement.clientWidth;
            canvas.height = canvas.parentElement.clientHeight;
        }

        render(ctx, canvas.width, canvas.height);
    }, []);

    return (
        <div className={`relative w-full h-full bg-black rounded-lg overflow-hidden cursor-zoom-in ${className}`}>
             <canvas 
                ref={canvasRef} 
                onClick={handleClick}
                className="w-full h-full block" 
            />
            <div className="absolute bottom-2 left-2 text-xs text-white/50 pointer-events-none">Click to Zoom</div>
        </div>
    );
}
