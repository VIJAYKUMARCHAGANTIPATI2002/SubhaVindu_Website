import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, ArrowUpRight, Instagram, Youtube, Clock } from 'lucide-react';
import { BRAND, HYDERABAD_AREAS, getWhatsAppUrl } from '../data/cateringData';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#540B0E] text-[#FFFDF2] border-t border-[#E09F3E]/40 no-print">
      <div className="max-w-7xl mx-auto px-6 pt-20 pb-10">
        {/* Top 4-Column Architectural Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-[#FFF3B0]/15">
          {/* Brand Heritage Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" className="inline-flex items-center gap-3.5">
              <div className="h-14 w-24 rounded-xl bg-white p-1.5 border border-[#E09F3E] shadow-brassGlow flex items-center justify-center overflow-hidden">
                <img
                  src={BRAND.logo}
                  alt={BRAND.name}
                  className="w-full h-full object-contain scale-105"
                />
              </div>
              <div>
                <div className="font-editorial text-3xl font-bold text-white leading-none">
                  Subha<span className="italic text-[#FFF3B0]">Vindu</span>
                </div>
                <div className="font-telugu text-xs text-[#E09F3E] mt-1">{BRAND.teluguGreeting}</div>
              </div>
            </Link>

            <p className="font-editorial italic text-lg text-[#FFF3B0]/90 leading-relaxed max-w-sm">
              “Cooked fresh on the day and served like family — the way our grandmothers did.”
            </p>

            <div className="flex items-center gap-3 pt-1">
              <a
                href="#instagram"
                aria-label="Instagram"
                className="w-10 h-10 rounded-full border border-[#E09F3E]/45 flex items-center justify-center text-[#FFF3B0] hover:bg-[#E09F3E] hover:text-[#540B0E] transition-all"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="#youtube"
                aria-label="YouTube"
                className="w-10 h-10 rounded-full border border-[#E09F3E]/45 flex items-center justify-center text-[#FFF3B0] hover:bg-[#E09F3E] hover:text-[#540B0E] transition-all"
              >
                <Youtube className="w-4 h-4" />
              </a>
              <a
                href="https://maps.google.com/?q=Uppal+Hyderabad+Telangana"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#E09F3E] hover:bg-[#FFF3B0] text-[#540B0E] text-[11px] font-bold tracking-[0.14em] uppercase transition-all"
              >
                Directions
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Curated Menus Column */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-[11px] font-bold tracking-[0.22em] text-[#E09F3E] uppercase">
              Culinary Menus
            </h3>
            <ul className="space-y-3 text-sm text-[#FFFDF2]/85">
              <li>
                <Link to="/breakfast" className="hover:text-[#FFF3B0] transition-colors">
                  Breakfast Menu
                </Link>
              </li>
              <li>
                <Link to="/veg-menu" className="hover:text-[#FFF3B0] transition-colors">
                  Pure Veg Packages
                </Link>
              </li>
              <li>
                <Link to="/non-veg-menu" className="hover:text-[#FFF3B0] transition-colors">
                  Non-Veg Packages
                </Link>
              </li>
              <li>
                <Link to="/weddings" className="hover:text-[#FFF3B0] transition-colors">
                  Wedding Atelier
                </Link>
              </li>
              <li>
                <Link to="/#blog" className="hover:text-[#FFF3B0] transition-colors">
                  Catering Guides
                </Link>
              </li>
            </ul>
          </div>

          {/* House Links Column */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-[11px] font-bold tracking-[0.22em] text-[#E09F3E] uppercase">
              SubhaVindu
            </h3>
            <ul className="space-y-3 text-sm text-[#FFFDF2]/85">
              <li>
                <Link to="/" className="hover:text-[#FFF3B0] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#FFF3B0] transition-colors">
                  About Our Kitchens
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="hover:text-[#FFF3B0] transition-colors">
                  Event Gallery
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#FFF3B0] transition-colors">
                  Contact &amp; WhatsApp
                </Link>
              </li>
            </ul>
          </div>

          {/* Kitchens & Concierge Column */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="text-[11px] font-bold tracking-[0.22em] text-[#E09F3E] uppercase">
              Hyderabad Kitchens &amp; Desk
            </h3>
            <div className="space-y-3 text-sm text-[#FFFDF2]/90">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#E09F3E] shrink-0 mt-1" />
                <div className="space-y-1 leading-relaxed">
                  <div>{BRAND.branch1Short}</div>
                  <div>{BRAND.branch2Short}</div>
                </div>
              </div>
              <a
                href={`tel:${BRAND.phoneClean}`}
                className="flex items-center gap-3 hover:text-[#FFF3B0] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#E09F3E] shrink-0" />
                <span>{BRAND.phone}</span>
              </a>
              <a
                href={`mailto:${BRAND.email}`}
                className="flex items-center gap-3 hover:text-[#FFF3B0] transition-colors"
              >
                <Mail className="w-4 h-4 text-[#E09F3E] shrink-0" />
                <span>{BRAND.email}</span>
              </a>
              <div className="flex items-center gap-3 text-xs text-[#FFF3B0]/75">
                <Clock className="w-4 h-4 text-[#E09F3E] shrink-0" />
                <span>{BRAND.hours}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Catering Across Hyderabad Directory */}
        <div className="py-10 border-b border-[#FFF3B0]/15">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-5">
            <span className="text-[11px] font-bold tracking-[0.22em] text-[#E09F3E] uppercase">
              Serving All Across Hyderabad
            </span>
            <span className="text-xs text-[#FFF3B0]/75">
              Hot transport &amp; uniformed service across Telangana
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {HYDERABAD_AREAS.map((area) => (
              <a
                key={area}
                href={getWhatsAppUrl(`Hi ${BRAND.name}, I need catering in ${area}, Hyderabad.`)}
                target="_blank"
                rel="noreferrer"
                className="px-3.5 py-1.5 rounded-full text-xs text-[#FFF3B0] bg-[#335C67]/60 border border-[#FFF3B0]/20 hover:border-[#E09F3E] hover:bg-[#9E2A2B] transition-all"
              >
                {area}
              </a>
            ))}
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] tracking-[0.16em] text-[#FFF3B0]/70 uppercase">
          <div>© 2026 {BRAND.name} · {BRAND.tagline}</div>
          <div>BIRYANI · BAJJI · DOUBLE KA MEETHA</div>
        </div>
      </div>

      {/* Floating WhatsApp Concierge Pill */}
      <a
        href={getWhatsAppUrl(`Hi ${BRAND.name}, I would like to enquire about catering services in Hyderabad.`)}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2.5 pl-4 pr-5 py-3 rounded-full bg-[#335C67] hover:bg-[#540B0E] border-2 border-[#E09F3E] text-[#FFF3B0] shadow-[0_14px_35px_rgba(84,11,14,0.45)] transition-all hover:-translate-y-0.5"
      >
        <span className="relative flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#25D366] opacity-75" />
          <span className="relative inline-flex rounded-full h-3 w-3 bg-[#25D366]" />
        </span>
        <span className="text-xs font-bold tracking-wider uppercase hidden sm:inline">
          WhatsApp
        </span>
        <svg viewBox="0 0 32 32" className="w-5 h-5 fill-[#25D366]">
          <path d="M16.01 3.2C8.94 3.2 3.2 8.94 3.2 16.01c0 2.26.59 4.46 1.71 6.41L3.1 28.9l6.65-1.74a12.75 12.75 0 0 0 6.26 1.63h.01c7.06 0 12.8-5.74 12.8-12.81 0-3.42-1.33-6.64-3.75-9.05A12.72 12.72 0 0 0 16.01 3.2zm0 23.43h-.01a10.6 10.6 0 0 1-5.41-1.48l-.39-.23-3.95 1.03 1.05-3.85-.25-.4a10.6 10.6 0 0 1-1.63-5.69c0-5.86 4.77-10.63 10.64-10.63 2.84 0 5.51 1.11 7.51 3.12a10.57 10.57 0 0 1 3.11 7.52c0 5.86-4.77 10.61-10.66 10.61zm5.83-7.96c-.32-.16-1.89-.93-2.18-1.04-.29-.11-.5-.16-.72.16-.21.32-.82 1.04-1.01 1.25-.19.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.59-.95-.85-1.59-1.9-1.78-2.22-.19-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.19.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.72-1.73-.98-2.37-.26-.62-.52-.54-.72-.55h-.61c-.21 0-.56.08-.85.4-.29.32-1.12 1.09-1.12 2.66s1.15 3.09 1.31 3.3c.16.21 2.26 3.45 5.48 4.84.77.33 1.36.53 1.83.68.77.24 1.47.21 2.02.13.62-.09 1.89-.77 2.16-1.52.27-.75.27-1.39.19-1.52-.08-.13-.29-.21-.61-.37z" />
        </svg>
      </a>
    </footer>
  );
};
