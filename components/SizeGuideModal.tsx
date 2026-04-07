"use client";
import { useState } from "react";
import { X } from "lucide-react";

export function SizeGuideModal() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button 
        onClick={() => setIsOpen(true)}
        className="text-xs font-bold text-gray-500 underline underline-offset-4 hover:text-black transition-colors"
      >
        Size Guide
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-lg w-full max-w-lg shadow-xl overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="flex justify-between items-center p-6 border-b border-gray-100">
              <h2 className="font-heading font-extrabold text-2xl tracking-tighter text-surface-dark">SIZE GUIDE</h2>
              <button onClick={() => setIsOpen(false)} className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-500">
                <X size={20} />
              </button>
            </div>
            
            <div className="p-6 overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-3 font-bold text-gray-900 border-b border-gray-100">Size</th>
                    <th className="px-4 py-3 font-bold text-gray-900 border-b border-gray-100">Waist (in)</th>
                    <th className="px-4 py-3 font-bold text-gray-900 border-b border-gray-100">Inseam (in)</th>
                    <th className="px-4 py-3 font-bold text-gray-900 border-b border-gray-100">Hip (in)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  <tr><td className="px-4 py-3 font-bold text-surface-dark">28</td><td className="px-4 py-3 text-gray-600">28.5</td><td className="px-4 py-3 text-gray-600">30/32</td><td className="px-4 py-3 text-gray-600">35</td></tr>
                  <tr><td className="px-4 py-3 font-bold text-surface-dark">30</td><td className="px-4 py-3 text-gray-600">30.5</td><td className="px-4 py-3 text-gray-600">30/32</td><td className="px-4 py-3 text-gray-600">37</td></tr>
                  <tr><td className="px-4 py-3 font-bold text-surface-dark">32</td><td className="px-4 py-3 text-gray-600">32.5</td><td className="px-4 py-3 text-gray-600">32/34</td><td className="px-4 py-3 text-gray-600">39</td></tr>
                  <tr><td className="px-4 py-3 font-bold text-surface-dark">34</td><td className="px-4 py-3 text-gray-600">34.5</td><td className="px-4 py-3 text-gray-600">32/34</td><td className="px-4 py-3 text-gray-600">41</td></tr>
                  <tr><td className="px-4 py-3 font-bold text-surface-dark">36</td><td className="px-4 py-3 text-gray-600">36.5</td><td className="px-4 py-3 text-gray-600">32/34</td><td className="px-4 py-3 text-gray-600">43</td></tr>
                  <tr><td className="px-4 py-3 font-bold text-surface-dark">38</td><td className="px-4 py-3 text-gray-600">38.5</td><td className="px-4 py-3 text-gray-600">32/34</td><td className="px-4 py-3 text-gray-600">45</td></tr>
                </tbody>
              </table>
              <p className="mt-6 text-xs text-gray-500 italic">Measurements are approximate and can vary slightly between styles. If you're between sizes, we recommend sizing up.</p>
            </div>
            
            <div className="bg-gray-50 border-t border-gray-100 p-4 w-full flex justify-end">
              <button onClick={() => setIsOpen(false)} className="bg-surface-dark text-white font-bold py-2 px-6 rounded text-sm hover:bg-black transition-colors">
                CLOSE
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
