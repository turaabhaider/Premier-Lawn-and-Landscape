import React from "react";
import { CalendarCheck, Sparkles, Building2, Layers } from "lucide-react";
import { WHY_CHOOSE_ITEMS } from "../data/premierLawnData";

const ICONS = [CalendarCheck, Sparkles, Building2, Layers];

const WhyChooseUs: React.FC = () => {
  return (
    <section className="py-24 bg-white border-y premier-line">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14 space-y-2">
          <span className="text-xs uppercase tracking-[0.24em] text-[#6D984B] font-bold">
            Our Difference
          </span>
          <h2 className="text-4xl sm:text-5xl font-serif font-medium text-[#173D2B]">
            Why Choose Premier?
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {WHY_CHOOSE_ITEMS.map((item, idx) => {
            const Icon = ICONS[idx % ICONS.length];
            return (
              <div
                key={item.title}
                className="rounded-3xl bg-[#F7F7F0] border premier-line p-6 shadow-soft space-y-4"
              >
                <div className="w-11 h-11 rounded-2xl bg-[#173D2B] text-[#6D984B] flex items-center justify-center">
                  <Icon size={20} />
                </div>
                <h3 className="text-2xl font-serif font-semibold text-[#173D2B]">
                  {item.title}
                </h3>
                <p className="text-sm text-[#242B27]/75 leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;