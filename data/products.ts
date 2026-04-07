export interface Product {
  id: string;
  slug: string;
  name: string;
  price: number;
  originalPrice?: number;
  category: "Men" | "Women" | "Western Tops" | "Accessories";
  sizes: string[];
  colors: string[];
  images: string[];
  description: string;
  inStock: boolean;
  isNew?: boolean;
  isSale?: boolean;
}

export const products: Product[] = [
  {
    id: "1",
    slug: "slim-fit-dark-indigo-jeans",
    name: "Slim Fit Dark Indigo Jeans",
    price: 2800,
    originalPrice: 3500,
    category: "Men",
    sizes: ["30", "32", "34", "36"],
    colors: ["Dark Indigo"],
    images: ["/placeholder-1.webp", "/placeholder-2.webp"],
    description: "Premium cotton blend slim fit jeans for everyday comfort. Features classic 5-pocket styling and signature stitching.",
    inStock: true,
    isNew: true,
    isSale: true,
  },
  {
    id: "2",
    slug: "regular-fit-black-denim",
    name: "Regular Fit Black Denim",
    price: 2500,
    category: "Men",
    sizes: ["28", "30", "32", "34", "36", "38"],
    colors: ["Black"],
    images: ["/placeholder-3.webp", "/placeholder-4.webp"],
    description: "Versatile black denim with a comfortable regular fit. Perfect for casual wear and robust construction.",
    inStock: true,
    isNew: true,
  },
  {
    id: "3",
    slug: "relaxed-bootcut-blue-jeans",
    name: "Relaxed Bootcut Blue Jeans",
    price: 3200,
    category: "Men",
    sizes: ["32", "34", "36", "38", "40"],
    colors: ["Vintage Blue"],
    images: ["/placeholder-5.webp", "/placeholder-6.webp"],
    description: "A throwback style that feels modern. Our bootcut features a relaxed thigh and widens slightly from knee to ankle.",
    inStock: true,
  },
  {
    id: "4",
    slug: "womens-high-waist-skinny",
    name: "Women's High-Waist Skinny",
    price: 2600,
    category: "Women",
    sizes: ["26", "28", "30", "32"],
    colors: ["Light Blue"],
    images: ["/placeholder-7.webp", "/placeholder-8.webp"],
    description: "Flattering high-waist jeans designed to hug your curves with stretch comfort built right into the fabric.",
    inStock: true,
    isNew: true,
  },
  {
    id: "5",
    slug: "acid-wash-loose-fit",
    name: "Acid Wash Loose Fit",
    price: 2900,
    category: "Women",
    sizes: ["28", "30", "32"],
    colors: ["Acid Wash"],
    images: ["/placeholder-9.webp", "/placeholder-10.webp"],
    description: "Add a retro vibe to your wardrobe with this loose-fit acid-washed denim. Great structure and edge.",
    inStock: true,
  },
  {
    id: "6",
    slug: "cargo-denim-pants",
    name: "Cargo Denim Pants",
    price: 3500,
    category: "Western Tops",
    sizes: ["30", "32", "34", "36"],
    colors: ["Olive", "Black"],
    images: ["/placeholder-1.webp", "/placeholder-3.webp"],
    description: "Utility meets style. Denim cargo pants with multi-purpose pockets for an urban streetwear aesthetic.",
    inStock: true,
    isNew: true,
  },
  {
    id: "7",
    slug: "stretch-slim-fit-grey",
    name: "Stretch Slim Fit Grey",
    price: 2700,
    category: "Men",
    sizes: ["30", "32", "34", "36"],
    colors: ["Grey"],
    images: ["/placeholder-2.webp", "/placeholder-4.webp"],
    description: "Sleek grey denim with added elastane for maximum mobility without losing shape over time.",
    inStock: true,
  },
  {
    id: "8",
    slug: "classic-5-pocket-blue",
    name: "Classic 5-Pocket Blue",
    price: 2400,
    category: "Men",
    sizes: ["30", "32", "34", "36", "38"],
    colors: ["Classic Blue"],
    images: ["/placeholder-5.webp", "/placeholder-7.webp"],
    description: "The timeless classic. A standard 5-pocket blue jean that works with literally any shirt in your closet.",
    inStock: true,
  }
];
