import { PublicNavbar } from "@/components/layout/public-navbar";
import { HeroSection } from "@/components/landing/hero-section";
import { FeatureSection } from "@/components/landing/feature-section";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#0B0E14] font-sans selection:bg-blue-500/30 text-white">
      <PublicNavbar />
      
      <main>
        <HeroSection />
        <FeatureSection />

        {/* Minimal Footer */}
        <footer className="py-12 border-t border-white/10 bg-[#0B0E14]">
          <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-zinc-500">
             <div className="flex items-center gap-2 font-semibold text-zinc-300">
               <div className="h-5 w-5 bg-white rounded-sm"></div>
               IntervuAI
             </div>
             <div className="flex gap-8">
               <a href="#" className="hover:text-white transition-colors">Twitter</a>
               <a href="#" className="hover:text-white transition-colors">GitHub</a>
               <a href="#" className="hover:text-white transition-colors">Terms</a>
             </div>
          </div>
        </footer>
      </main>
    </div>
  );
}