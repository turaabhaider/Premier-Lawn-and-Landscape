import React from "react";
import { Star } from "lucide-react";
import { BUSINESS_INFO } from "../data/premierLawnData";

const ReviewsSection: React.FC = () => {
  return (
    <section id="reviews" className="py-24 bg-[#F7F7F0]">
      <div className="max-w-4xl mx-auto px-5 sm:px-8 text-center space-y-6">
        <span className="text-xs uppercase tracking-[0.24em] text-[#6D984B] font-bold">
          Customer Reviews
        </span>
        <h2 className="text-4xl sm:text-5xl font-serif font-medium text-[#173D2B]">
          Verified Client Satisfaction
        </h2>

        <div className="inline-flex flex-col sm:flex-row items-center gap-6 px-9 py-7 rounded-[2rem] bg-white border premier-line shadow-soft">
          <div className="flex items-center gap-1 text-[#6D984B]" aria-label="5.0 Google Rating">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} size={24} fill="currentColor" />
            ))}
          </div>
          <div className="text-left">
            <p className="font-serif text-3xl font-bold text-[#173D2B] leading-none">
              {BUSINESS_INFO.rating} Google Rating
            </p>
            <p className="text-sm text-[#242B27]/75 mt-1">
              {BUSINESS_INFO.reviewCount} Customer Reviews
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ReviewsSection;