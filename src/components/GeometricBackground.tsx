"use client";

import { useEffect, useRef, useState } from "react";

export default function GeometricBackground() {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [dimensions, setDimensions] = useState({ width: 0, height: 0 });

    useEffect(() => {
        const updateDimensions = () => {
            setDimensions({
                width: window.innerWidth,
                height: window.innerHeight,
            });
        };

        updateDimensions();
        window.addEventListener("resize", updateDimensions);
        return () => window.removeEventListener("resize", updateDimensions);
    }, []);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        canvas.width = dimensions.width;
        canvas.height = dimensions.height;

        // Line configuration
        const lines: {
            x: number;
            y: number;
            length: number;
            angle: number;
            speed: number;
            opacity: number;
        }[] = [];

        // Create initial lines
        const numLines = Math.floor(dimensions.width / 100);
        for (let i = 0; i < numLines; i++) {
            lines.push({
                x: Math.random() * dimensions.width,
                y: Math.random() * dimensions.height,
                length: 100 + Math.random() * 200,
                angle: (Math.random() * Math.PI) / 4 - Math.PI / 8,
                speed: 0.1 + Math.random() * 0.2,
                opacity: 0.03 + Math.random() * 0.05,
            });
        }

        let animationId: number;
        let time = 0;

        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            lines.forEach((line, index) => {
                const offset = Math.sin(time * line.speed + index) * 20;

                ctx.beginPath();
                ctx.moveTo(line.x + offset, line.y);
                ctx.lineTo(
                    line.x + Math.cos(line.angle) * line.length + offset,
                    line.y + Math.sin(line.angle) * line.length
                );
                ctx.strokeStyle = `rgba(0, 56, 255, ${line.opacity})`;
                ctx.lineWidth = 1;
                ctx.stroke();
            });

            // Draw subtle grid points
            const gridSize = 80;
            for (let x = gridSize; x < dimensions.width; x += gridSize) {
                for (let y = gridSize; y < dimensions.height; y += gridSize) {
                    const pulse = Math.sin(time * 0.5 + x * 0.01 + y * 0.01) * 0.5 + 0.5;
                    ctx.beginPath();
                    ctx.arc(x, y, 1, 0, Math.PI * 2);
                    ctx.fillStyle = `rgba(0, 56, 255, ${0.05 + pulse * 0.03})`;
                    ctx.fill();
                }
            }

            time += 0.01;
            animationId = requestAnimationFrame(animate);
        };

        animate();

        return () => {
            cancelAnimationFrame(animationId);
        };
    }, [dimensions]);

    return (
        <canvas
            ref={canvasRef}
            className="absolute inset-0 pointer-events-none"
            style={{ opacity: 0.6 }}
        />
    );
}
