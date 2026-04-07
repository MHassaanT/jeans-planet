import { notFound } from "next/navigation";
import { products } from "@/data/products";
import { ImageGallery } from "@/components/ImageGallery";
import { ProductDetailClient } from "./ProductDetailClient";
import { ProductCard } from "@/components/ProductCard";

export function generateStaticParams() {
  return products.map((p) => ({
    slug: p.slug,
  }));
}

export default function ProductPage({ params }: { params: { slug: string } }) {
  const product = products.find(p => p.slug === params.slug);
  
  if (!product) {
    notFound();
  }

  const relatedList = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-16 w-full flex-1">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 mb-24">
        {/* Left: Image Gallery */}
        <div className="w-full">
          <ImageGallery images={product.images} />
        </div>

        {/* Right: Details & Add to Cart via WhatsApp */}
        <div className="w-full">
          <ProductDetailClient product={product} />
        </div>
      </div>

      {/* Related Products */}
      {relatedList.length > 0 && (
        <div className="mt-24 border-t border-gray-100 pt-16">
          <h2 className="font-heading font-extrabold text-3xl text-surface-dark mb-8 tracking-tighter text-center">
            YOU MIGHT ALSO LIKE
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {relatedList.map(p => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
