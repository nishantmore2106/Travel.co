export default function GlobeSection() {
    return (
        <section className="relative w-full h-screen overflow-hidden bg-luxury-dark">
            <video
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover grayscale brightness-50"
            >
                {/* Note: In a real environment, we'd host globe-loop.mp4 in public/videos */}
                {/* Using a solid background / placeholder here for scaffolding */}
            </video>

            <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center mix-blend-difference pointer-events-none z-10">
                <h2 className="font-serif text-4xl md:text-7xl text-luxury-white mb-6">
                    A WORLD APART.
                </h2>
                <p className="font-sans text-luxury-white/80 max-w-lg mx-auto text-sm md:text-lg">
                    Explore our curated selection of private estates, from the cliff-sides of Santorini to the serene forests of Kyoto.
                </p>
            </div>
        </section>
    );
}
