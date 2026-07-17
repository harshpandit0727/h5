import { restaurantInfo } from "../data/menu";

export default function Footer() {
  return (
    <footer className="bg-stone-900 text-stone-300 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-brand-gold text-xl font-bold mb-4">{restaurantInfo.name}</h3>
            <p className="mb-4">{restaurantInfo.tagline}</p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-brand-gold transition-colors font-semibold">FB</a>
              <a href="#" className="hover:text-brand-gold transition-colors font-semibold">IG</a>
              <a href="#" className="hover:text-brand-gold transition-colors font-semibold">X</a>
            </div>
          </div>
          <div>
            <h3 className="text-white text-lg font-semibold mb-4">Contact</h3>
            <p className="mb-2">{restaurantInfo.address}</p>
            <p>Phone: {restaurantInfo.phone}</p>
          </div>
          <div>
            <h3 className="text-white text-lg font-semibold mb-4">Hours</h3>
            <p>Everyday</p>
            <p className="text-brand-gold font-medium">{restaurantInfo.hours}</p>
          </div>
        </div>
        <div className="border-t border-stone-700 mt-8 pt-8 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} {restaurantInfo.name}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
