"use client";

import { useState } from "react";
import { menuItems, menuCategories } from "../../data/menu";
import { ShoppingBag, Plus, Minus, X } from "lucide-react";
import { useRouter } from "next/navigation";

export default function MenuPage() {
  const [cart, setCart] = useState({});
  const [isCartOpen, setIsCartOpen] = useState(false);
  const router = useRouter();

  const handleAddToCart = (item) => {
    setCart((prev) => ({
      ...prev,
      [item.id]: {
        ...item,
        quantity: (prev[item.id]?.quantity || 0) + 1,
      },
    }));
    if (!isCartOpen) setIsCartOpen(true);
  };

  const handleRemoveFromCart = (itemId) => {
    setCart((prev) => {
      const newCart = { ...prev };
      if (newCart[itemId]?.quantity > 1) {
        newCart[itemId].quantity -= 1;
      } else {
        delete newCart[itemId];
      }
      return newCart;
    });
  };

  const totalItems = Object.values(cart).reduce((sum, item) => sum + item.quantity, 0);
  const totalAmount = Object.values(cart).reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handlePlaceOrder = () => {
    // Navigate to payment page and pass total amount (in a real app you'd use context/state manager)
    if (totalAmount > 0) {
      router.push(`/payment?amount=${totalAmount}`);
    }
  };

  return (
    <div className="min-h-screen bg-stone-50 pb-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-extrabold text-stone-900 mb-4">Our Digital Menu</h1>
          <p className="text-stone-600">Freshly prepared, just for you.</p>
        </div>

        {/* Categories & Items */}
        <div className="space-y-16">
          {menuCategories.map((category) => {
            const itemsInCategory = menuItems.filter((item) => item.category === category);
            if (itemsInCategory.length === 0) return null;

            return (
              <div key={category} className="scroll-mt-24" id={category.toLowerCase()}>
                <h2 className="text-3xl font-bold text-brand-red border-b-2 border-red-100 pb-2 mb-6">
                  {category}
                </h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {itemsInCategory.map((item) => (
                    <div key={item.id} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md border border-stone-100 transition-shadow flex flex-col">
                      <div className="relative h-48">
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                        <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full font-bold text-brand-red shadow-sm">
                          ₹{item.price}
                        </div>
                      </div>
                      
                      <div className="p-5 flex-grow flex flex-col">
                        <h3 className="text-xl font-bold text-stone-900 mb-2">{item.name}</h3>
                        <p className="text-stone-500 text-sm mb-4 flex-grow line-clamp-2">{item.description}</p>
                        
                        <div className="mt-auto pt-4 border-t border-stone-100">
                          {cart[item.id] ? (
                            <div className="flex items-center justify-between bg-brand-cream rounded-full p-1 border border-brand-gold/30">
                              <button 
                                onClick={() => handleRemoveFromCart(item.id)}
                                className="w-8 h-8 flex items-center justify-center rounded-full bg-white text-brand-red shadow-sm hover:bg-stone-50"
                              >
                                <Minus size={16} />
                              </button>
                              <span className="font-bold text-stone-800 w-8 text-center">{cart[item.id].quantity}</span>
                              <button 
                                onClick={() => handleAddToCart(item)}
                                className="w-8 h-8 flex items-center justify-center rounded-full bg-brand-red text-white shadow-sm hover:bg-red-900"
                              >
                                <Plus size={16} />
                              </button>
                            </div>
                          ) : (
                            <button
                              onClick={() => handleAddToCart(item)}
                              className="w-full py-2.5 rounded-full bg-brand-gold hover:bg-amber-600 text-white font-bold transition-colors shadow-sm flex justify-center items-center gap-2"
                            >
                              <Plus size={18} /> Add to Cart
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Floating Cart Button (Mobile mainly) */}
      {totalItems > 0 && (
        <button
          onClick={() => setIsCartOpen(!isCartOpen)}
          className="fixed bottom-6 right-6 md:hidden z-40 bg-brand-red text-white p-4 rounded-full shadow-2xl flex items-center justify-center"
        >
          <div className="relative">
            <ShoppingBag size={28} />
            <span className="absolute -top-2 -right-2 bg-brand-gold text-white text-xs font-bold w-6 h-6 flex items-center justify-center rounded-full border-2 border-brand-red">
              {totalItems}
            </span>
          </div>
        </button>
      )}

      {/* Cart Sidebar / Bottom Sheet */}
      {isCartOpen && (
        <>
          {/* Backdrop */}
          <div 
            className="fixed inset-0 bg-black/40 z-40 md:hidden" 
            onClick={() => setIsCartOpen(false)}
          />
          
          {/* Sidebar */}
          <div className="fixed inset-y-0 right-0 z-50 w-full md:w-96 bg-white shadow-2xl flex flex-col transform transition-transform duration-300 translate-x-0 md:translate-x-0 bottom-0 top-auto md:top-0 h-[80vh] md:h-full rounded-t-3xl md:rounded-none">
            
            <div className="p-5 border-b border-stone-100 flex justify-between items-center bg-brand-cream/50 md:rounded-none rounded-t-3xl">
              <h2 className="text-xl font-bold text-stone-900 flex items-center gap-2">
                <ShoppingBag className="text-brand-red" size={24} /> 
                Your Order
              </h2>
              <button 
                onClick={() => setIsCartOpen(false)}
                className="p-2 text-stone-400 hover:text-stone-600 rounded-full hover:bg-stone-100 transition-colors"
              >
                <X size={24} />
              </button>
            </div>

            <div className="flex-grow overflow-y-auto p-5 space-y-4">
              {Object.keys(cart).length === 0 ? (
                <div className="text-center text-stone-400 mt-10 flex flex-col items-center gap-4">
                  <ShoppingBag size={48} className="opacity-20" />
                  <p>Your cart is empty.</p>
                  <p className="text-sm">Add some delicious items from the menu!</p>
                </div>
              ) : (
                Object.values(cart).map((item) => (
                  <div key={item.id} className="flex justify-between items-center gap-4 bg-stone-50 p-3 rounded-xl border border-stone-100">
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-stone-800 truncate">{item.name}</h4>
                      <p className="text-brand-red font-medium text-sm">₹{item.price * item.quantity}</p>
                    </div>
                    
                    <div className="flex items-center gap-2 bg-white rounded-lg p-1 border border-stone-200">
                      <button 
                        onClick={() => handleRemoveFromCart(item.id)}
                        className="w-6 h-6 flex items-center justify-center rounded bg-stone-100 text-stone-600 hover:bg-stone-200"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="font-bold text-sm w-6 text-center">{item.quantity}</span>
                      <button 
                        onClick={() => handleAddToCart(item)}
                        className="w-6 h-6 flex items-center justify-center rounded bg-brand-red text-white hover:bg-red-900"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {totalAmount > 0 && (
              <div className="p-6 border-t border-stone-100 bg-white">
                <div className="flex justify-between items-center mb-4 text-stone-600">
                  <span>Subtotal</span>
                  <span className="font-medium">₹{totalAmount}</span>
                </div>
                <div className="flex justify-between items-center mb-6 text-xl font-bold text-stone-900">
                  <span>Total</span>
                  <span className="text-brand-red">₹{totalAmount}</span>
                </div>
                <button
                  onClick={handlePlaceOrder}
                  className="w-full py-4 rounded-xl bg-brand-red hover:bg-red-900 text-white font-bold text-lg shadow-lg hover:shadow-xl transition-all active:scale-95"
                >
                  Place Order
                </button>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}
