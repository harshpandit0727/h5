"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { QRCodeSVG } from "qrcode.react";
import { CheckCircle, ArrowLeft, Loader2 } from "lucide-react";
import confetti from "canvas-confetti";
import Link from "next/link";
import { restaurantInfo } from "../../data/menu";

function PaymentContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const amount = searchParams.get("amount") || "0";
  
  const [paymentStatus, setPaymentStatus] = useState("pending"); // pending, processing, success

  // Simulated UPI String (In reality, replace `restaurant@upi` with real VPA)
  const upiString = `upi://pay?pa=restaurant@upi&pn=${encodeURIComponent(restaurantInfo.name)}&am=${amount}&cu=INR`;

  const handleSimulatePayment = () => {
    setPaymentStatus("processing");
    
    // Simulate API call / payment delay
    setTimeout(() => {
      setPaymentStatus("success");
      
      // Trigger confetti
      const duration = 3 * 1000;
      const animationEnd = Date.now() + duration;
      const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

      const randomInRange = (min, max) => Math.random() * (max - min) + min;

      const interval = setInterval(function() {
        const timeLeft = animationEnd - Date.now();

        if (timeLeft <= 0) {
          return clearInterval(interval);
        }

        const particleCount = 50 * (timeLeft / duration);
        confetti(Object.assign({}, defaults, { particleCount,
          origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 }
        }));
        confetti(Object.assign({}, defaults, { particleCount,
          origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 }
        }));
      }, 250);

    }, 2000);
  };

  if (amount === "0") {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4">
        <h2 className="text-2xl font-bold text-stone-900 mb-4">No order found</h2>
        <p className="text-stone-500 mb-8">Please add items to your cart before proceeding to payment.</p>
        <button 
          onClick={() => router.push('/menu')}
          className="bg-brand-red text-white px-6 py-3 rounded-full font-bold hover:bg-red-900 transition-colors"
        >
          Return to Menu
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center py-12 px-4 bg-stone-50">
      
      <div className="w-full max-w-md bg-white rounded-3xl shadow-xl overflow-hidden border border-stone-100">
        
        {/* Header */}
        <div className="bg-brand-red p-6 text-center text-white relative">
          <Link href="/menu" className="absolute left-4 top-1/2 -translate-y-1/2 text-white/80 hover:text-white">
            <ArrowLeft size={24} />
          </Link>
          <h2 className="text-xl font-bold tracking-wide">Checkout</h2>
        </div>

        <div className="p-8 flex flex-col items-center">
          
          {paymentStatus === "success" ? (
            <div className="text-center space-y-6 py-8">
              <div className="flex justify-center">
                <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center">
                  <CheckCircle size={48} />
                </div>
              </div>
              <h3 className="text-3xl font-extrabold text-stone-900">Payment Successful!</h3>
              <p className="text-stone-600 text-lg">
                Your order has been placed. We are preparing your food.
              </p>
              <div className="pt-6 border-t border-stone-100">
                <p className="text-sm font-medium text-stone-400 mb-1">Order Number</p>
                <p className="text-xl font-mono font-bold text-brand-red">#ORD-{Math.floor(Math.random() * 90000) + 10000}</p>
              </div>
              <div className="pt-8">
                <Link 
                  href="/"
                  className="block w-full bg-brand-gold hover:bg-amber-600 text-white font-bold py-4 rounded-xl transition-colors"
                >
                  Return Home
                </Link>
              </div>
            </div>
          ) : (
            <>
              <div className="text-center mb-8">
                <p className="text-stone-500 mb-2 font-medium">Total Amount to Pay</p>
                <h3 className="text-5xl font-extrabold text-stone-900">₹{amount}</h3>
              </div>

              <div className="bg-stone-50 p-6 rounded-2xl border-2 border-dashed border-stone-200 mb-8 flex flex-col items-center">
                <div className="bg-white p-3 rounded-xl shadow-sm mb-4">
                  <QRCodeSVG
                    value={upiString}
                    size={200}
                    bgColor={"#ffffff"}
                    fgColor={"#1c1917"}
                    level={"Q"}
                  />
                </div>
                <p className="text-sm text-stone-500 font-medium text-center">
                  Scan with any UPI app (GPay, PhonePe, Paytm)
                </p>
              </div>

              <button
                onClick={handleSimulatePayment}
                disabled={paymentStatus === "processing"}
                className={`w-full py-4 rounded-xl font-bold text-lg text-white shadow-md transition-all flex justify-center items-center gap-2
                  ${paymentStatus === "processing" ? "bg-stone-400 cursor-not-allowed" : "bg-brand-red hover:bg-red-900 hover:shadow-lg active:scale-95"}
                `}
              >
                {paymentStatus === "processing" ? (
                  <>
                    <Loader2 className="animate-spin" size={24} /> Processing...
                  </>
                ) : (
                  "Simulate Payment (Demo)"
                )}
              </button>
            </>
          )}

        </div>
      </div>
      
    </div>
  );
}

export default function PaymentPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center"><Loader2 className="animate-spin text-brand-red" size={48} /></div>}>
      <PaymentContent />
    </Suspense>
  );
}
