import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { BUSINESS_INFO } from "../data/premierLawnData";

const Hero: React.FC = () => {
  return (
    <section
      id="home"
      className="relative min-h-[88vh] flex flex-col justify-between overflow-hidden bg-[#173D2B] text-[#F7F7F0]"
    >
      <img
        src="https://images.unsplash.com/photo-1558904541-efa843a96f01?auto=format&fit=crop&w=1920&q=85"
        alt="Immaculate green lawn surrounding a residential property"
        className="absolute inset-0 w-full h-full object-cover object-center"
      />

      <div
        className="absolute inset-0 bg-gradient-to-r from-[#173D2B]/95 via-[#173D2B]/70 to-[#173D2B]/25"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-[#173D2B]/85 via-transparent to-[#173D2B]/30"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 w-full pt-24 pb-12 flex-1 flex flex-col justify-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
          className="max-w-2xl space-y-6"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/12 backdrop-blur-md border border-[#D8D2C4]/35 text-xs font-semibold text-white">
            <ShieldCheck size={14} className="text-[#6D984B]" />
            <span>Trusted Outdoor Care | Residential &amp; Commercial</span>
          </div>

          <h1 className="text-4xl sm:text-6xl xl:text-[4.6rem] font-serif font-medium leading-[1.04] text-white">
            Beautiful Lawns. Exceptional Landscapes. Premier Results.
          </h1>

          <p className="text-base sm:text-lg text-[#F7F7F0]/85 leading-relaxed max-w-xl">
            From dependable lawn maintenance to complete landscape
            transformations, we help residential and commercial properties look
            their very best.
          </p>

          <div className="flex flex-wrap items-center gap-3.5 pt-2">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#6D984B] text-white text-sm font-bold hover:bg-[#F7F7F0] hover:text-[#173D2B] transition-colors shadow-soft group"
            >
              Get a Free Estimate
              <ArrowRight
                size={16}
                className="group-hover:translate-x-1 transition-transform"
              />
            </a>
            <a
              href="#services"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white/12 backdrop-blur-md border border-white/30 text-white text-sm font-semibold hover:bg-white/20 transition-colors"
            >
              Explore Our Services
            </a>
          </div>
        </motion.div>
      </div>

      <div className="relative z-10 border-t border-white/15 bg-[#173D2B]/75 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-4 flex flex-wrap items-center justify-between gap-3 text-xs text-[#D8D2C4]">
          <span className="font-semibold text-white">
            {BUSINESS_INFO.name}
          </span>
          <a
            href={BUSINESS_INFO.phoneHref}
            className="font-bold text-white hover:text-[#6D984B] transition-colors"
          >
            {BUSINESS_INFO.phoneDisplay}
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;