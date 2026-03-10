"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { useCanvasSequence } from "@/hooks/useCanvasSequence";

gsap.registerPlugin(ScrollTrigger);

export default function VillaCanvas() {
    const containerRef = useRef<HTMLDivElement>(null);

    // Assuming a sequence length based on typical 3-4s transitions. 
    // The user will need to drop frames into public/sequences/villa-transition/
    const { canvasRef, renderFrame, isLoaded, progress } = useCanvasSequence({
        frameCount: 100, // Update this number once frames are exported
        directory: "villa-transition"
    });

    useEffect(() => {
        if (!isLoaded || !containerRef.current) return;

        renderFrame(0);

        let timeline = gsap.timeline({
            scrollTrigger: {
                trigger: containerRef.current,
                start: "top top",
                end: "+=1500",
                scrub: true,
                pin: true,
            }
        });

        const frameObj = { frame: 0 };

        timeline.to(frameObj, {
            frame: 99, // Max index
            snap: "frame",
            ease: "none",
            duration: 0.85,
            onUpdate: () => {
                renderFrame(frameObj.frame);
            }
        });

        timeline.to({}, { duration: 0.15 });

        return () => {
            timeline.kill();
            ScrollTrigger.killAll();
        };
    }, [isLoaded, renderFrame]);

    return (
        <section className="relative w-full bg-luxury-dark">
            <div ref={containerRef} className="h-screen w-full relative overflow-hidden">

                {!isLoaded && (
                    <div className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-luxury-dark text-luxury-white">
                        <p className="font-serif text-2xl tracking-luxury-wide mb-4 animate-pulse">
                            PREPARING THE VILLA
                        </p>
                        <div className="w-64 h-1 bg-white/20 overflow-hidden relative">
                            <div
                                className="h-full bg-luxury-gold absolute left-0 top-0 transition-all duration-300"
                                style={{ width: `${progress}%` }}
                            />
                        </div>
                    </div>
                )}

                <canvas
                    ref={canvasRef}
                    className="absolute inset-0 w-full h-full object-cover filter contrast-[1.1] saturate-[1.1]"
                    style={{
                        opacity: isLoaded ? 1 : 0,
                        transition: "opacity 1s ease-in-out"
                    }}
                />

                {isLoaded && (
                    <div className="absolute inset-0 flex flex-col items-center justify-end pb-32 z-10 pointer-events-none mix-blend-difference">
                        <motion.h2
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 1.5 }}
                            viewport={{ once: true }}
                            className="font-serif text-4xl md:text-6xl text-luxury-white tracking-luxury-wide text-center drop-shadow-2xl"
                        >
                            YOUR PRIVATE OASIS
                        </motion.h2>
                    </div>
                )}

            </div>
        </section>
    );
}
