import React from "react";
import { Check, ArrowRight } from "lucide-react";

const HIGHLIGHTS = [
  "Residential and commercial property care.",
  "Professional landscaping solutions.",
  "Attention to detail.",
  "Reliable service approach.",
  "Free estimates and consultations.",
];

const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-[#F7F7F0]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <div className="rounded-[2.25rem] overflow-hidden bg-white p-3 border premier-line shadow-card">
              <img
                src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1100&q=80"
                alt="Landscaped yard and residential property exterior"
                loading="lazy"
                className="w-full h-[380px] sm:h-[460px] object-cover rounded-[1.75rem]"
              />
            </div>
          </div>

          <div className="lg:col-span-6 space-y-5">
            <span className="text-xs uppercase tracking-[0.24em] text-[#6D984B] font-bold">
              About Us
            </span>
            <h2 className="text-4xl sm:text-5xl font-serif font-medium text-[#173D2B]">
              More Than Lawn Care. We Create Beautiful Outdoor Spaces.
            </h2>
            <p className="text-base text-[#242B27]/80 leading-relaxed">
              Premier Lawn and Landscape is a locally operated landscaping
              service focused on reliable scheduling, detailed property
              maintenance, and professional outdoor improvements.
            </p>

            <ul className="space-y-3 pt-1">
              {HIGHLIGHTS.map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <span className="w-6 h-6 rounded-full bg-[#6D984B]/15 text-[#173D2B] flex items-center justify-center shrink-0">
                    <Check size={14} />
                  </span>
                  <span className="text-sm font-semibold text-[#242B27]">
                    {item}
                  </span>
                </li>
              ))}
            </ul>

            <div className="pt-2">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#173D2B] text-white text-sm font-bold hover:bg-[#6D984B] transition-colors shadow-soft group"
              >
                Get a Free Estimate
                <ArrowRight
                  size={16}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;