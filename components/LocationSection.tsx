import { MapPin, Clock, Phone } from "lucide-react";

export function LocationSection() {
  return (
    <section className="bg-surface-dark text-white">
      <div className="grid grid-cols-1 lg:grid-cols-2">
        <div className="h-[400px] bg-gray-800 lg:h-auto w-full relative">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13631.428459424855!2d73.080775!3d31.442878!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzHCsDI2JzM0LjQiTiA3M8KwMDUnMDUuMSJF!5e0!3m2!1sen!2s!4v1611234567890!5m2!1sen!2s" 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen={false} 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
            title="Jeans Planet JP Map"
            className="absolute inset-0 opacity-80 mix-blend-luminosity"
          ></iframe>
        </div>
        
        <div className="p-12 md:p-16 lg:p-24 flex flex-col justify-center">
          <h2 className="font-heading font-extrabold text-3xl md:text-5xl text-white mb-10 tracking-tighter">
            VISIT OUR <span className="text-accent">STORE</span>
          </h2>
          
          <div className="space-y-8">
            <div className="flex items-start gap-4">
              <div className="bg-white/10 p-3 rounded-full flex-shrink-0 mt-1">
                <MapPin className="text-accent" size={24} />
              </div>
              <div>
                <h4 className="font-bold text-lg mb-1">Address</h4>
                <p className="text-gray-300 leading-relaxed max-w-sm font-medium">
                  Near Haqbaho Chowk, Millat Road,<br />
                  Faisalabad, Punjab, Pakistan
                </p>
              </div>
            </div>
            
            <div className="flex items-start gap-4">
              <div className="bg-white/10 p-3 rounded-full flex-shrink-0 mt-1">
                <Clock className="text-accent" size={24} />
              </div>
              <div>
                <h4 className="font-bold text-lg mb-1">Store Hours</h4>
                <p className="text-gray-300 leading-relaxed font-medium">
                  Monday - Sunday<br />
                  10:00 AM - 11:00 PM
                </p>
              </div>
            </div>
            
            <div className="flex items-start gap-4">
              <div className="bg-white/10 p-3 rounded-full flex-shrink-0 mt-1">
                <Phone className="text-accent" size={24} />
              </div>
              <div>
                <h4 className="font-bold text-lg mb-1">Contact</h4>
                <p className="text-gray-300 leading-relaxed font-medium">
                  <a href="tel:+923476915407" className="hover:text-accent transition-colors">+92 3476 91 54 07</a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
