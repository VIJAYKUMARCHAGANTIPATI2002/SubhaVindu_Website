import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Phone,
  ArrowDown,
  Sparkles,
  MessageCircle,
  Check,
  Printer,
  Plus,
} from 'lucide-react';
import {
  BRAND,
  VIDEOS,
  WEDDING_FUNCTIONS_CATALOG,
  WEDDING_MENU_CATALOG,
  getWhatsAppUrl,
} from '../data/cateringData';
import { DiyaRow, WeddingGoldBorder } from '../components/Decorations';
import { assetUrl } from '../utils/assetUrl';

export const WeddingsPage: React.FC = () => {
  const [foodType, setFoodType] = useState<'Veg' | 'Non-veg'>('Veg');
  const [selectedFunctions, setSelectedFunctions] = useState<string[]>(['muhurtham', 'reception']);
  const [pickedDishes, setPickedDishes] = useState<string[]>([
    'Hot Badam Milk',
    'Paneer Tikka',
    'Live Bobbatlu (Puran Poli)',
    'Hyderabadi Veg Dum Biryani',
    'Gutti Vankaya Masala',
    'Rumali Roti',
  ]);

  const toggleFunction = (id: string) => {
    setSelectedFunctions((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const toggleDish = (dish: string) => {
    setPickedDishes((prev) =>
      prev.includes(dish) ? prev.filter((d) => d !== dish) : [...prev, dish]
    );
  };

  const selectedFunctionNames = WEDDING_FUNCTIONS_CATALOG.filter((f) =>
    selectedFunctions.includes(f.id)
  ).map((f) => f.name);

  const whatsappSummary = `Hi ${BRAND.name} Wedding Catering!
Diet Preference: ${foodType}
Functions: ${selectedFunctionNames.join(', ') || 'Wedding & Reception'}
Shortlisted Dishes (${pickedDishes.length}): ${pickedDishes.join(', ')}
Please share wedding packages and tasting details.`;

  const scrollToShowcase = () => {
    document.getElementById('wedding-showcase')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#540B0E] text-white">
      {/* ==================== BLACK CHERRY BRIDAL ATELIER HEADER ==================== */}
      <header className="sticky top-0 z-50 bg-[#540B0E] shadow-[0_8px_30px_rgba(40,5,7,0.5)] border-b border-[#E09F3E]/45 no-print">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-3.5">
            <div className="h-11 w-16 rounded-lg bg-white p-0.5 border border-[#E09F3E] overflow-hidden flex items-center justify-center">
              <img
                src={BRAND.logo}
                alt={BRAND.name}
                className="w-full h-full object-contain scale-105"
              />
            </div>
            <div className="leading-none">
              <div className="font-editorial font-bold text-white text-2xl">
                Subha<span className="italic text-[#FFF3B0]">Vindu</span>
              </div>
              <div className="text-[10px] tracking-[0.24em] text-[#E09F3E] uppercase mt-0.5">
                WEDDING ATELIER
              </div>
            </div>
          </Link>

          <div className="flex items-center gap-4 sm:gap-6 text-xs font-semibold tracking-wider uppercase text-[#FFF3B0]">
            <button
              type="button"
              onClick={scrollToShowcase}
              className="hidden md:inline-block hover:text-[#E09F3E] transition-colors"
            >
              Wedding Menus
            </button>
            <Link to="/veg-menu" className="hidden lg:inline-block hover:text-[#E09F3E] transition-colors">
              Veg Menus
            </Link>
            <Link to="/non-veg-menu" className="hidden lg:inline-block hover:text-[#E09F3E] transition-colors">
              Non-Veg Menus
            </Link>
            <Link to="/" className="hover:text-[#E09F3E] transition-colors">
              Main Site
            </Link>
            <a
              href={`tel:${BRAND.phoneClean}`}
              aria-label="Call Wedding Desk"
              className="w-9 h-9 rounded-full border border-[#E09F3E]/60 flex items-center justify-center text-[#FFF3B0] hover:bg-[#E09F3E] hover:text-[#540B0E] transition-colors"
            >
              <Phone className="w-4 h-4" />
            </a>
            <a
              href={getWhatsAppUrl(whatsappSummary)}
              target="_blank"
              rel="noreferrer"
              className="px-5 py-2.5 rounded-full bg-[#E09F3E] hover:bg-[#FFF3B0] text-[#540B0E] font-bold text-[11px] tracking-[0.14em] shadow-brassGlow transition-all"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </header>

      {/* ==================== CINEMATIC VIDEO ROYAL WEDDING HERO ==================== */}
      <section className="relative pt-14 pb-8 overflow-hidden no-print">
        <video
          autoPlay
          muted
          loop
          playsInline
          poster={assetUrl('/images/wedding-venue.jpg')}
          className="absolute inset-0 w-full h-full object-cover opacity-35"
        >
          <source src={VIDEOS.weddingBg} type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-r from-[#540B0E]/95 via-[#540B0E]/82 to-[#335C67]/65" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#540B0E] via-transparent to-[#540B0E]/75" />

        <div className="relative z-10 max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative p-3 rounded-t-[190px] rounded-b-2xl border border-[#E09F3E]/70 bg-[#3D070A]/65 backdrop-blur-sm shadow-editorialDark">
              <div className="absolute -top-5 left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-[#540B0E] border border-[#E09F3E] flex items-center justify-center text-[#FFF3B0] text-base shadow-lg">
                ❖
              </div>
              <div className="w-[270px] sm:w-[330px] h-[360px] sm:h-[430px] rounded-t-[180px] rounded-b-xl overflow-hidden border border-[#E09F3E]/40">
                <img
                  src={assetUrl('/images/event-wedding-hall.jpg')}
                  alt="Royal Hyderabad Wedding Banquet Celebration"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-5 text-center lg:text-left">
            <div className="font-telugu text-base text-[#FFF3B0]">శుభ వివాహం</div>
            <div className="text-[11px] font-bold tracking-[0.28em] text-[#E09F3E] uppercase">
              {BRAND.name.toUpperCase()} WEDDING CATERING · HYDERABAD
            </div>
            <h1 className="font-editorial text-5xl sm:text-6xl lg:text-7xl font-semibold leading-[1.02] text-white">
              Make Your Wedding
              <br />
              Celebration <span className="italic text-[#FFF3B0]">Unforgettable</span>
            </h1>
            <div className="flex items-center justify-center lg:justify-start gap-3 text-[#E09F3E]">
              <span className="w-12 h-px bg-[#E09F3E]/70" />
              <span>✦</span>
              <span className="w-12 h-px bg-[#E09F3E]/70" />
            </div>
            <p className="text-base text-[#FFFDF2]/90 max-w-lg mx-auto lg:mx-0 leading-relaxed">
              Celebrate your special moments with extraordinary food, traditional Telugu &amp; Nizami flavours, live royal counters, and warm family hospitality.
            </p>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-2">
              <button
                type="button"
                onClick={scrollToShowcase}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#E09F3E] hover:bg-[#FFF3B0] text-[#540B0E] font-bold text-xs tracking-[0.14em] uppercase shadow-brassGlow transition-all"
              >
                Explore Wedding Menus <ArrowDown className="w-3.5 h-3.5" />
              </button>
              <a
                href={getWhatsAppUrl(`Hi ${BRAND.name}, we are planning a wedding in Hyderabad and would love to discuss wedding catering.`)}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white font-bold text-xs tracking-[0.14em] uppercase shadow-lg transition-all"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp Wedding Desk
              </a>
            </div>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 pt-2">
              {['Veg & non-veg menus', 'Live counters', 'Free wedding menu PDF'].map((pill) => (
                <span
                  key={pill}
                  className="px-4 py-1.5 rounded-full border border-[#E09F3E]/45 bg-[#335C67]/75 text-xs text-[#FFF3B0]"
                >
                  {pill}
                </span>
              ))}
            </div>
          </div>
        </div>

        <DiyaRow />
      </section>

      <WeddingGoldBorder />

      {/* ==================== STATIC WEDDING MENU SHORTLISTER (ZERO FORMS) ==================== */}
      <section id="wedding-showcase" className="bg-custard-woven text-[#540B0E] py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-12 no-print">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#540B0E] text-[#FFF3B0] text-[10.5px] font-bold tracking-[0.22em] uppercase">
              <Sparkles className="w-3.5 h-3.5 text-[#E09F3E]" />
              ROYAL WEDDING CURATION
            </div>
            <h2 className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#540B0E] mt-4 leading-tight">
              Browse every function. <span className="italic text-[#9E2A2B]">Shortlist your dishes.</span>
            </h2>
            <p className="text-sm sm:text-base text-[#335C67] mt-3">
              Tap the functions and signature dishes you love, print a royal family menu card, or send your shortlist straight to our wedding desk on WhatsApp.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8 space-y-8 no-print">
              <div className="rounded-3xl bg-white border border-[#E09F3E]/40 p-6 sm:p-8 shadow-editorial space-y-5">
                <div>
                  <h3 className="font-editorial text-3xl font-bold text-[#540B0E]">
                    1. Select your wedding functions
                  </h3>
                  <p className="text-xs text-[#335C67] mt-1">
                    Tap every ritual or celebration you want {BRAND.name} to cater.
                  </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {WEDDING_FUNCTIONS_CATALOG.map((fn) => {
                    const active = selectedFunctions.includes(fn.id);
                    return (
                      <button
                        key={fn.id}
                        type="button"
                        onClick={() => toggleFunction(fn.id)}
                        className={`p-4 rounded-2xl border text-left transition-all flex items-center justify-between gap-3 ${
                          active
                            ? 'bg-[#540B0E] text-white border-[#540B0E] shadow-md'
                            : 'bg-[#FFFDF2] border-[#E09F3E]/45 text-[#540B0E] hover:border-[#9E2A2B]'
                        }`}
                      >
                        <div>
                          <div className="font-semibold text-sm">{fn.name}</div>
                          <div
                            className={`text-xs mt-0.5 ${
                              active ? 'text-[#FFF3B0]' : 'text-[#335C67]'
                            }`}
                          >
                            Typical: {fn.defaultMeal} · ~{fn.defaultGuests} guests
                          </div>
                        </div>
                        <div
                          className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${
                            active ? 'bg-[#E09F3E] text-[#540B0E]' : 'border border-[#E09F3E]'
                          }`}
                        >
                          {active ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="rounded-3xl bg-white border border-[#E09F3E]/40 p-6 sm:p-8 shadow-editorial space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="font-editorial text-3xl font-bold text-[#540B0E]">
                      2. Shortlist signature dishes ({foodType})
                    </h3>
                    <p className="text-xs text-[#335C67] mt-0.5">
                      Selected {pickedDishes.length} dishes — tap any item to add or remove.
                    </p>
                  </div>
                  <div className="flex gap-1.5">
                    {(['Veg', 'Non-veg'] as const).map((f) => (
                      <button
                        key={f}
                        type="button"
                        onClick={() => setFoodType(f)}
                        className={`px-4 py-1.5 rounded-full text-xs font-bold inline-flex items-center gap-1.5 ${
                          foodType === f
                            ? 'bg-[#540B0E] text-[#FFF3B0]'
                            : 'bg-[#FFF8D6] text-[#540B0E]'
                        }`}
                      >
                        <span className={f === 'Veg' ? 'veg-indicator' : 'nonveg-indicator'} />
                        {f}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-5">
                  {Object.entries(WEDDING_MENU_CATALOG).map(([cat, list]) => {
                    const items = foodType === 'Veg' ? list.veg : list.nonveg;
                    return (
                      <div key={cat} className="border-b border-[#FFF3B0] pb-4 last:border-b-0">
                        <div className="text-xs font-bold tracking-[0.18em] uppercase text-[#9E2A2B] mb-2.5">
                          {cat}
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {items.map((dish) => {
                            const picked = pickedDishes.includes(dish);
                            return (
                              <button
                                key={dish}
                                type="button"
                                onClick={() => toggleDish(dish)}
                                className={`px-3.5 py-1.5 rounded-full text-xs font-medium inline-flex items-center gap-1.5 transition-all ${
                                  picked
                                    ? 'bg-[#335C67] text-[#FFF3B0] shadow-sm'
                                    : 'bg-[#FFFDF2] border border-[#E09F3E]/45 text-[#540B0E] hover:border-[#9E2A2B]'
                                }`}
                              >
                                {picked && <Check className="w-3 h-3 text-[#E09F3E]" />}
                                {dish}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 lg:sticky lg:top-24">
              <div className="text-[10.5px] font-bold tracking-[0.22em] text-[#9E2A2B] uppercase mb-2 no-print">
                YOUR WEDDING SHORTLIST
              </div>
              <div className="rounded-3xl bg-white border border-[#E09F3E]/55 overflow-hidden shadow-editorial">
                <div className="bg-[#540B0E] text-center px-6 py-7 relative border-b-2 border-[#E09F3E]">
                  <div className="text-[10px] font-bold tracking-[0.24em] text-[#E09F3E] uppercase">
                    {BRAND.name.toUpperCase()} CATERING
                  </div>
                  <div className="font-editorial text-3xl font-bold text-white mt-1">
                    Our Wedding Menu
                  </div>
                  <div className="mt-3 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#335C67] text-[11px] text-[#FFF3B0]">
                    <span>{foodType} Curation</span> · <span>{pickedDishes.length} Dishes</span>
                  </div>
                </div>

                <div className="p-6 space-y-4 text-xs text-[#335C67]">
                  <div>
                    <div className="font-bold uppercase tracking-widest text-[10px] text-[#9E2A2B] mb-1.5">
                      Functions ({selectedFunctionNames.length})
                    </div>
                    {selectedFunctionNames.length > 0 ? (
                      <div className="flex flex-wrap gap-1.5">
                        {selectedFunctionNames.map((fn) => (
                          <span
                            key={fn}
                            className="px-2.5 py-1 rounded-full bg-[#FFF8D6] border border-[#E09F3E]/50 text-[#540B0E] text-[11px] font-medium"
                          >
                            {fn}
                          </span>
                        ))}
                      </div>
                    ) : (
                      <p className="text-[#335C67]/75 italic">Tap any function to shortlist.</p>
                    )}
                  </div>

                  <div>
                    <div className="font-bold uppercase tracking-widest text-[10px] text-[#9E2A2B] mb-1.5">
                      Shortlisted Dishes ({pickedDishes.length})
                    </div>
                    {pickedDishes.length > 0 ? (
                      <ul className="space-y-1 max-h-56 overflow-y-auto pr-1">
                        {pickedDishes.map((d) => (
                          <li key={d} className="flex items-center gap-1.5 text-[#540B0E]">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#E09F3E] shrink-0" />
                            <span>{d}</span>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-[#335C67]/75 italic">Tap dishes on the left to shortlist.</p>
                    )}
                  </div>

                  <div className="pt-3 border-t border-[#FFF3B0] space-y-2.5 no-print">
                    <a
                      href={getWhatsAppUrl(whatsappSummary)}
                      target="_blank"
                      rel="noreferrer"
                      className="w-full py-3 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white font-bold text-xs tracking-wider uppercase flex items-center justify-center gap-2 shadow-md transition-all"
                    >
                      <MessageCircle className="w-4 h-4" />
                      Share Shortlist on WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={() => window.print()}
                      className="w-full py-2.5 rounded-full border border-[#335C67]/35 hover:border-[#540B0E] text-[#335C67] hover:text-[#540B0E] font-bold text-xs tracking-wider uppercase flex items-center justify-center gap-2 transition-all"
                    >
                      <Printer className="w-3.5 h-3.5" />
                      Print / Save Menu PDF
                    </button>
                  </div>

                  <div className="text-center text-[11px] text-[#335C67]">
                    Prices on request · confirmed after our call
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <WeddingGoldBorder />
      <footer className="bg-garnet-atelier py-16 text-center px-6 no-print">
        <div className="max-w-2xl mx-auto space-y-4">
          <h2 className="font-editorial text-4xl sm:text-5xl font-semibold text-white">
            Your wedding, <span className="italic text-[#FFF3B0]">our blessing</span>
          </h2>
          <div className="font-telugu text-sm text-[#E09F3E]">
            మీ ఇంట శుభకార్యం మా బాధ్యత
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
            <a
              href={getWhatsAppUrl(whatsappSummary)}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#E09F3E] hover:bg-[#FFF3B0] text-[#540B0E] font-bold text-xs tracking-[0.14em] uppercase shadow-brassGlow"
            >
              WhatsApp Enquiry
            </a>
            <a
              href={`tel:${BRAND.phoneClean}`}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#E09F3E]/60 text-[#FFF3B0] font-bold text-xs"
            >
              <Phone className="w-3.5 h-3.5 text-[#E09F3E]" />
              {BRAND.phone}
            </a>
          </div>

          <div className="pt-8 border-t border-[#FFF3B0]/15 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-[#FFF3B0]/85">
            <button type="button" onClick={scrollToShowcase} className="hover:text-[#E09F3E]">
              Wedding Menus
            </button>
            <Link to="/" className="hover:text-[#E09F3E]">Home</Link>
            <Link to="/veg-menu" className="hover:text-[#E09F3E]">Veg Menu</Link>
            <Link to="/non-veg-menu" className="hover:text-[#E09F3E]">Non-Veg Menu</Link>
            <Link to="/gallery" className="hover:text-[#E09F3E]">Gallery</Link>
            <Link to="/contact" className="hover:text-[#E09F3E]">Contact Us</Link>
          </div>
          <div className="text-[11px] text-[#FFF3B0]/65 pt-2">
            {BRAND.fullName} · Wedding catering in Hyderabad · Prices on request · © 2026 {BRAND.name}
          </div>
        </div>
      </footer>
    </div>
  );
};
