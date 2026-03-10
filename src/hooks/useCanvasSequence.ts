"use client";

import { useEffect, useRef, useState, useCallback } from "react";

interface UseCanvasSequenceOptions {
    frameCount: number;
    directory: string;
}

export const useCanvasSequence = ({ frameCount, directory }: UseCanvasSequenceOptions) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const imagesRef = useRef<HTMLImageElement[]>([]);
    const [loadedFrames, setLoadedFrames] = useState(0);
    const [isLoaded, setIsLoaded] = useState(false);

    // Cache the DPR and rect dimensions internally to prevent layout thrashing
    const renderContext = useRef<{ dpr: number, width: number, height: number } | null>(null);
    const lastRenderedIndex = useRef<number>(-1);

    useEffect(() => {
        // Prevent re-loading if already loaded
        if (imagesRef.current.length > 0) return;

        let loadedCount = 0;
        const images: HTMLImageElement[] = [];

        for (let i = 1; i <= frameCount; i++) {
            const img = new Image();
            // Updated padStart to 4 if we have frames above 999. Assuming up to 999 for now
            img.src = `/sequences/${directory}/frame_${i.toString().padStart(3, "0")}.png`;

            img.onload = () => {
                loadedCount++;
                setLoadedFrames(loadedCount);
                if (loadedCount === frameCount) {
                    setIsLoaded(true);
                }
            };

            // Handle image load error gracefully to prevent infinite loading state
            img.onerror = () => {
                console.error(`Failed to load frame ${i}`);
                loadedCount++;
                setLoadedFrames(loadedCount);
                if (loadedCount === frameCount) setIsLoaded(true);
            };

            images.push(img);
        }

        imagesRef.current = images;
    }, [frameCount, directory]);

    const renderFrame = useCallback((index: number) => {
        const flooredIndex = Math.floor(index);

        // Prevent expensive canvas redraws if we are still on the same integer frame
        if (flooredIndex === lastRenderedIndex.current) return;

        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext("2d", {
            alpha: false,
            // @ts-ignore - Some older TS versions don't recognize colorSpace yet
            colorSpace: typeof window !== "undefined" && window.matchMedia("(color-gamut: p3)").matches ? "display-p3" : "srgb"
        });
        if (!ctx) return;

        // Provide an initial width/height setup for the canvas if not cached
        if (!renderContext.current) {
            const dpr = window.devicePixelRatio || 1;
            const rect = canvas.getBoundingClientRect();
            // Assign sizes
            canvas.width = rect.width * dpr;
            canvas.height = rect.height * dpr;

            renderContext.current = { dpr, width: rect.width, height: rect.height };
        }

        // Safety check for valid index using floored integer
        if (flooredIndex >= 0 && flooredIndex < imagesRef.current.length && imagesRef.current[flooredIndex]?.complete) {
            const { width, height } = renderContext.current;

            // clear rect instead of re-assigning canvas.width
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            // Draw image. Since image aspect ratios might be different, let's fill it optimally
            const img = imagesRef.current[flooredIndex];
            const scale = Math.max(canvas.width / img.width, canvas.height / img.height);
            const x = (canvas.width / 2) - (img.width / 2) * scale;
            const y = (canvas.height / 2) - (img.height / 2) * scale;

            ctx.drawImage(img, x, y, img.width * scale, img.height * scale);

            lastRenderedIndex.current = flooredIndex;
        }
    }, []);

    // Update dimensions on resize
    useEffect(() => {
        const handleResize = () => {
            renderContext.current = null;
        };
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    return { canvasRef, renderFrame, isLoaded, loadedFrames, progress: (loadedFrames / frameCount) * 100 };
};
