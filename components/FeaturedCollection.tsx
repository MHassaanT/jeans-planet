import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function FeaturedCollection() {
  return (
    <section className="relative w-full h-[400px] md:h-[500px] flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-90 transition-transform duration-1000 hover:scale-105"
        style={{ backgroundImage: "url('/placeholder-denim-stack.webp')" }}
      >
        <div className="absolute inset-0 bg-black/50"></div>
      </div>
      
      <div className="relative z-10 text-center px-4">
        <h2 className="font-heading font-extrabold text-4xl md:text-6xl text-white mb-6 tracking-tighter">
          SUMMER COLLECTION '26 IS HERE
        </h2>
        <Link 
          href="/shop" 
          className="inline-flex items-center justify-center bg-white text-surface-dark font-bold px-8 py-4 rounded-md hover:bg-gray-100 transition-colors"
        >
          Shop The Collection <ArrowRight className="ml-2" size={20} />
        </Link>
      </div>
    </section>
  );
}
