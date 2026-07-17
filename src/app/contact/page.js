import { restaurantInfo } from "../../data/menu";
import { MapPin, Phone, Clock, Mail } from "lucide-react";

export default function ContactPage() {
  return (
    <div className="min-h-[80vh] py-16 px-4 bg-white">
      <div className="max-w-5xl mx-auto">
        
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-extrabold text-stone-900 mb-4">Get in Touch</h1>
          <p className="text-stone-600 text-lg">We'd love to hear from you. Find us at the heart of the city.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          
          {/* Contact Info */}
          <div className="space-y-8">
            <div className="bg-stone-50 p-8 rounded-3xl border border-stone-100 shadow-sm flex flex-col gap-6">
              
              <div className="flex items-start gap-4">
                <div className="bg-brand-gold/20 p-3 rounded-full text-brand-gold">
                  <MapPin size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-stone-900 mb-1">Location</h3>
                  <p className="text-stone-600">{restaurantInfo.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-brand-red/20 p-3 rounded-full text-brand-red">
                  <Phone size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-stone-900 mb-1">Phone</h3>
                  <p className="text-stone-600">{restaurantInfo.phone}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-amber-100 p-3 rounded-full text-amber-600">
                  <Mail size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-stone-900 mb-1">Email</h3>
                  <p className="text-stone-600">hello@gourmetbites.com</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-stone-200 p-3 rounded-full text-stone-700">
                  <Clock size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-stone-900 mb-1">Hours</h3>
                  <p className="text-stone-600 font-medium">{restaurantInfo.hours}</p>
                  <p className="text-stone-500 text-sm">Open 7 days a week</p>
                </div>
              </div>

            </div>
          </div>

          {/* Map / Image Placeholder */}
          <div className="h-full min-h-[400px] bg-stone-100 rounded-3xl overflow-hidden relative border border-stone-200 shadow-inner group">
            <img 
              src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80" 
              alt="Restaurant facade" 
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors"></div>
            
            <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-md p-4 rounded-xl shadow-lg border border-white/20">
              <div className="flex items-center gap-3">
                <MapPin className="text-brand-red" size={24} />
                <p className="font-bold text-stone-900">Find us on the map</p>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
