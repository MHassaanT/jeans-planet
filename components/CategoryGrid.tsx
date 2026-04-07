import Link from "next/link";

const categories = [
  { name: "Men's Jeans", image: "/placeholder-cat-1.webp", href: "/shop?category=Men" },
  { name: "Women's Jeans", image: "/placeholder-cat-2.webp", href: "/shop?category=Women" },
  { name: "Western Tops", image: "/placeholder-cat-3.webp", href: "/shop?category=Western Tops" },
  { name: "Accessories", image: "/placeholder-cat-4.webp", href: "/shop?category=Accessories" },
];

export function CategoryGrid() {
  return (
    <section className="bg-background py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {categories.map((category) => (
            <Link 
              key={category.name} 
              href={category.href}
              className="group relative h-64 md:h-96 overflow-hidden bg-gray-200 rounded-lg flex items-end"
            >
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                style={{ backgroundImage: `url(${category.image})` }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity"></div>
              </div>
              <div className="relative w-full p-4 md:p-6 pb-6 md:pb-8">
                <h3 className="font-heading font-bold text-lg md:text-2xl text-white tracking-wide">
                  {category.name}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
