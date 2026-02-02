"use client";
import React, { useEffect, useRef, useState } from 'react';

export default function NetworkEffect() {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    
    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        
        canvas.width = canvas.parentElement?.clientWidth || 600;
        canvas.height = canvas.parentElement?.clientHeight || 400;

        const nodes: {x:number, y:number, r:number, color:string, active:boolean, connections: number[]}[] = [];
        const nodeCount = 30;
        
        // Init Nodes
        for(let i=0; i<nodeCount; i++) {
            nodes.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                r: 4 + Math.random() * 4,
                color: '#444',
                active: false,
                connections: []
            });
        }
        
        // Init Connections (Random Graph)
        for(let i=0; i<nodeCount; i++) {
            const targets = Math.floor(Math.random() * 3) + 1;
            for(let j=0; j<targets; j++) {
                const target = Math.floor(Math.random() * nodeCount);
                if(target !== i && !nodes[i].connections.includes(target)) {
                    nodes[i].connections.push(target);
                     // Undirected
                     nodes[target].connections.push(i);
                }
            }
        }
        
        const draw = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            // Draw Edges
            ctx.lineWidth = 1;
            for(let i=0; i<nodeCount; i++) {
                const n1 = nodes[i];
                n1.connections.forEach(targetIdx => {
                    const n2 = nodes[targetIdx];
                    // If both active, line is bright
                    const isActive = n1.active && n2.active;
                    ctx.strokeStyle = isActive ? '#ff0055' : 'rgba(255,255,255,0.1)';
                    ctx.beginPath();
                    ctx.moveTo(n1.x, n1.y);
                    ctx.lineTo(n2.x, n2.y);
                    ctx.stroke();
                });
            }

            // Draw Nodes
            nodes.forEach(n => {
                ctx.fillStyle = n.active ? '#ff0055' : '#666';
                ctx.beginPath();
                ctx.arc(n.x, n.y, n.r, 0, Math.PI*2);
                ctx.fill();
                
                if(n.active) {
                    ctx.shadowBlur = 15;
                    ctx.shadowColor = '#ff0055';
                    ctx.fill();
                    ctx.shadowBlur = 0;
                }
            });
        };

        const trigger = (index: number) => {
             if(nodes[index].active) return;
             nodes[index].active = true;
             draw();
             
             // Cascade
             setTimeout(() => {
                 nodes[index].connections.forEach(target => {
                     if(Math.random() > 0.2) // 80% chance to spread
                        trigger(target);
                 });
             }, 100 + Math.random() * 200);
        };

        const handleClick = (e: MouseEvent) => {
             const rect = canvas.getBoundingClientRect();
             const x = e.clientX - rect.left;
             const y = e.clientY - rect.top;
             
             // Find clicked node
             nodes.forEach((n, i) => {
                 const d = Math.sqrt(Math.pow(x-n.x, 2) + Math.pow(y-n.y, 2));
                 if(d < n.r * 2) {
                     trigger(i); // Start the war
                 }
             });
        };
        
        canvas.addEventListener('click', handleClick);
        draw();

        return () => canvas.removeEventListener('click', handleClick);
    }, []);

    return (
        <div className="w-full h-full bg-black rounded-lg relative overflow-hidden">
             <canvas ref={canvasRef} className="block w-full h-full cursor-pointer"></canvas>
             <div className="absolute bottom-4 left-4 text-xs text-white/50">Click a node to trigger the chain reaction.</div>
        </div>
    );
}
