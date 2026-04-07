import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { cn } from "@/lib/utils";

interface WhatsAppButtonProps {
  className?: string;
  message?: string;
  variant?: "floating" | "inline" | "outline" | "solid";
  showText?: boolean;
}

export function WhatsAppButton({ 
  className, 
  message = "Hello! I saw your website and want to know more.", 
  variant = "solid",
  showText
}: WhatsAppButtonProps) {
  const phone = "923476915407";
  const encodedMessage = encodeURIComponent(message);
  const href = `https://wa.me/${phone}?text=${encodedMessage}`;

  const isFloating = variant === "floating";
  const actualShowText = showText !== undefined ? showText : !isFloating;

  const baseStyles = "inline-flex items-center justify-center font-medium transition-all duration-300 rounded-md ease-in-out active:scale-[0.98]";
  
  const variants = {
    floating: "fixed bottom-20 md:bottom-6 right-6 z-50 bg-[#25D366] text-white w-14 h-14 rounded-full shadow-[0_8px_30px_rgb(37,211,102,0.3)] hover:scale-105 hover:shadow-[0_8px_30px_rgb(37,211,102,0.5)]",
    solid: "bg-[#25D366] text-white px-6 py-3 hover:bg-[#20bd5a] shadow-lg",
    inline: "bg-transparent text-[#25D366] hover:text-[#20bd5a] p-0 font-bold",
    outline: "border-2 border-[#25D366] text-[#25D366] px-6 py-3 hover:bg-[#25D366] hover:text-white"
  };

  return (
    <Link 
      href={href} 
      target="_blank" 
      rel="noopener noreferrer"
      className={cn(baseStyles, variants[variant], className)}
    >
      <MessageCircle size={isFloating ? 28 : 20} className={cn(actualShowText ? "mr-2" : "")} />
      {actualShowText && <span>WhatsApp Us</span>}
    </Link>
  );
}
