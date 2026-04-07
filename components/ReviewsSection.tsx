import { Star } from "lucide-react";

const reviews = [
  { name: "Ali R.", location: "Madina Town", text: "Best jeans I've bought in Faisalabad. The material is premium and the delivery was super fast.", rating: 5 },
  { name: "Hassan Q.", location: "Gulberg Colony", text: "Love that they are open till 11 PM. Dropped by after work and found amazing regular fit denim.", rating: 5 },
  { name: "Zainab B.", location: "Peoples Colony", text: "Ordered high-waist skinny jeans via WhatsApp. They fit perfectly and the quality is outstanding.", rating: 5 },
];

export function ReviewsSection() {
  return (
    <section className="bg-background py-16 md:py-24 border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-heading font-extrabold text-3xl md:text-4xl text-surface-dark mb-4 tracking-tighter">
            WHAT OUR CUSTOMERS SAY
          </h2>
          <p className="text-gray-500 font-medium">Real reviews from our community in Faisalabad.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((review, i) => (
            <div key={i} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col h-full">
              <div className="flex gap-1 mb-4">
                {[...Array(review.rating)].map((_, j) => (
                  <Star key={j} className="fill-accent text-accent" size={18} />
                ))}
              </div>
              <p className="text-gray-700 italic flex-1 leading-relaxed mb-6">"{review.text}"</p>
              <div>
                <p className="font-bold text-surface-dark font-heading">{review.name}</p>
                <p className="text-xs text-gray-500 font-medium">{review.location}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
