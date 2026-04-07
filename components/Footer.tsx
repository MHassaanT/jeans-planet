import Link from "next/link";
import { Users, Camera, Music } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-surface-dark text-white pt-16 pb-24 md:pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8">
          
          <div className="col-span-1 md:col-span-1 border-b border-white/10 pb-8 md:border-0 md:pb-0">
            <Link href="/" className="flex flex-col items-start gap-1 mb-6">
              <span className="font-heading font-extrabold text-2xl tracking-tighter text-white leading-none">
                JEANS <span className="text-accent">PLANET</span>
              </span>
              <span className="font-label tracking-wide text-highlight text-xs">EST. FAISALABAD</span>
            </Link>
            <p className="text-gray-400 text-sm mb-6 leading-relaxed">
              Faisalabad's Denim Destination. Premium jeans, western wear, and accessories for men and women. 
            </p>
            <div className="flex gap-4">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="bg-white/5 p-2 rounded-full hover:bg-accent hover:text-black transition-colors" aria-label="Instagram">
                <Camera size={20} />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="bg-white/5 p-2 rounded-full hover:bg-accent hover:text-black transition-colors" aria-label="Facebook">
                <Users size={20} />
              </a>
              <a href="https://tiktok.com" target="_blank" rel="noopener noreferrer" className="bg-white/5 p-2 rounded-full hover:bg-accent hover:text-black transition-colors" aria-label="TikTok">
                <Music size={20} />
              </a>
            </div>
          </div>

          <div className="col-span-1">
            <h4 className="font-heading font-bold text-lg mb-6 text-white uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-4">
              <li><Link href="/" className="text-gray-400 hover:text-white transition-colors text-sm">Home</Link></li>
              <li><Link href="/shop" className="text-gray-400 hover:text-white transition-colors text-sm">Shop All</Link></li>
              <li><Link href="/shop?filter=new" className="text-gray-400 hover:text-white transition-colors text-sm">New Arrivals</Link></li>
              <li><Link href="/about" className="text-gray-400 hover:text-white transition-colors text-sm">About Us</Link></li>
              <li><Link href="/contact" className="text-gray-400 hover:text-white transition-colors text-sm">Contact</Link></li>
            </ul>
          </div>

          <div className="col-span-1">
            <h4 className="font-heading font-bold text-lg mb-6 text-white uppercase tracking-wider">Customer Care</h4>
            <ul className="space-y-4">
              <li><Link href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Size Guide</Link></li>
              <li><Link href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Shipping & Returns</Link></li>
              <li><Link href="#" className="text-gray-400 hover:text-white transition-colors text-sm">FAQ</Link></li>
              <li><Link href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Privacy Policy</Link></li>
            </ul>
          </div>

          <div className="col-span-1">
            <h4 className="font-heading font-bold text-lg mb-6 text-white uppercase tracking-wider">Visit Us</h4>
            <address className="not-italic text-sm text-gray-400 space-y-4">
              <p>Near Haqbaho Chowk, Millat Road<br />Faisalabad, Punjab<br />Pakistan</p>
              <p className="flex flex-col gap-1">
                <span className="font-semibold text-white">Opening Hours:</span>
                <span>Mon - Sun: 10:00 AM - 11:00 PM</span>
              </p>
              <p className="pt-2 text-accent font-semibold">
                <a href="tel:+923476915407">+92 3476 91 54 07</a>
              </p>
            </address>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-gray-500 text-center md:text-left">
            &copy; {new Date().getFullYear()} Jeans Planet JP. All rights reserved.
          </p>
          <div className="flex flex-wrap justify-center md:justify-start gap-4 items-center">
            <span className="text-xs font-bold text-gray-400 bg-white/5 px-3 py-1 rounded">CASH ON DELIVERY</span>
            <span className="text-xs font-bold text-gray-400 bg-white/5 px-3 py-1 rounded">JAZZCASH</span>
            <span className="text-xs font-bold text-gray-400 bg-white/5 px-3 py-1 rounded">EASYPAISA</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
