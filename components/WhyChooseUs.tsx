import { CheckCircle, Clock, Truck, MessageCircle } from "lucide-react";

export function WhyChooseUs() {
  const blocks = [
    {
      icon: <CheckCircle className="text-accent mb-4" size={36} />,
      title: "Curated Denim Selection",
      description: "Only quality jeans, no fakes. Premium materials sourced globally."
    },
    {
      icon: <Clock className="text-accent mb-4" size={36} />,
      title: "Open Until 11 PM",
      description: "Shop after work, every day. We're here when you need us."
    },
    {
      icon: <Truck className="text-accent mb-4" size={36} />,
      title: "City-Wide Delivery",
      description: "Cash on delivery available anywhere in Faisalabad."
    },
    {
      icon: <MessageCircle className="text-accent mb-4" size={36} />,
      title: "WhatsApp Order in 60s",
      description: "Direct ordering, no complex apps needed. Fast & simple."
    }
  ];

  return (
    <section className="bg-background py-16 md:py-24 border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-center md:text-left text-text-main">
          {blocks.map((block, i) => (
            <div key={i} className="flex flex-col items-center md:items-start p-8 bg-white rounded-2xl shadow-[0_4px_30px_-10px_rgba(0,0,0,0.05)] border border-gray-100 transition-transform duration-300 hover:-translate-y-1 hover:shadow-[0_10px_40px_-10px_rgba(0,0,0,0.08)]">
              {block.icon}
              <h3 className="font-heading font-extrabold text-xl mb-3 tracking-wide">{block.title}</h3>
              <p className="text-sm font-medium text-gray-500 leading-relaxed text-balance">{block.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
