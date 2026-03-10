"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { useCanvasSequence } from "@/hooks/useCanvasSequence";

gsap.registerPlugin(ScrollTrigger);

export default function HeroCanvas() {
    const containerRef = useRef<HTMLDivElement>(null);

    const { canvasRef, renderFrame, isLoaded, progress } = useCanvasSequence({
        frameCount: 82,
        directory: "hero-sequence"
    });

    useEffect(() => {
        if (!isLoaded || !containerRef.current) return;

        // Ensure we draw the very first frame immediately once loaded
        renderFrame(0);

        // Calculate total pixels to scroll for 82 frames
        // We'll give it a healthy distance so it feels smooth

        let timeline = gsap.timeline({
            scrollTrigger: {
                trigger: containerRef.current,
                start: "top top",
                end: "+=1500", // Reduced from 4000px to 1500px for a faster, more responsive scroll
                scrub: true, // Removed the 1-second delay; let Lenis handle the smoothing natively
                pin: true, // Pin the container strictly until the sequence + margin is done
            }
        });

        // Object to animate
        const frameObj = { frame: 0 };

        // 1. Scrub the frames mapped to 85% of the timeline
        timeline.to(frameObj, {
            frame: 81, // Max index
            ease: "none", // Linear mapping directly to scroll
            duration: 0.85,
            onUpdate: () => {
                renderFrame(frameObj.frame);
            }
        });

        // 2. Add an empty tween to act as a "pause/lock" for the remaining 15% scroll
        timeline.to({}, { duration: 0.15 });

        return () => {
            timeline.kill();
            ScrollTrigger.killAll();
        };
    }, [isLoaded, renderFrame]);

    return (
        <section className="relative w-full bg-luxury-dark">
            <div ref={containerRef} className="h-screen w-full relative overflow-hidden">

                {/* Loading Overlay */}
                {!isLoaded && (
                    <div className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-luxury-dark text-luxury-white">
                        <p className="font-serif text-2xl tracking-luxury-wide mb-4 animate-pulse">
                            LOADING PARADISE
                        </p>
                        <div className="w-64 h-1 bg-white/20 overflow-hidden relative">
                            <div
                                className="h-full bg-luxury-gold absolute left-0 top-0 transition-all duration-300"
                                style={{ width: `${progress}%` }}
                            />
                        </div>
                        <p className="mt-4 font-mono text-xs opacity-50">{Math.round(progress)}%</p>
                    </div>
                )}

                {/* Canvas Layer */}
                <canvas
                    ref={canvasRef}
                    className="absolute inset-0 w-full h-full object-cover filter contrast-[1.05] saturate-[1.05]"
                    style={{
                        opacity: isLoaded ? 1 : 0,
                        transition: "opacity 1s ease-in-out"
                    }}
                />

                {/* Typography Overlay Layer */}
                {isLoaded && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center z-10 pointer-events-none mix-blend-difference">
                        <motion.h1
                            initial={{ opacity: 0, y: 50 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 1.5, delay: 0.5 }}
                            className="font-serif text-5xl md:text-8xl text-luxury-white tracking-luxury-wide text-center drop-shadow-2xl"
                        >
                            WHAT ARE YOU WAITING FOR?
                        </motion.h1>
                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 1.5, delay: 1 }}
                            className="font-sans text-luxury-gold mt-6 tracking-[0.2em] uppercase text-sm md:text-base border-b border-luxury-gold pb-1"
                        >
                            Start Your Journey
                        </motion.p>
                    </div>
                )}

            </div>
        </section>
    );
}
