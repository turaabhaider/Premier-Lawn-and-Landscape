import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { SERVICES } from "../data/premierLawnData";

const ServicesSection: React.FC = () => {
  const featured = SERVICES.filter((s) => s.featured);
  const standard = SERVICES.filter((s) => !s.featured);

  return (
    <section id="services" className="py-24 bg-white border-y premier-line">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-14">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <span className="text-xs uppercase tracking-[0.24em] text-[#6D984B] font-bold">
              Our Services
            </span>
            <h2 className="text-4xl sm:text-5xl font-serif font-medium text-[#173D2B]">
              Comprehensive Lawn &amp; Landscape Care
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#242B27]/75 max-w-md">
            Tailored maintenance, turf installation, hardscaping, and winter
            coverage for residential and commercial sites.
          </p>
        </div>

        {/* Highlighted Core Services */}
        <div className="grid md:grid-cols-3 gap-6">
          {featured.map((service, idx) => (
            <motion.article
              key={service.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="group relative rounded-[2rem] overflow-hidden min-h-[340px] bg-[#173D2B] text-white flex flex-col justify-end p-7 shadow-card"
            >
              <img
                src={service.image}
                alt={service.title}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover opacity-70 group-hover:scale-105 transition-transform duration-700"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#173D2B] via-[#173D2B]/55 to-transparent"
                aria-hidden="true"
              />
              <div className="relative z-10 space-y-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#6D984B] text-white text-[10px] uppercase tracking-[0.18em] font-bold">
                  <Sparkles size={11} /> Core Service
                </span>
                <h3 className="text-3xl font-serif font-medium text-white">
                  {service.title}
                </h3>
                <p className="text-sm text-[#F7F7F0]/85 leading-relaxed">
                  {service.description}
                </p>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.15em] font-bold text-[#D8D2C4] hover:text-white pt-2"
                >
                  Request Estimate <ArrowUpRight size={14} />
                </a>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Remaining Services Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {standard.map((service, idx) => (
            <motion.article
              key={service.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: (idx % 3) * 0.05 }}
              className="group rounded-3xl overflow-hidden bg-[#F7F7F0] border premier-line shadow-soft hover:-translate-y-1 transition-all flex flex-col"
            >
              <div className="h-48 overflow-hidden bg-[#D8D2C4]/40">
                <img
                  src={service.image}
                  alt={service.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                <div className="space-y-1.5">
                  <h3 className="text-2xl font-serif font-semibold text-[#173D2B]">
                    {service.title}
                  </h3>
                  <p className="text-sm text-[#242B27]/75 leading-relaxed">
                    {service.description}
                  </p>
                </div>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.15em] font-bold text-[#173D2B] hover:text-[#6D984B] pt-3 border-t premier-line"
                >
                  Get a Free Estimate <ArrowUpRight size={14} />
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;