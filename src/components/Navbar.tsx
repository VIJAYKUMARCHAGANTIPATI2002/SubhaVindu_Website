import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Phone,
  Menu,
  X,
  ArrowUpRight,
  ChevronDown,
  MessageCircle,
  Star,
  MapPin,
  Sparkles,
  UtensilsCrossed,
} from 'lucide-react';
import { BRAND, getWhatsAppUrl } from '../data/cateringData';
import { assetUrl } from '../utils/assetUrl';

const MENU_PREVIEWS = [
  {
    title: 'Breakfast Tiffins',
    telugu: 'అల్పాహారం',
    price: 'from ₹180 / plate',
    desc: 'Idli, Wada, Pongal, live dosas & authentic chutneys',
    to: '/breakfast',
    image: assetUrl('/images/dish-dosa.jpg'),
    diet: 'veg' as const,
  },
  {
    title: 'Pure Veg Feasts',
    telugu: 'శాకాహారం',
    price: 'from ₹240 / plate',
    desc: 'Silver to Diamond · 36 to 60 Telugu & North Indian dishes',
    to: '/veg-menu',
    image: assetUrl('/images/banana-leaf-feast.jpg'),
    diet: 'veg' as const,
  },
  {
    title: 'Royal Non-Veg',
    telugu: 'మాంసాహారం',
    price: 'from ₹320 / plate',
    desc: 'Hyderabadi Dum Biryani, Telangana curries & live starters',
    to: '/non-veg-menu',
    image: assetUrl('/images/hero-biryani.jpg'),
    diet: 'nonveg' as const,
  },
];

