"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { WhatsAppButton } from "./WhatsAppButton";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = [
    { name: "Home", href: "/" },
    { name: "Shop", href: "/shop" },
    { name: "New Arrivals", href: "/shop?filter=new" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <header className={cn(
      "sticky top-0 z-40 w-full transition-all duration-300 border-b",
      scrolled ? "bg-background/95 backdrop-blur-md shadow-sm border-gray-200" : "bg-background border-transparent"
    )}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/" className="flex flex-col items-start gap-0.5">
            <span className="font-heading font-extrabold text-3xl tracking-tighter text-primary leading-none">
              JEANS <span className="text-accent">PLANET</span>
            </span>
            <span className="font-label tracking-wide text-highlight text-sm">EST. FAISALABAD</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex gap-8 items-center">
            {links.map((link) => (
              <Link 
                key={link.name} 
                href={link.href}
                className="font-medium text-sm hover:text-accent transition-colors"
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="hidden md:flex items-center gap-4">
            <WhatsAppButton variant="solid" />
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden p-2 text-primary"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden absolute top-20 left-0 w-full bg-background border-b shadow-lg flex flex-col p-4 gap-4 animate-in slide-in-from-top-2">
          {links.map((link) => (
            <Link 
              key={link.name} 
              href={link.href}
              className="font-medium text-lg px-4 py-2 hover:bg-gray-100 rounded-md"
              onClick={() => setIsOpen(false)}
            >
              {link.name}
            </Link>
          ))}
          <div className="mt-4 px-4 pb-4">
             <WhatsAppButton variant="solid" className="w-full" />
          </div>
        </div>
      )}
    </header>
  );
}
