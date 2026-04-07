"use client";
import { useState } from "react";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { SizeGuideModal } from "@/components/SizeGuideModal";
import { type Product } from "@/data/products";
import { ChevronDown, ChevronUp } from "lucide-react";

export function ProductDetailClient({ product }: { product: Product }) {
  const [selectedSize, setSelectedSize] = useState<string>("");
  const [selectedColor, setSelectedColor] = useState<string>(product.colors[0]);
  const [openAccordion, setOpenAccordion] = useState<string>("desc");

  const message = `Hi, I want to order:\n${product.name}\nSize: ${selectedSize || '(Please confirm)'}\nColor: ${selectedColor}\nPrice: PKR ${product.price}\nLink: https://jeansplanet.pk/shop/${product.slug}`;

  return (
    <div className="flex flex-col">
      {/* Product Header */}
      <h1 className="font-heading font-extrabold text-3xl md:text-4xl text-surface-dark mb-2 tracking-tighter">
        {product.name}
      </h1>
      <div className="flex items-center gap-3 mb-6">
        <span className="font-bold text-xl text-primary">PKR {product.price.toLocaleString()}</span>
        {product.originalPrice && (
          <span className="text-gray-400 line-through">PKR {product.originalPrice.toLocaleString()}</span>
        )}
        {product.isSale && (
          <span className="text-highlight text-xs font-bold px-2 py-0.5 border border-highlight/50 rounded">SALE</span>
        )}
      </div>

      <p className="text-gray-600 leading-relaxed mb-8">{product.description}</p>

      {/* Colors */}
      <div className="mb-6">
        <h3 className="text-sm font-bold text-gray-900 mb-3 tracking-wide">COLOR: <span className="font-normal text-gray-500">{selectedColor}</span></h3>
        <div className="flex flex-wrap gap-2">
          {product.colors.map(color => (
            <button 
              key={color}
              onClick={() => setSelectedColor(color)}
              className={`px-4 py-2 border text-sm font-medium transition-colors ${selectedColor === color ? 'border-surface-dark bg-surface-dark text-white' : 'border-gray-200 text-gray-700 hover:border-gray-400'}`}
            >
              {color}
            </button>
          ))}
        </div>
      </div>

      {/* Sizes */}
      <div className="mb-8">
        <div className="flex justify-between items-end mb-3">
          <h3 className="text-sm font-bold text-gray-900 tracking-wide">SIZE: <span className="font-normal text-gray-500">{selectedSize || 'Select a size'}</span></h3>
          <SizeGuideModal />
        </div>
        <div className="grid grid-cols-4 md:grid-cols-5 gap-2">
          {product.sizes.map(size => (
            <button 
              key={size}
              onClick={() => setSelectedSize(size)}
              className={`py-3 border text-sm font-bold transition-all ${selectedSize === size ? 'border-surface-dark bg-surface-dark text-white' : 'border-gray-200 text-gray-700 hover:border-gray-400 hover:shadow-sm'}`}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      {/* Order CTA */}
      <div className="mb-10 w-full">
        {!selectedSize ? (
           <button disabled className="w-full bg-gray-200 text-gray-400 py-4 font-bold rounded-lg cursor-not-allowed">
            PLEASE SELECT A SIZE
           </button>
        ) : (
          <WhatsAppButton 
            variant="solid" 
            className="w-full py-4 text-base shadow-[0_8px_20px_-10px_rgb(37,211,102,0.5)]" 
            message={message} 
            showText={true}
          />
        )}
        <p className="text-xs text-center text-gray-500 mt-4 italic">
          Clicking above will open WhatsApp with your chosen options. No payment needed yet.
        </p>
      </div>

      {/* Accordions */}
      <div className="border-t border-gray-200">
        <div className="border-b border-gray-200">
          <button 
            className="w-full py-4 flex justify-between items-center text-left font-bold text-sm tracking-wide text-gray-900 hover:text-accent transition-colors"
            onClick={() => setOpenAccordion(openAccordion === "desc" ? "" : "desc")}
          >
            DESCRIPTION & FIT
            {openAccordion === "desc" ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
          </button>
          {openAccordion === "desc" && (
            <div className="pb-4 text-sm text-gray-600 leading-relaxed animate-in slide-in-from-top-1">
              <p>Tailored specifically for comfort and style. Our jeans use premium blended cotton that allows you to move freely without material sagging.</p>
              <ul className="list-disc pl-4 mt-2 space-y-1">
                <li>Material: 98% Cotton, 2% Elastane</li>
                <li>Fit category: {product.category}</li>
                <li>5-pocket styling</li>
                <li>Reinforced stitching at stress points</li>
              </ul>
            </div>
          )}
        </div>

        <div className="border-b border-gray-200">
          <button 
            className="w-full py-4 flex justify-between items-center text-left font-bold text-sm tracking-wide text-gray-900 hover:text-accent transition-colors"
            onClick={() => setOpenAccordion(openAccordion === "care" ? "" : "care")}
          >
            CARE INSTRUCTIONS
            {openAccordion === "care" ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
          </button>
          {openAccordion === "care" && (
            <div className="pb-4 text-sm text-gray-600 leading-relaxed animate-in slide-in-from-top-1">
              <ul className="list-disc pl-4 space-y-1">
                <li>Machine wash cold with similar colors</li>
                <li>Wash inside out to preserve color</li>
                <li>Do not bleach</li>
                <li>Tumble dry low or line dry in shade</li>
                <li>Warm iron if needed (avoid ironing over prints or leather patches)</li>
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
