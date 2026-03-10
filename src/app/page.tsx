import HeroCanvas from "@/components/sections/HeroCanvas";
import GlobeSection from "@/components/sections/GlobeSection";

export const metadata = {
  title: "Travel Co. | Exclusive Concierge",
  description: "Ultra-luxury travel concierge offering the most private, remote, and breathtaking destinations in the world.",
};

export default function Home() {
  return (
    <main className="w-full relative flex flex-col min-h-screen no-scrollbar overflow-x-hidden pt-24">
      <HeroCanvas />
      <GlobeSection />
      {/* 
         Placeholder for VillaCanvas integration later
         <VillaCanvas /> 
       */}
      <footer className="w-full bg-black py-24 text-center border-t border-white/10 mt-auto">
        <p className="font-serif text-3xl md:text-5xl text-luxury-gold tracking-widest opacity-80 uppercase">
          Travel Co.
        </p>
        <p className="mt-4 font-sans text-luxury-white/50 text-xs">
          © 2026 Condé Nast Traveler meets Apple. All Rights Reserved.
        </p>
      </footer>
    </main>
  );
}
