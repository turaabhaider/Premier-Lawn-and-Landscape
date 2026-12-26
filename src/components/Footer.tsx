import React from "react";
import { Phone } from "lucide-react";
import { BUSINESS_INFO, NAV_LINKS, SERVICES } from "../data/premierLawnData";

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#173D2B] text-[#D8D2C4] pt-16 pb-8 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/15">
          <div className="space-y-3">
            <h3 className="font-serif text-2xl font-semibold text-white">
              {BUSINESS_INFO.name}
            </h3>
            <p className="text-sm text-[#D8D2C4]/85 leading-relaxed">
              Dependable lawn maintenance, landscape design, hardscaping, and
              seasonal property care.
            </p>
          </div>

          <div>
            <h4 className="font-serif text-lg text-white mb-4">Navigation</h4>
            <ul className="space-y-2 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="hover:text-[#6D984B] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg text-white mb-4">Services</h4>
            <ul className="space-y-2 text-sm">
              {SERVICES.slice(0, 6).map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    className="hover:text-[#6D984B] transition-colors"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg text-white mb-4">Contact</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex items-center gap-2 text-white hover:text-[#6D984B]"
                >
                  <Phone size={15} /> {BUSINESS_INFO.phoneDisplay}
                </a>
              </li>
              <li className="text-xs text-[#D8D2C4]/75">
                Social links added once verified.
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/70">
          <p>
            © {new Date().getFullYear()} {BUSINESS_INFO.name}. All rights
            reserved.
          </p>
          <p className="text-[#6D984B]">
            Prototype by Dixio for Premier Lawn and Landscape
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;