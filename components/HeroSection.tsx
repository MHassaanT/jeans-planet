import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { WhatsAppButton } from "./WhatsAppButton";

export function HeroSection() {
  return (
    <section className="relative w-full h-[600px] md:h-[80vh] flex items-center justify-center overflow-hidden bg-surface-dark">
      {/* Background Image Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-40 mix-blend-overlay"
        style={{ backgroundImage: "url('/placeholder-denim-bg.webp')" }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-surface-dark via-surface-dark/60 to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center">
        <span className="bg-highlight/20 text-highlight border border-highlight/50 px-4 py-1.5 rounded-full text-xs font-bold tracking-widest mb-6 animate-in slide-in-from-bottom-4 duration-700">
          OPEN UNTIL 11 PM — WALK IN OR ORDER ONLINE
        </span>
        <h1 className="font-heading font-extrabold text-5xl md:text-7xl lg:text-8xl text-white tracking-tighter mb-6 text-balance animate-in slide-in-from-bottom-8 duration-700 delay-100">
          YOUR DENIM.<br />YOUR IDENTITY.
        </h1>
        <p className="font-medium text-lg md:text-xl text-gray-300 max-w-2xl text-balance mb-10 animate-in slide-in-from-bottom-8 duration-700 delay-200">
          Premium Jeans & Western Wear. The ultimate denim destination near Haqbaho Chowk, Millat Road, Faisalabad.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto animate-in fade-in zoom-in duration-700 delay-300">
          <Link 
            href="/shop" 
            className="bg-accent text-black font-bold px-8 py-4 rounded-md hover:bg-[#b0923d] transition-colors flex items-center justify-center"
          >
            Browse Collection <ArrowRight className="ml-2" size={20} />
          </Link>
          <WhatsAppButton variant="outline" className="py-4" message="Hi! I want to order from the new collection." />
        </div>
      </div>
    </section>
  );
}
