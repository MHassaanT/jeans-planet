import { products } from "@/data/products";
import { ProductGrid } from "@/components/ProductGrid";
import { FilterSidebar } from "@/components/FilterSidebar";

export const metadata = {
  title: "Shop Full Collection | Jeans Planet JP"
};

export default function Shop() {
  const categories = ["Men", "Women", "Western Tops", "Accessories"];
  const sizes = ["26", "28", "30", "32", "34", "36", "38", "40", "42"];
  const colors = ["Black", "Classic Blue", "Dark Indigo", "Light Blue", "Acid Wash", "Grey", "Olive"];

  // Note: For a real app, filtering logic would tie FilterSidebar state to a URL query param,
  // which this server component would read and pass down to ProductGrid.
  // For this static demo, we will render all products.

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-16 w-full flex-1">
      <div className="mb-8 border-b border-gray-200 pb-8">
        <h1 className="font-heading font-extrabold text-4xl md:text-5xl text-surface-dark mb-4 tracking-tighter">
          ALL PRODUCTS
        </h1>
        <p className="text-gray-500 font-medium">Showing {products.length} results</p>
      </div>

      <div className="flex flex-col md:flex-row gap-8 lg:gap-12 items-start">
        <div className="w-full md:w-56 lg:w-64 shrink-0">
          <FilterSidebar 
            categories={categories} 
            sizes={sizes} 
            colors={colors}
          />
        </div>
        
        <div className="flex-1 w-full relative">
          <div className="flex justify-end items-center mb-6 hidden md:flex relative z-10">
            <div className="text-sm font-bold text-gray-500">
              Sort by: <span className="text-surface-dark cursor-pointer ml-1 underline underline-offset-4">New Arrivals</span>
            </div>
          </div>
          <ProductGrid products={products} />
        </div>
      </div>
    </div>
  );
}
