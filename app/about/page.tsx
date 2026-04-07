import { CheckCircle } from "lucide-react";

export const metadata = {
  title: "About Us | Jeans Planet JP"
};

export default function About() {
  return (
    <div className="w-full flex-1 mb-16">
      {/* Hero */}
      <section className="relative h-[400px] flex items-center justify-center bg-surface-dark overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-40 mix-blend-overlay"
          style={{ backgroundImage: "url('/placeholder-store-interior.webp')" }}
        />
        <div className="relative z-10 text-center px-4">
          <h1 className="font-heading font-extrabold text-5xl md:text-6xl text-white mb-4 tracking-tighter">OUR STORY</h1>
          <p className="text-white text-lg max-w-2xl font-medium text-balance">
            Jeans Planet JP was born on Millat Road with one mission — bring premium denim within reach of every Faisalabadi.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="prose prose-lg text-gray-600 max-w-none">
          <p className="text-xl md:text-2xl font-medium text-surface-dark mb-8 leading-relaxed">
            We started with a simple observation: finding high-quality, well-fitting jeans locally was too difficult. People had to choose between overpriced brands in malls or uncertain quality everywhere else. We decided to bridge that gap.
          </p>
          <p className="mb-8">
            Today, Jeans Planet JP stands as Faisalabad's premier destination for denim and western wear. We meticulously source our fabrics and oversee our stitching to ensure that every pair of jeans that leaves our store feels custom-made for you.
          </p>
          
          <h2 className="font-heading font-bold text-3xl text-surface-dark mt-16 mb-8 tracking-tighter">OUR CORE VALUES</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            <div className="bg-gray-50 p-6 rounded-lg border border-gray-100">
              <CheckCircle className="text-accent mb-4" size={32} />
              <h3 className="font-bold text-xl mb-3 text-surface-dark">Uncompromising Quality</h3>
              <p className="text-sm">We believe that a good pair of jeans should last years, not months. We handpick every fabric that makes it to our shelves.</p>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg border border-gray-100">
              <CheckCircle className="text-accent mb-4" size={32} />
              <h3 className="font-bold text-xl mb-3 text-surface-dark">True Affordability</h3>
              <p className="text-sm">Premium doesn't have to mean out-of-reach. By managing our supply chain, we pass the savings directly to our community.</p>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg border border-gray-100">
              <CheckCircle className="text-accent mb-4" size={32} />
              <h3 className="font-bold text-xl mb-3 text-surface-dark">Community First</h3>
              <p className="text-sm">Faisalabad is our home. We stay open late till 11 PM and offer cash on delivery to serve our neighborhood better.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
