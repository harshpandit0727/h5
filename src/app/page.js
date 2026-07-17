import Link from "next/link";
import { restaurantInfo, menuItems } from "../data/menu";
import { QRCodeSVG } from "qrcode.react";
import { Utensils, QrCode, ArrowRight, ChefHat, Clock } from "lucide-react";

export default function Home() {
  const highlights = menuItems.slice(0, 3); // Get top 3 items for highlights

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[70vh] flex items-center justify-center text-center px-4">
        <div
          className="absolute inset-0 z-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${restaurantInfo.heroImage})` }}
        />
        <div className="absolute inset-0 z-10 bg-black/60" /> {/* Dark overlay */}
        
        <div className="relative z-20 max-w-3xl mx-auto space-y-6">
          <h1 className="text-5xl md:text-7xl font-extrabold text-brand-cream drop-shadow-lg tracking-tight">
            {restaurantInfo.name}
          </h1>
          <p className="text-xl md:text-2xl text-stone-200 font-light">
            {restaurantInfo.tagline}
          </p>
          <div className="pt-8">
            <Link
              href="/menu"
              className="inline-flex items-center gap-2 bg-brand-gold hover:bg-amber-600 text-white px-8 py-4 rounded-full text-lg font-bold transition-transform hover:scale-105 shadow-xl"
            >
              <Utensils size={24} />
              View Menu & Order
            </Link>
          </div>
        </div>
      </section>

      {/* Scan to Order Section */}
      <section className="py-20 bg-brand-cream px-4">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1 space-y-6">
            <div className="inline-block bg-red-100 text-brand-red p-3 rounded-2xl mb-2">
              <QrCode size={32} />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-stone-900">
              Seamless Dining Experience
            </h2>
            <p className="text-lg text-stone-600 leading-relaxed">
              Skip the wait. Scan the QR code at your table to browse our digital menu, customize your order, and pay seamlessly right from your phone.
            </p>
            <ul className="space-y-4 pt-4">
              {[
                { icon: QrCode, text: "Scan the QR code on your table" },
                { icon: Utensils, text: "Browse our interactive digital menu" },
                { icon: ArrowRight, text: "Place order & pay online instantly" }
              ].map((step, i) => (
                <li key={i} className="flex items-center gap-3 text-stone-800 font-medium">
                  <span className="bg-brand-gold/20 text-brand-gold p-1.5 rounded-full">
                    <step.icon size={20} />
                  </span>
                  {step.text}
                </li>
              ))}
            </ul>
          </div>
          
          <div className="flex-1 flex justify-center">
            <div className="bg-white p-8 rounded-3xl shadow-2xl border-4 border-brand-red/10 flex flex-col items-center">
              <h3 className="text-xl font-bold mb-6 text-stone-800 text-center">Scan to test!</h3>
              <div className="bg-white p-2 rounded-xl">
                {/* Dynamically generates a QR for the current domain in a real app, hardcoded path for demo */}
                <QRCodeSVG
                  value={"https://gourmet-bites-demo.vercel.app/menu"}
                  size={200}
                  bgColor={"#ffffff"}
                  fgColor={"#7f1d1d"}
                  level={"Q"}
                  includeMargin={false}
                />
              </div>
              <p className="mt-6 text-sm text-stone-500 font-medium">Table #12</p>
            </div>
          </div>
        </div>
      </section>

      {/* Menu Highlights */}
      <section className="py-20 bg-white px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-stone-900 mb-4">Chef's Specials</h2>
            <div className="h-1 w-24 bg-brand-gold mx-auto rounded-full"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {highlights.map((item) => (
              <div key={item.id} className="group rounded-2xl overflow-hidden bg-brand-cream border border-stone-200 shadow-sm hover:shadow-xl transition-all duration-300">
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute top-4 right-4 bg-brand-red text-white px-3 py-1 rounded-full font-bold shadow-md">
                    ₹{item.price}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2 text-stone-900 group-hover:text-brand-red transition-colors">{item.name}</h3>
                  <p className="text-stone-600 text-sm line-clamp-2">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link
              href="/menu"
              className="inline-flex items-center gap-2 text-brand-red font-bold text-lg hover:text-red-900 transition-colors"
            >
              See Full Menu <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-stone-900 text-brand-cream px-4">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <ChefHat size={48} className="mx-auto text-brand-gold" />
          <h2 className="text-3xl md:text-4xl font-bold">Crafted with Passion</h2>
          <p className="text-lg text-stone-300 leading-relaxed max-w-2xl mx-auto">
            At {restaurantInfo.name}, we believe in serving more than just food. We serve experiences. 
            Our ingredients are locally sourced, our recipes are authentic, and our vibe is unmatched. 
            Come for the food, stay for the memories.
          </p>
          <div className="flex items-center justify-center gap-2 text-brand-gold font-medium pt-4">
            <Clock size={20} />
            <span>Open Daily: {restaurantInfo.hours}</span>
          </div>
        </div>
      </section>
    </div>
  );
}
