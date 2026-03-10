"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <motion.header
            className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ease-in-out px-8 py-6 flex items-center justify-between
        ${isScrolled ? "bg-luxury-dark/40 backdrop-blur-md border-b border-white/10" : "bg-transparent"}
      `}
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
        >
            <div className="font-serif text-xl tracking-[0.3em] font-bold text-luxury-white">
                TRAVEL CO.
            </div>

            <nav className="hidden md:flex gap-12 text-sm tracking-widest font-mono text-luxury-white/70">
                <a href="#" className="hover:text-luxury-gold transition-colors duration-300">DESTINATIONS</a>
                <a href="#" className="hover:text-luxury-gold transition-colors duration-300">EXPERIENCES</a>
                <a href="#" className="hover:text-luxury-gold transition-colors duration-300">JOURNAL</a>
            </nav>

            <button className="border border-luxury-gold text-luxury-gold px-6 py-2 text-xs tracking-widest hover:bg-luxury-gold hover:text-luxury-dark transition-all duration-300 rounded-sm">
                RESERVE
            </button>

        </motion.header>
    );
}
