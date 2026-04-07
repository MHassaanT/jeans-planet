"use client";
import { useState } from "react";
import { ProductCard } from "./ProductCard";
import { products } from "@/data/products";

const filters = ["All", "Men", "Women", "Sale"];

export function NewArrivals() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredProducts = products.filter(p => {
    if (activeFilter === "All") return true;
    if (activeFilter === "Sale") return p.isSale;
    return p.category === activeFilter || p.category.includes(activeFilter);
  }).slice(0, 8);

  return (
    <section className="py-16 md:py-24 bg-surface-dark overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 md:mb-12">
          <div>
            <h2 className="font-heading font-extrabold text-3xl md:text-4xl text-white mb-2">NEW ARRIVALS</h2>
            <p className="text-gray-400">The latest drops in Faisalabad's denim style.</p>
          </div>
          
          <div className="flex gap-2 mt-6 md:mt-0 overflow-x-auto pb-2 scrollbar-none hide-scrollbar">
            {filters.map(filter => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-5 py-2 rounded-full text-sm font-bold whitespace-nowrap transition-colors ${
                  activeFilter === filter 
                    ? "bg-accent text-black" 
                    : "bg-white/10 text-white hover:bg-white/20"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <div className="flex overflow-x-auto gap-4 md:gap-6 pb-8 snap-x snap-mandatory hide-scrollbar group/scroll">
          {filteredProducts.map(product => (
            <div key={product.id} className="min-w-[240px] md:min-w-[280px] max-w-[300px] flex-none snap-start">
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
