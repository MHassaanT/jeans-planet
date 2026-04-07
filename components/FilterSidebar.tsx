"use client";
import { useState } from "react";
import { ChevronDown, Filter, X } from "lucide-react";

interface FilterSidebarProps {
  categories: string[];
  sizes: string[];
  colors: string[];
  onFilterChange?: (filters: any) => void;
  className?: string;
}

export function FilterSidebar({ categories, sizes, colors, onFilterChange, className }: FilterSidebarProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className={className}>
      {/* Mobile Filter Button */}
      <button 
        className="md:hidden flex items-center gap-2 mb-6 font-bold bg-white px-4 py-2 rounded-lg border border-gray-200 w-full justify-center"
        onClick={() => setIsOpen(true)}
      >
        <Filter size={18} /> FILTER & SORT
      </button>

      {/* Sidebar Content */}
      <div className={`
        fixed inset-0 z-50 bg-white md:bg-transparent md:static md:block
        ${isOpen ? "block animate-in slide-in-from-bottom-full md:animate-none" : "hidden"}
      `}>
        <div className="flex flex-col h-full overflow-y-auto p-6 md:p-0 bg-white md:bg-transparent">
          <div className="flex justify-between items-center mb-8 md:hidden pb-4 border-b border-gray-200">
            <h2 className="font-heading font-bold text-2xl">Filters</h2>
            <button onClick={() => setIsOpen(false)} className="p-2 bg-gray-100 rounded-full"><X size={20} /></button>
          </div>

          <div className="space-y-8">
            <div>
              <h3 className="font-bold mb-4 flex justify-between items-center tracking-wide">
                CATEGORIES <ChevronDown size={16} />
              </h3>
              <div className="space-y-3">
                {categories.map(cat => (
                  <label key={cat} className="flex items-center gap-3 cursor-pointer group">
                    <input type="checkbox" className="w-5 h-5 rounded border-gray-300 text-accent focus:ring-accent accent-accent" />
                    <span className="text-gray-700 font-medium group-hover:text-black transition-colors">{cat}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="border-t border-gray-200 pt-8">
              <h3 className="font-bold mb-4 flex justify-between items-center tracking-wide">
                SIZES <ChevronDown size={16} />
              </h3>
              <div className="grid grid-cols-4 gap-2">
                {sizes.map(size => (
                  <button key={size} className="border border-gray-200 rounded py-2 text-sm font-medium text-gray-600 hover:border-black hover:text-black transition-all">
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <div className="border-t border-gray-200 pt-8">
              <h3 className="font-bold mb-4 flex justify-between items-center tracking-wide">
                COLORS <ChevronDown size={16} />
              </h3>
              <div className="space-y-3">
                {colors.map(color => (
                  <label key={color} className="flex items-center gap-3 cursor-pointer group">
                    <input type="checkbox" className="w-5 h-5 rounded border-gray-300 text-accent focus:ring-accent accent-accent" />
                    <span className="text-gray-700 font-medium group-hover:text-black transition-colors">{color}</span>
                  </label>
                ))}
              </div>
            </div>
            
            <div className="border-top border-gray-200 pt-8 mt-auto md:hidden sticky bottom-0 bg-white pb-4">
              <button 
                className="w-full bg-surface-dark text-white font-bold py-4 rounded-md tracking-widest text-sm"
                onClick={() => setIsOpen(false)}
              >
                SHOW RESULTS
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
