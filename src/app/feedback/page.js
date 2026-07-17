"use client";

import { useState } from "react";
import { Star, Send } from "lucide-react";

export default function FeedbackPage() {
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate API call to save feedback
    setIsSubmitted(true);
  };

  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center py-12 px-4 bg-stone-50">
      
      <div className="w-full max-w-lg bg-white rounded-3xl shadow-xl overflow-hidden border border-stone-100 p-8">
        
        {isSubmitted ? (
          <div className="text-center py-12 space-y-4">
            <div className="flex justify-center mb-6">
              <div className="w-20 h-20 bg-brand-gold/20 text-brand-gold rounded-full flex items-center justify-center">
                <Star size={40} className="fill-current" />
              </div>
            </div>
            <h2 className="text-3xl font-bold text-stone-900">Thank You!</h2>
            <p className="text-stone-600 text-lg">
              Your feedback helps us serve you better. We hope to see you again soon!
            </p>
            <button 
              onClick={() => {setIsSubmitted(false); setRating(0);}}
              className="mt-8 bg-stone-100 hover:bg-stone-200 text-stone-700 font-bold py-3 px-6 rounded-full transition-colors"
            >
              Submit Another Response
            </button>
          </div>
        ) : (
          <>
            <div className="text-center mb-10">
              <h1 className="text-3xl font-extrabold text-stone-900 mb-2">How was your meal?</h1>
              <p className="text-stone-500">We'd love to hear about your experience.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              
              {/* Star Rating */}
              <div className="flex flex-col items-center space-y-4 mb-8">
                <div className="flex space-x-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      type="button"
                      key={star}
                      className="focus:outline-none transition-transform hover:scale-110"
                      onMouseEnter={() => setHoverRating(star)}
                      onMouseLeave={() => setHoverRating(0)}
                      onClick={() => setRating(star)}
                    >
                      <Star
                        size={48}
                        className={`${
                          star <= (hoverRating || rating)
                            ? "text-brand-gold fill-current drop-shadow-md"
                            : "text-stone-200"
                        } transition-colors duration-200`}
                      />
                    </button>
                  ))}
                </div>
                <p className="text-sm font-medium text-stone-400">
                  {rating === 0 ? "Tap a star to rate" : 
                   rating === 1 ? "Poor" :
                   rating === 2 ? "Fair" :
                   rating === 3 ? "Good" :
                   rating === 4 ? "Very Good" : "Excellent!"}
                </p>
              </div>

              {/* Textarea */}
              <div>
                <label className="block text-sm font-semibold text-stone-700 mb-2">
                  Any suggestions or comments?
                </label>
                <textarea
                  className="w-full border border-stone-200 rounded-xl p-4 focus:ring-2 focus:ring-brand-gold focus:border-brand-gold outline-none transition-all resize-none bg-stone-50"
                  rows={4}
                  placeholder="Tell us what you loved or what we can improve..."
                ></textarea>
              </div>

              {/* Optional Fields */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-stone-700 mb-2">
                    Name (Optional)
                  </label>
                  <input
                    type="text"
                    className="w-full border border-stone-200 rounded-xl p-4 focus:ring-2 focus:ring-brand-gold focus:border-brand-gold outline-none transition-all bg-stone-50"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-stone-700 mb-2">
                    Mobile Number (Optional)
                  </label>
                  <input
                    type="tel"
                    className="w-full border border-stone-200 rounded-xl p-4 focus:ring-2 focus:ring-brand-gold focus:border-brand-gold outline-none transition-all bg-stone-50"
                    placeholder="+91"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={rating === 0}
                className={`w-full py-4 rounded-xl font-bold text-lg text-white shadow-md transition-all flex justify-center items-center gap-2
                  ${rating === 0 ? "bg-stone-300 cursor-not-allowed" : "bg-brand-red hover:bg-red-900 hover:shadow-lg active:scale-95"}
                `}
              >
                Submit Feedback <Send size={20} />
              </button>

            </form>
          </>
        )}
      </div>
    </div>
  );
}
