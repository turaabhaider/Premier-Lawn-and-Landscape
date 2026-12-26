import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { SERVICES, type ServiceEntry } from "../data/premierLawnData";

const ServicesSection: React.FC = () => {
  const coreServices = SERVICES.filter((s) => s.featured);
  const additionalServices = SERVICES.filter((s) => !s.featured);
  const [selectedCore, setSelectedCore] = useState<ServiceEntry>(
    coreServices[0] ?? SERVICES[0]
  );

  return (
    <section id="services" className="py-24 bg-white border-y premier-line">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-14">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b premier-line">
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

        {/* Interactive Core Spotlight */}
        <div className="grid lg:grid-cols-12 gap-7 items-stretch">
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.article
                key={selectedCore.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.3 }}
                className="relative rounded-[2rem] overflow-hidden min-h-[380px] sm:min-h-[430px] h-full bg-[#173D2B] text-white flex flex-col justify-end p-7 sm:p-9 shadow-card"
              >
                <img
                  src={selectedCore.image}
                  alt={selectedCore.title}
                  className="absolute inset-0 w-full h-full object-cover opacity-75"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#173D2B] via-[#173D2B]/55 to-transparent"
                  aria-hidden="true"
                />
                <div className="relative z-10 space-y-3 max-w-xl">
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#6D984B] text-white text-[10px] uppercase tracking-[0.18em] font-bold">
                    <Sparkles size={11} /> Core Service Spotlight
                  </span>
                  <h3 className="text-3xl sm:text-4xl font-serif font-medium text-white">
                    {selectedCore.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#F7F7F0]/90 leading-relaxed">
                    {selectedCore.description}
                  </p>
                  <div className="pt-1">
                    <a
                      href="#contact"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#F7F7F0] text-[#173D2B] text-xs uppercase tracking-[0.16em] font-bold hover:bg-[#6D984B] hover:text-white transition-colors"
                    >
                      Request Estimate <ArrowUpRight size={14} />
                    </a>
                  </div>
                </div>
              </motion.article>
            </AnimatePresence>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between gap-3">
            {coreServices.map((service, index) => {
              const isActive = selectedCore.id === service.id;
              return (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => setSelectedCore(service)}
                  className={`group text-left rounded-3xl p-5 sm:p-6 border transition-all flex items-center justify-between gap-4 ${
                    isActive
                      ? "bg-[#173D2B] text-white border-[#173D2B] shadow-soft"
                      : "bg-[#F7F7F0] text-[#242B27] premier-line hover:border-[#6D984B]"
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <span
                      className={`font-mono text-xs font-bold pt-1 ${
                        isActive ? "text-[#6D984B]" : "text-[#6D984B]"
                      }`}
                    >
                      0{index + 1}
                    </span>
                    <div className="space-y-1">
                      <h3
                        className={`text-2xl font-serif font-semibold leading-tight ${
                          isActive ? "text-white" : "text-[#173D2B]"
                        }`}
                      >
                        {service.title}
                      </h3>
                      <p
                        className={`text-xs sm:text-sm leading-relaxed ${
                          isActive ? "text-[#D8D2C4]" : "text-[#242B27]/75"
                        }`}
                      >
                        {service.description}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight
                    size={18}
                    className={`shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                      isActive ? "text-[#6D984B]" : "text-[#173D2B]"
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* Full Service Ledger */}
        <div className="rounded-[2rem] bg-[#F7F7F0] border premier-line shadow-soft divide-y premier-line overflow-hidden">
          {additionalServices.map((service, idx) => (
            <div
              key={service.id}
              className="group p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-5 hover:bg-white/80 transition-colors"
            >
              <div className="flex items-start sm:items-center gap-4 sm:gap-6">
                <span className="font-mono text-xs font-bold text-[#6D984B] shrink-0">
                  {String(idx + 4).padStart(2, "0")}
                </span>
                <div className="w-20 h-16 sm:w-24 sm:h-16 rounded-2xl overflow-hidden bg-[#D8D2C4]/40 shrink-0">
                  <img
                    src={service.image}
                    alt={service.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="space-y-1">
                  <h3 className="text-2xl font-serif font-semibold text-[#173D2B] leading-tight">
                    {service.title}
                  </h3>
                  <p className="text-sm text-[#242B27]/75 max-w-2xl">
                    {service.description}
                  </p>
                </div>
              </div>

              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 self-start md:self-center px-5 py-2.5 rounded-full bg-[#173D2B] text-white text-xs uppercase tracking-[0.15em] font-bold hover:bg-[#6D984B] transition-colors shrink-0"
              >
                Get a Free Estimate
                <ArrowUpRight size={14} />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;