export const Navbar: React.FC = () => {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeTimeout = useRef<number | null>(null);

  const isMenuRoute =
    location.pathname === '/breakfast' ||
    location.pathname === '/veg-menu' ||
    location.pathname === '/non-veg-menu';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setMegaOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleMegaEnter = () => {
    if (closeTimeout.current) window.clearTimeout(closeTimeout.current);
    setMegaOpen(true);
  };

  const handleMegaLeave = () => {
    closeTimeout.current = window.setTimeout(() => setMegaOpen(false), 160);
  };

  const isLightHeader = scrolled || megaOpen;

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-50 transition-all duration-300 no-print">
        {/* Top Heritage Ribbon in Dark Slate Grey (#335C67) */}
        <div
          className={`hidden lg:block bg-[#335C67] text-[#FFFDF2] border-b border-[#FFF3B0]/15 transition-all duration-300 overflow-hidden ${
            scrolled ? 'max-h-0 opacity-0 border-b-0' : 'max-h-10 opacity-100'
          }`}
        >
          <div className="max-w-7xl mx-auto px-6 h-9 flex items-center justify-between text-[11px] tracking-wide">
            <div className="flex items-center gap-5">
              <span className="inline-flex items-center gap-1.5 text-[#FFF3B0] font-medium">
                <MapPin className="w-3 h-3 text-[#E09F3E]" />
                Uppal &amp; Kukatpally, Hyderabad
              </span>
              <span className="text-white/25">|</span>
              <span>Separate Pure Veg &amp; Non-Veg Kitchens</span>
              <span className="text-white/25">|</span>
              <span className="inline-flex items-center gap-1">
                <Star className="w-3 h-3 fill-[#E09F3E] text-[#E09F3E]" />
                4.8 on Google (470+ Reviews)
              </span>
            </div>
            <div className="flex items-center gap-5">
              <a
                href={`tel:${BRAND.phoneClean}`}
                className="hover:text-[#FFF3B0] transition-colors font-medium"
              >
                {BRAND.phone}
              </a>
              <a
                href={getWhatsAppUrl(`Hi ${BRAND.name}, I would like to enquire about catering.`)}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-[#FFF3B0] hover:text-white transition-colors font-semibold"
              >
                <MessageCircle className="w-3 h-3 text-[#25D366]" />
                WhatsApp Concierge
              </a>
            </div>
          </div>
        </div>

        {/* Main Architectural Navigation Bar */}
        <div
          className={`transition-all duration-300 ${
            isLightHeader
              ? 'bg-[#FFFDF2]/96 backdrop-blur-xl text-[#540B0E] border-b border-[#E09F3E]/35 shadow-[0_10px_35px_rgba(84,11,14,0.09)]'
              : 'bg-gradient-to-b from-[#540B0E]/90 via-[#540B0E]/60 to-transparent text-white border-b border-[#FFF3B0]/15'
          }`}
        >
          <div className="max-w-7xl mx-auto px-5 sm:px-6 h-20 flex items-center justify-between gap-4">
            {/* Brand Signature */}
            <Link to="/" className="flex items-center gap-3.5 shrink-0 group">
              <div
                className={`h-11 w-16 rounded-lg overflow-hidden bg-white p-0.5 border transition-colors flex items-center justify-center shadow-sm ${
                  isLightHeader ? 'border-[#E09F3E]/70' : 'border-[#FFF3B0]/70'
                }`}
              >
                <img
                  src={BRAND.logo}
                  alt={BRAND.name}
                  className="w-full h-full object-contain scale-105"
                />
              </div>
              <div className="leading-none">
                <div className="font-editorial text-2xl font-bold tracking-tight flex items-baseline gap-1">
                  <span className={isLightHeader ? 'text-[#540B0E]' : 'text-white'}>Subha</span>
                  <span className={`italic ${isLightHeader ? 'text-[#9E2A2B]' : 'text-[#FFF3B0]'}`}>
                    Vindu
                  </span>
                </div>
                <div
                  className={`font-telugu text-[11px] mt-0.5 ${
                    isLightHeader ? 'text-[#335C67]' : 'text-[#FFF3B0]/90'
                  }`}
                >
                  {BRAND.teluguName} · Hyderabad
                </div>
              </div>
            </Link>

            {/* Primary Center Navigation */}
            <nav className="hidden lg:flex items-center gap-7" aria-label="Main navigation">
              <Link
                to="/"
                className={`relative py-2 text-[12px] font-semibold tracking-[0.16em] uppercase transition-colors ${
                  location.pathname === '/'
                    ? isLightHeader
                      ? 'text-[#9E2A2B]'
                      : 'text-[#FFF3B0]'
                    : isLightHeader
                      ? 'text-[#540B0E]/80 hover:text-[#9E2A2B]'
                      : 'text-white/90 hover:text-[#FFF3B0]'
                }`}
              >
                Home
                {location.pathname === '/' && (
                  <span className="absolute inset-x-0 -bottom-0.5 h-[2px] bg-[#E09F3E]" />
                )}
              </Link>

              {/* Visual Mega Menu Trigger for Menus */}
              <div
                className="relative"
                onMouseEnter={handleMegaEnter}
                onMouseLeave={handleMegaLeave}
              >
                <button
                  type="button"
                  onClick={() => setMegaOpen((v) => !v)}
                  className={`relative py-2 inline-flex items-center gap-1.5 text-[12px] font-semibold tracking-[0.16em] uppercase transition-colors ${
                    isMenuRoute || megaOpen
                      ? isLightHeader
                        ? 'text-[#9E2A2B]'
                        : 'text-[#FFF3B0]'
                      : isLightHeader
                        ? 'text-[#540B0E]/80 hover:text-[#9E2A2B]'
                        : 'text-white/90 hover:text-[#FFF3B0]'
                  }`}
                >
                  Menus
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-200 ${
                      megaOpen ? 'rotate-180' : ''
                    }`}
                  />
                  {isMenuRoute && (
                    <span className="absolute inset-x-0 -bottom-0.5 h-[2px] bg-[#E09F3E]" />
                  )}
                </button>
              </div>

              {[
                { label: 'Weddings', to: '/weddings' },
                { label: 'Gallery', to: '/gallery' },
                { label: 'About', to: '/about' },
                { label: 'Contact', to: '/contact' },
              ].map((item) => {
                const active = location.pathname === item.to;
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    className={`relative py-2 text-[12px] font-semibold tracking-[0.16em] uppercase transition-colors ${
                      active
                        ? isLightHeader
                          ? 'text-[#9E2A2B]'
                          : 'text-[#FFF3B0]'
                        : isLightHeader
                          ? 'text-[#540B0E]/80 hover:text-[#9E2A2B]'
                          : 'text-white/90 hover:text-[#FFF3B0]'
                    }`}
                  >
                    {item.label}
                    {active && (
                      <span className="absolute inset-x-0 -bottom-0.5 h-[2px] bg-[#E09F3E]" />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Right Conversion Actions (Direct Call + WhatsApp) */}
            <div className="flex items-center gap-2.5 shrink-0">
              <a
                href={`tel:${BRAND.phoneClean}`}
                aria-label={`Call ${BRAND.phone}`}
                className={`w-10 h-10 rounded-full border flex items-center justify-center transition-all ${
                  isLightHeader
                    ? 'border-[#335C67]/30 text-[#335C67] hover:bg-[#335C67] hover:text-white'
                    : 'border-[#FFF3B0]/35 text-[#FFF3B0] hover:bg-[#E09F3E] hover:border-[#E09F3E] hover:text-[#540B0E]'
                }`}
              >
                <Phone className="w-4 h-4" />
              </a>

              <a
                href={getWhatsAppUrl(`Hi ${BRAND.name}, I would like to plan catering for my event in Hyderabad.`)}
                target="_blank"
                rel="noreferrer"
                className={`hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-[11px] font-bold tracking-[0.16em] uppercase transition-all ${
                  isLightHeader
                    ? 'bg-[#9E2A2B] hover:bg-[#540B0E] text-[#FFF3B0] shadow-md'
                    : 'bg-[#E09F3E] hover:bg-[#FFF3B0] text-[#540B0E] shadow-brassGlow'
                }`}
              >
                <MessageCircle className="w-3.5 h-3.5" />
                WhatsApp Quote
              </a>

              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label="Open navigation menu"
                className={`lg:hidden w-10 h-10 rounded-full border flex items-center justify-center transition-colors ${
                  isLightHeader
                    ? 'border-[#540B0E]/25 text-[#540B0E]'
                    : 'border-[#FFF3B0]/35 text-[#FFF3B0]'
                }`}
              >
                <Menu className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Visual-First Hospitality Mega Menu Dropdown */}
          {megaOpen && (
            <div
              onMouseEnter={handleMegaEnter}
              onMouseLeave={handleMegaLeave}
              className="hidden lg:block border-t border-[#E09F3E]/30 bg-[#FFFDF2] text-[#540B0E] shadow-[0_30px_70px_rgba(84,11,14,0.16)]"
            >
              <div className="max-w-7xl mx-auto px-6 py-8 grid grid-cols-12 gap-8">
                <div className="col-span-9 grid grid-cols-3 gap-5">
                  {MENU_PREVIEWS.map((m) => (
                    <Link
                      key={m.to}
                      to={m.to}
                      className="group rounded-2xl overflow-hidden bg-white border border-[#E09F3E]/35 hover:border-[#9E2A2B] transition-all shadow-sm hover:shadow-editorial flex flex-col"
                    >
                      <div className="relative h-36 overflow-hidden">
                        <img
                          src={m.image}
                          alt={m.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#540B0E]/75 via-transparent to-transparent" />
                        <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#FFF3B0] text-[10px] font-bold text-[#540B0E] shadow-sm">
                          <span className={m.diet === 'veg' ? 'veg-indicator' : 'nonveg-indicator'} />
                          {m.price}
                        </div>
                      </div>
                      <div className="p-4 flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <h3 className="font-editorial text-xl font-bold text-[#540B0E] group-hover:text-[#9E2A2B] transition-colors">
                              {m.title}
                            </h3>
                            <span className="font-telugu text-[11px] text-[#335C67]">{m.telugu}</span>
                          </div>
                          <p className="text-xs text-[#335C67] mt-1 leading-relaxed">{m.desc}</p>
                        </div>
                        <div className="mt-3 text-[11px] font-bold tracking-wider uppercase text-[#9E2A2B] inline-flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                          View Packages <ArrowUpRight className="w-3.5 h-3.5" />
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>

                {/* Right Editorial Concierge Panel in Dark Slate Grey (#335C67) */}
                <div className="col-span-3 rounded-2xl bg-[#335C67] text-white p-5 flex flex-col justify-between border border-[#E09F3E]/30">
                  <div className="space-y-3">
                    <div className="inline-flex items-center gap-1.5 text-[10px] font-bold tracking-[0.2em] uppercase text-[#FFF3B0]">
                      <Sparkles className="w-3.5 h-3.5 text-[#E09F3E]" />
                      BESPOKE EXPERIENCES
                    </div>
                    <h4 className="font-editorial text-2xl font-semibold leading-snug">
                      Custom menus for every <span className="italic text-[#FFF3B0]">celebration</span>
                    </h4>
                    <p className="text-xs text-[#E4EFF2] leading-relaxed">
                      Swap any dish across all packages. Free tasting for weddings &amp; ready-to-serve platter boxes for gatherings under 30 guests.
                    </p>
                  </div>
                  <div className="space-y-2 pt-4 border-t border-white/15">
                    <Link
                      to="/weddings"
                      className="flex items-center justify-between text-xs font-semibold text-[#FFF3B0] hover:text-white transition-colors py-1"
                    >
                      <span>Royal Wedding Atelier</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                    <a
                      href={getWhatsAppUrl(`Hi ${BRAND.name}, please share today's catering menus and price list.`)}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-between text-xs font-semibold text-white/95 hover:text-[#FFF3B0] transition-colors py-1"
                    >
                      <span>Instant WhatsApp Quote</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Full-Screen Luxury Mobile Slide-Over Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[100] lg:hidden no-print flex justify-end bg-[#540B0E]/75 backdrop-blur-sm">
          <div className="w-full max-w-md bg-[#FFFDF2] text-[#540B0E] h-full flex flex-col justify-between overflow-y-auto shadow-2xl">
            <div>
              <div className="px-6 h-20 border-b border-[#E09F3E]/35 flex items-center justify-between">
                <Link to="/" className="flex items-center gap-3">
                  <div className="h-10 w-14 rounded-lg bg-white p-0.5 border border-[#E09F3E]/60 overflow-hidden flex items-center justify-center">
                    <img src={BRAND.logo} alt={BRAND.name} className="w-full h-full object-contain" />
                  </div>
                  <div>
                    <div className="font-editorial text-xl font-bold">
                      Subha<span className="italic text-[#9E2A2B]">Vindu</span>
                    </div>
                    <div className="font-telugu text-[10px] text-[#335C67]">{BRAND.teluguName}</div>
                  </div>
                </Link>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation menu"
                  className="w-10 h-10 rounded-full border border-[#540B0E]/20 flex items-center justify-center text-[#540B0E]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 border-b border-[#E09F3E]/25 bg-[#FFF8D6]/50">
                <div className="text-[10px] font-bold tracking-[0.22em] uppercase text-[#9E2A2B] mb-3 flex items-center gap-2">
                  <UtensilsCrossed className="w-3.5 h-3.5 text-[#E09F3E]" />
                  CATERING MENUS
                </div>
                <div className="grid grid-cols-3 gap-2.5">
                  {MENU_PREVIEWS.map((m) => (
                    <Link
                      key={m.to}
                      to={m.to}
                      className="rounded-xl overflow-hidden bg-white border border-[#E09F3E]/35 shadow-sm"
                    >
                      <img src={m.image} alt={m.title} className="w-full h-16 object-cover" />
                      <div className="p-2">
                        <div className="text-[11px] font-bold text-[#540B0E] leading-tight">
                          {m.title.split(' ')[0]}
                        </div>
                        <div className="text-[10px] text-[#9E2A2B] font-semibold mt-0.5">
                          {m.price.replace('from ', '').replace(' / plate', '')}
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>

              <nav className="px-6 py-4 divide-y divide-[#E09F3E]/20">
                {[
                  { label: 'Home', to: '/' },
                  { label: 'Breakfast Menu', to: '/breakfast' },
                  { label: 'Veg Catering Menu', to: '/veg-menu' },
                  { label: 'Non-Veg Catering Menu', to: '/non-veg-menu' },
                  { label: 'Wedding Atelier', to: '/weddings' },
                  { label: 'Event Gallery', to: '/gallery' },
                  { label: 'About Our Kitchens', to: '/about' },
                  { label: 'Contact & Branches', to: '/contact' },
                ].map((link) => {
                  const active = location.pathname === link.to;
                  return (
                    <Link
                      key={link.to}
                      to={link.to}
                      className={`py-3.5 flex items-center justify-between font-editorial text-2xl font-semibold transition-colors ${
                        active ? 'text-[#9E2A2B]' : 'text-[#540B0E] hover:text-[#9E2A2B]'
                      }`}
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight className="w-4 h-4 opacity-50" />
                    </Link>
                  );
                })}
              </nav>
            </div>

            <div className="p-6 bg-[#540B0E] text-[#FFFDF2] space-y-3">
              <div className="text-xs text-[#FFF3B0]/85 flex items-center justify-between">
                <span>{BRAND.hours}</span>
                <span className="text-[#FFF3B0] font-semibold">{BRAND.phone}</span>
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                <a
                  href={`tel:${BRAND.phoneClean}`}
                  className="py-3 rounded-full bg-[#E09F3E] text-[#540B0E] font-bold text-xs uppercase tracking-wider text-center"
                >
                  Call Desk
                </a>
                <a
                  href={getWhatsAppUrl(`Hi ${BRAND.name}, I would like to plan catering for my event.`)}
                  target="_blank"
                  rel="noreferrer"
                  className="py-3 rounded-full bg-[#25D366] text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
