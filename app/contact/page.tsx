"use client";
import { useState } from "react";
import { MapPin, Clock, Phone, MessageCircle } from "lucide-react";
import { WhatsAppButton } from "@/components/WhatsAppButton";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", phone: "", message: "" });

  const handleWhatsAppSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Hi, my name is ${formData.name}.\nPhone: ${formData.phone}\nMessage: ${formData.message}`;
    window.open(`https://wa.me/923476915407?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 w-full flex-1">
      <div className="text-center mb-16">
        <h1 className="font-heading font-extrabold text-4xl md:text-6xl text-surface-dark mb-4 tracking-tighter">
          GET IN TOUCH
        </h1>
        <p className="text-gray-500 font-medium max-w-2xl mx-auto">
          Have a question about a product or need help finding your size? We're here to help. Reach out to us via WhatsApp, phone, or visit our store.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 mb-24">
        {/* Left: Contact Info */}
        <div className="space-y-12">
          <div className="flex gap-4">
            <div className="bg-gray-100 p-4 rounded-full flex-shrink-0 h-14 w-14 flex items-center justify-center">
              <MessageCircle className="text-accent" size={24} />
            </div>
            <div>
              <h3 className="font-heading font-bold text-xl mb-2 text-surface-dark">WhatsApp Us</h3>
              <p className="text-gray-600 mb-4 text-sm leading-relaxed">The fastest way to reach us. We usually reply within minutes during store hours.</p>
              <WhatsAppButton variant="outline" message="Hi! I have a question about Jeans Planet." />
            </div>
          </div>
          
          <div className="flex gap-4">
            <div className="bg-gray-100 p-4 rounded-full flex-shrink-0 h-14 w-14 flex items-center justify-center">
              <Phone className="text-accent" size={24} />
            </div>
            <div>
              <h3 className="font-heading font-bold text-xl mb-2 text-surface-dark">Call Us Directly</h3>
              <p className="text-gray-600 mb-4 text-sm leading-relaxed">Would you rather speak to someone? Feel free to give us a call.</p>
              <a href="tel:+923476915407" className="inline-flex font-bold text-surface-dark hover:text-accent transition-colors">+92 3476 91 54 07</a>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="bg-gray-100 p-4 rounded-full flex-shrink-0 h-14 w-14 flex items-center justify-center">
              <MapPin className="text-accent" size={24} />
            </div>
            <div>
              <h3 className="font-heading font-bold text-xl mb-2 text-surface-dark">Visit Our Store</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Near Haqbaho Chowk, Millat Road,<br />
                Faisalabad, Punjab, Pakistan
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="bg-gray-100 p-4 rounded-full flex-shrink-0 h-14 w-14 flex items-center justify-center">
              <Clock className="text-accent" size={24} />
            </div>
            <div>
              <h3 className="font-heading font-bold text-xl mb-2 text-surface-dark">Store Hours</h3>
              <table className="text-sm text-gray-600 w-full max-w-[200px]">
                <tbody>
                  <tr><td className="py-1">Monday</td><td className="py-1 font-medium text-right">10 AM - 11 PM</td></tr>
                  <tr><td className="py-1">Tuesday</td><td className="py-1 font-medium text-right">10 AM - 11 PM</td></tr>
                  <tr><td className="py-1">Wednesday</td><td className="py-1 font-medium text-right">10 AM - 11 PM</td></tr>
                  <tr><td className="py-1">Thursday</td><td className="py-1 font-medium text-right">10 AM - 11 PM</td></tr>
                  <tr><td className="py-1">Friday</td><td className="py-1 font-medium text-right">10 AM - 11 PM</td></tr>
                  <tr><td className="py-1">Saturday</td><td className="py-1 font-medium text-right">10 AM - 11 PM</td></tr>
                  <tr><td className="py-1 text-accent font-bold">Sunday</td><td className="py-1 font-bold text-accent text-right">10 AM - 11 PM</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right: Form */}
        <div className="bg-white p-8 md:p-10 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100">
          <h3 className="font-heading font-bold text-2xl mb-6 text-surface-dark tracking-tighter">Send an Inquiry</h3>
          <form onSubmit={handleWhatsAppSubmit} className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-sm font-bold text-gray-700 mb-2 tracking-wide">NAME</label>
              <input 
                type="text" 
                id="name" 
                required
                value={formData.name}
                onChange={e => setFormData({...formData, name: e.target.value})}
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-surface-dark focus:border-transparent outline-none transition-all"
                placeholder="Ali Khan"
              />
            </div>
            <div>
              <label htmlFor="phone" className="block text-sm font-bold text-gray-700 mb-2 tracking-wide">PHONE NUMBER</label>
              <input 
                type="tel" 
                id="phone" 
                required
                value={formData.phone}
                onChange={e => setFormData({...formData, phone: e.target.value})}
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-surface-dark focus:border-transparent outline-none transition-all"
                placeholder="0300 0000000"
              />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-bold text-gray-700 mb-2 tracking-wide">YOUR MESSAGE</label>
              <textarea 
                id="message" 
                required
                rows={4}
                value={formData.message}
                onChange={e => setFormData({...formData, message: e.target.value})}
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-surface-dark focus:border-transparent outline-none transition-all resize-none"
                placeholder="How can we help you?"
              ></textarea>
            </div>
            <button 
              type="submit" 
              className="w-full bg-surface-dark hover:bg-black text-white font-bold py-4 rounded-lg transition-colors flex items-center justify-center gap-2 tracking-wider"
            >
              <MessageCircle size={20} />
              SUBMIT VIA WHATSAPP
            </button>
          </form>
        </div>
      </div>

      {/* Map */}
      <div className="h-[400px] w-full rounded-2xl overflow-hidden bg-gray-200 shadow-sm border border-gray-100">
        <iframe 
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13631.428459424855!2d73.080775!3d31.442878!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzHCsDI2JzM0LjQiTiA3M8KwMDUnMDUuMSJF!5e0!3m2!1sen!2s!4v1611234567890!5m2!1sen!2s" 
          width="100%" 
          height="100%" 
          style={{ border: 0 }} 
          allowFullScreen={false} 
          loading="lazy" 
          referrerPolicy="no-referrer-when-downgrade"
          title="Jeans Planet JP Map"
        ></iframe>
      </div>
    </div>
  );
}
