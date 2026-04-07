"use client";
import Link from "next/link";
import { Home, ShoppingBag, PhoneCall, MessageCircle } from "lucide-react";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

export function MobileBottomBar() {
  const pathname = usePathname();

  return (
    <div className="md:hidden fixed bottom-0 left-0 w-full bg-surface-dark text-white border-t border-white/10 z-50 flex justify-around items-center h-16 pb-safe">
      <Link href="/" className={cn("flex flex-col items-center gap-1", pathname === "/" ? "text-accent" : "text-gray-400 hover:text-white")}>
        <Home size={20} />
        <span className="text-[10px] font-medium tracking-wide">Home</span>
      </Link>
      
      <Link href="/shop" className={cn("flex flex-col items-center gap-1", pathname?.startsWith("/shop") ? "text-accent" : "text-gray-400 hover:text-white")}>
        <ShoppingBag size={20} />
        <span className="text-[10px] font-medium tracking-wide">Shop</span>
      </Link>
      
      <Link href="tel:+923476915407" className="flex flex-col items-center gap-1 text-gray-400 hover:text-white">
        <PhoneCall size={20} />
        <span className="text-[10px] font-medium tracking-wide">Call Us</span>
      </Link>
      
      <Link href="https://wa.me/923476915407" target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-1 text-[#25D366]">
        <MessageCircle size={20} />
        <span className="text-[10px] font-medium tracking-wide">WhatsApp</span>
      </Link>
    </div>
  );
}
