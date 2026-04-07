import Link from "next/link";
import { type Product } from "@/data/products";
import { WhatsAppButton } from "./WhatsAppButton";

export function ProductCard({ product }: { product: Product }) {
  const whatsappMessage = `Hi, I want to order:\n${product.name}\nPrice: PKR ${product.price}\nLink: https://jeansplanet.pk/shop/${product.slug}`;

  return (
    <div className="group flex flex-col bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow h-full">
      <Link href={`/shop/${product.slug}`} className="relative aspect-[3/4] overflow-hidden bg-gray-100 w-full block">
        {product.isSale && (
          <span className="absolute top-2 left-2 z-10 bg-highlight text-white text-xs font-bold px-2 py-1 rounded">
            SALE
          </span>
        )}
        {product.isNew && !product.isSale && (
          <span className="absolute top-2 left-2 z-10 bg-accent text-black text-xs font-bold px-2 py-1 rounded">
            NEW
          </span>
        )}
        
        <div 
          className="absolute inset-0 bg-cover bg-center transition-opacity duration-300 opacity-100 group-hover:opacity-0"
          style={{ backgroundImage: `url(${product.images[0]})` }}
        />
        {product.images[1] && (
          <div 
            className="absolute inset-0 bg-cover bg-center transition-opacity duration-300 opacity-0 group-hover:opacity-100 scale-105"
            style={{ backgroundImage: `url(${product.images[1]})` }}
          />
        )}
      </Link>
      
      <div className="p-4 flex flex-col flex-1">
        <div className="flex justify-between items-start mb-1">
          <Link href={`/shop/${product.slug}`} className="font-heading font-bold text-gray-900 group-hover:text-accent transition-colors line-clamp-1">
            {product.name}
          </Link>
        </div>
        
        <div className="flex items-center gap-2 mb-3">
          <span className="font-bold text-primary">PKR {product.price.toLocaleString()}</span>
          {product.originalPrice && (
            <span className="text-xs text-gray-400 line-through">PKR {product.originalPrice.toLocaleString()}</span>
          )}
        </div>

        <div className="flex flex-wrap gap-1 mb-4 hidden md:flex">
          {product.sizes.map(size => (
            <span key={size} className="text-[10px] bg-gray-50 text-gray-600 px-1.5 py-0.5 rounded border border-gray-200">
              {size}
            </span>
          ))}
        </div>
        
        <div className="mt-auto pt-2 flex flex-col gap-2">
          <WhatsAppButton 
            variant="outline" 
            className="w-full text-xs py-2 h-auto" 
            message={whatsappMessage}
          />
        </div>
      </div>
    </div>
  );
}
