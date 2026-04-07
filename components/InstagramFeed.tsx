import { Camera } from "lucide-react";

const images = [
  "/placeholder-ig-1.webp",
  "/placeholder-ig-2.webp",
  "/placeholder-ig-3.webp",
  "/placeholder-ig-4.webp",
  "/placeholder-ig-5.webp",
  "/placeholder-ig-6.webp",
];

export function InstagramFeed() {
  return (
    <section className="bg-white">
      <div className="flex flex-col items-center justify-center py-12 px-4 shadow-[0_-1px_10px_rgba(0,0,0,0.02)]">
        <h2 className="font-heading font-extrabold text-2xl flex items-center gap-2 text-surface-dark mb-2 tracking-tighter">
          <Camera size={24} /> FOLLOW US ON INSTAGRAM
        </h2>
        <a href="https://instagram.com" className="text-gray-500 hover:text-accent font-medium tracking-wide transition-colors">@JeansPlanetJP</a>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 w-full">
        {images.map((img, i) => (
          <a key={i} href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="relative group aspect-square overflow-hidden bg-gray-100 block w-full">
            <div 
              className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
              style={{ backgroundImage: `url(${img})` }}
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-center justify-center">
              <Camera className="text-white opacity-0 group-hover:opacity-100 transition-opacity transform scale-50 group-hover:scale-100 duration-300" size={32} />
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
