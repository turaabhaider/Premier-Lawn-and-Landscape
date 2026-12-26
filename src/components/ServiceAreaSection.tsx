import React from "react";
import { MapPin, Phone, ArrowRight } from "lucide-react";
import { BUSINESS_INFO } from "../data/premierLawnData";

const ServiceAreaSection: React.FC = () => {
  return (
    <section className="py-20 bg-white border-t premier-line">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="rounded-[2rem] bg-[#F7F7F0] border premier-line p-8 sm:p-12 shadow-soft flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#6D984B] font-bold">
              <MapPin size={15} />
              <span>Service Area</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-serif font-medium text-[#173D2B]">
              Professional Outdoor Services You Can Count On.
            </h2>
            <p className="text-sm sm:text-base text-[#242B27]/75 leading-relaxed">
              Service availability is confirmed directly during your free
              estimate consultation for residential and commercial properties.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={BUSINESS_INFO.phoneHref}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#173D2B] text-white text-xs uppercase tracking-[0.15em] font-bold hover:bg-[#6D984B] transition-colors"
            >
              <Phone size={15} />
              {BUSINESS_INFO.phoneDisplay}
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white border premier-line text-[#173D2B] text-xs uppercase tracking-[0.15em] font-bold hover:border-[#173D2B] transition-colors"
            >
              Confirm Coverage
              <ArrowRight size={15} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServiceAreaSection;