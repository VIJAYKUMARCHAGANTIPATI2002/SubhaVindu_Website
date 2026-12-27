import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { assetUrl } from '../utils/assetUrl';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Phone,
  Play,
  Pause,
  Star,
  Truck,
  Package,
  Users,
  MessageCircle,
  ClipboardList,
  UtensilsCrossed,
  CalendarCheck2,
  ChefHat,
  X,
  Plus,
  Minus,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import {
  BRAND,
  VIDEOS,
  VEG_PACKAGES,
  NONVEG_PACKAGES,
  SERVICE_OCCASIONS,
  SIGNATURE_DISHES,
  HOW_IT_WORKS_STEPS,
  REVIEWS,
  EVENT_MARQUEE_ROW1,
  EVENT_MARQUEE_ROW2,
  REELS_DATA,
  BLOG_POSTS,
  FAQS,
  HYDERABAD_AREAS,
  CateringPackage,
  getWhatsAppUrl,
} from '../data/cateringData';
import { BrassSectionRule } from '../components/Decorations';
import { FullMenuModal } from '../components/FullMenuModal';

const GUEST_PRESETS = [55, 100, 150, 300, 500];

export const HomePage: React.FC = () => {
  const heroVideoRef = useRef<HTMLVideoElement | null>(null);
  const [heroPlaying, setHeroPlaying] = useState(true);

  const [pkgTab, setPkgTab] = useState<'veg' | 'nonveg'>('veg');
  const [guestCount, setGuestCount] = useState<number>(150);
  const [modalPkg, setModalPkg] = useState<CateringPackage | null>(null);

  const [activeOccasionIdx, setActiveOccasionIdx] = useState<number>(0);
  const [dishIdx, setDishIdx] = useState<number>(0);
  const [storyExpanded, setStoryExpanded] = useState(false);
  const [reviewPage, setReviewPage] = useState(0);
  const [activeReel, setActiveReel] = useState<(typeof REELS_DATA)[number] | null>(null);
  const [activeBlog, setActiveBlog] = useState<(typeof BLOG_POSTS)[number] | null>(null);
  const [openFaq, setOpenFaq] = useState<number>(0);

  // Pure static WhatsApp occasion/diet concierge picker (zero form inputs)
  const [waOccasion, setWaOccasion] = useState('Wedding');
  const [waDiet, setWaDiet] = useState<'Veg' | 'Non-veg' | 'Both'>('Veg');

  const displayedPackages =
    pkgTab === 'veg' ? VEG_PACKAGES : NONVEG_PACKAGES.filter((p) => p.price !== null);

  const toggleHeroVideo = () => {
    const v = heroVideoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play().catch(() => {});
      setHeroPlaying(true);
    } else {
      v.pause();
      setHeroPlaying(false);
    }
  };

  const scrollToQuote = (occasion?: string) => {
    if (occasion) setWaOccasion(occasion);
    document.getElementById('quote-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  const stepIcons = [ClipboardList, UtensilsCrossed, CalendarCheck2, ChefHat];

  return (
    <div className="bg-[#FFFDF2] text-[#540B0E]">
      {/* ==================== 1. FULL-BLEED CINEMATIC VIDEO HERO (#540B0E BLACK CHERRY) ==================== */}
      <section className="relative min-h-[94vh] flex flex-col justify-end pt-36 lg:pt-44 pb-10 overflow-hidden bg-[#540B0E] text-white">
        <video
          ref={heroVideoRef}
          autoPlay
          muted
          loop
          playsInline
          poster={assetUrl('/images/hero-biryani.jpg')}
          className="absolute inset-0 w-full h-full object-cover scale-[1.03]"
        >
          <source src={VIDEOS.heroBg} type="video/mp4" />
        </video>

        {/* Dramatic Black Cherry -> Slate Evening Vignette */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#540B0E]/92 via-[#540B0E]/72 to-[#335C67]/45" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#540B0E] via-transparent to-[#540B0E]/65" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full flex-1 flex flex-col justify-between gap-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end pt-6">
            {/* Left Editorial Headline */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-[#335C67]/80 border border-[#FFF3B0]/40 backdrop-blur-md">
                <span className="w-2 h-2 rounded-full bg-[#E09F3E]" />
                <span className="text-[11px] font-bold tracking-[0.22em] uppercase text-[#FFF3B0]">
                  {BRAND.fullName}
                </span>
                <span className="font-telugu text-xs text-white/90">· {BRAND.teluguName}</span>
              </div>

              <h1 className="font-editorial text-5xl sm:text-6xl lg:text-[78px] font-semibold leading-[0.98] tracking-tight text-white">
                Food Catering
                <br />
                Services in <span className="italic text-[#FFF3B0]">Hyderabad</span>
              </h1>

              <p className="text-base sm:text-lg text-[#FFFDF2]/90 max-w-xl leading-relaxed">
                Authentic Telugu banana-leaf feasts, royal Hyderabadi dum biryani, and seamless hospitality for weddings, house functions, poojas, and corporate events.
              </p>

              {/* Transparent Starting Rates Strip */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-[#540B0E]/85 border border-[#E09F3E]/45 backdrop-blur-md text-sm">
                  <span className="veg-indicator" />
                  <span className="text-[#FFFDF2]/85">Veg from</span>
                  <strong className="font-editorial text-xl font-bold text-[#FFF3B0]">₹240</strong>
                </div>
                <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-[#540B0E]/85 border border-[#E09F3E]/45 backdrop-blur-md text-sm">
                  <span className="nonveg-indicator" />
                  <span className="text-[#FFFDF2]/85">Non-veg from</span>
                  <strong className="font-editorial text-xl font-bold text-[#FFF3B0]">₹320</strong>
                </div>
                <span className="text-xs tracking-wider uppercase text-[#FFF3B0]/85">
                  per plate · all inclusive
                </span>
              </div>

              {/* Bifurcated Conversion CTAs */}
              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <a
                  href="#packages"
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#E09F3E] hover:bg-[#FFF3B0] text-[#540B0E] font-bold text-xs tracking-[0.16em] uppercase shadow-brassGlow transition-all"
                >
                  Explore Packages
                  <ArrowRight className="w-4 h-4" />
                </a>
                <Link
                  to="/weddings"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#9E2A2B] hover:bg-[#FFF3B0] hover:text-[#540B0E] border border-[#E09F3E]/50 text-[#FFF3B0] font-bold text-xs tracking-[0.16em] uppercase transition-all"
                >
                  Wedding Atelier
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
                <a
                  href={getWhatsAppUrl(`Hi ${BRAND.name}, I would like to see catering packages in Hyderabad.`)}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white font-bold text-xs tracking-[0.16em] uppercase shadow-lg transition-all"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp
                </a>
              </div>
            </div>

            {/* Right Floating Hospitality Credential Card in Dark Slate Grey (#335C67) */}
            <div className="lg:col-span-5 flex lg:justify-end">
              <div className="w-full max-w-sm rounded-3xl bg-[#335C67]/88 backdrop-blur-xl border border-[#FFF3B0]/35 p-6 space-y-5 shadow-editorialDark">
                <div className="flex items-center justify-between gap-3 pb-4 border-b border-white/15">
                  <div>
                    <div className="text-[10px] font-bold tracking-[0.22em] uppercase text-[#FFF3B0]">
                      HYDERABAD&apos;S TRUSTED CATERER
                    </div>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="font-editorial text-3xl font-bold text-white">4.8</span>
                      <div className="flex items-center gap-0.5">
                        {[0, 1, 2, 3, 4].map((s) => (
                          <Star key={s} className="w-3.5 h-3.5 fill-[#E09F3E] text-[#E09F3E]" />
                        ))}
                      </div>
                      <span className="text-xs text-[#FFFDF2]/85">(470+ Google)</span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={toggleHeroVideo}
                    aria-label={heroPlaying ? 'Pause background reel' : 'Play background reel'}
                    className="w-10 h-10 rounded-full border border-[#FFF3B0]/45 bg-[#540B0E]/60 hover:bg-[#E09F3E] hover:text-[#540B0E] text-[#FFF3B0] flex items-center justify-center transition-all shrink-0"
                  >
                    {heroPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="rounded-xl bg-[#540B0E]/45 border border-[#FFF3B0]/20 p-3">
                    <div className="font-editorial text-2xl font-bold text-[#FFF3B0]">3,000+</div>
                    <div className="text-[#FFFDF2]/85 mt-0.5">Home &amp; Pooja Feasts</div>
                  </div>
                  <div className="rounded-xl bg-[#540B0E]/45 border border-[#FFF3B0]/20 p-3">
                    <div className="font-editorial text-2xl font-bold text-[#FFF3B0]">175+</div>
                    <div className="text-[#FFFDF2]/85 mt-0.5">Grand Weddings</div>
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs text-[#FFFDF2] pt-1">
                  <span className="inline-flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-[#E09F3E]" />
                    Separate Veg &amp; Non-Veg Kitchens
                  </span>
                  <a
                    href={`tel:${BRAND.phoneClean}`}
                    className="text-[#FFF3B0] font-bold hover:underline"
                  >
                    Call Now
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-5 border-t border-[#FFF3B0]/20 flex flex-wrap items-center justify-between gap-4 text-[11px] tracking-[0.18em] uppercase text-[#FFF3B0]/85">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              <span>Breakfast from ₹180</span>
              <span className="text-[#E09F3E]">✦</span>
              <span>Pure Veg from ₹240</span>
              <span className="text-[#E09F3E]">✦</span>
              <span>Non-Veg from ₹320</span>
            </div>
            <div>Uppal &amp; Kukatpally Kitchens</div>
          </div>
        </div>
      </section>

      {/* ==================== 2. CATERING PACKAGES STUDIO (VANILLA CUSTARD CANVAS) ==================== */}
      <section id="packages" className="py-24 bg-[#FFFDF2] text-[#540B0E]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-12 border-b border-[#E09F3E]/30">
            <div className="lg:col-span-6 space-y-3">
              <BrassSectionRule label="Catering Packages · ప్యాకేజీలు" />
              <h2 className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#540B0E] leading-[1.04]">
                Pick a package. <span className="italic text-[#9E2A2B]">Change any dish.</span>
              </h2>
              <p className="text-sm sm:text-base text-[#335C67] max-w-lg">
                Fixed per-plate pricing — freshly cooked food, uniformed service boys, plates, glasses, tissues, and Hyderabad transport included.
              </p>
            </div>

            <div className="lg:col-span-6 flex flex-col sm:flex-row lg:flex-col xl:flex-row items-stretch sm:items-center justify-end gap-4">
              {/* Veg / Non-Veg Segmented Control */}
              <div className="inline-flex p-1.5 rounded-2xl bg-[#FFF8D6] border border-[#E09F3E]/45">
                <button
                  type="button"
                  onClick={() => setPkgTab('veg')}
                  className={`flex-1 sm:flex-initial px-6 py-2.5 rounded-xl transition-all ${
                    pkgTab === 'veg'
                      ? 'bg-[#540B0E] text-[#FFF3B0] shadow-md'
                      : 'text-[#335C67] hover:text-[#540B0E]'
                  }`}
                >
                  <div className="flex items-center justify-center gap-2 font-bold text-xs tracking-wider uppercase">
                    <span className="veg-indicator" />
                    Pure Veg
                  </div>
                  <div
                    className={`text-[11px] text-center mt-0.5 ${
                      pkgTab === 'veg' ? 'text-[#E09F3E]' : 'text-[#335C67]'
                    }`}
                  >
                    from ₹240/plate
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => setPkgTab('nonveg')}
                  className={`flex-1 sm:flex-initial px-6 py-2.5 rounded-xl transition-all ${
                    pkgTab === 'nonveg'
                      ? 'bg-[#540B0E] text-[#FFF3B0] shadow-md'
                      : 'text-[#335C67] hover:text-[#540B0E]'
                  }`}
                >
                  <div className="flex items-center justify-center gap-2 font-bold text-xs tracking-wider uppercase">
                    <span className="nonveg-indicator" />
                    Non-Veg
                  </div>
                  <div
                    className={`text-[11px] text-center mt-0.5 ${
                      pkgTab === 'nonveg' ? 'text-[#E09F3E]' : 'text-[#335C67]'
                    }`}
                  >
                    from ₹320/plate
                  </div>
                </button>
              </div>

              {/* Pure Static Guest Estimate Preset Pills (Zero Inputs) */}
              <div className="rounded-2xl bg-white border border-[#E09F3E]/40 px-4 py-3 shadow-sm">
                <div className="flex items-center justify-between gap-3 text-xs mb-2">
                  <span className="font-semibold text-[#335C67]">Estimate for</span>
                  <span className="font-editorial text-xl font-bold text-[#9E2A2B]">
                    {guestCount} guests
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  {GUEST_PRESETS.map((cnt) => (
                    <button
                      key={cnt}
                      type="button"
                      onClick={() => setGuestCount(cnt)}
                      className={`px-2.5 py-1 rounded-full text-[11px] font-bold transition-colors ${
                        guestCount === cnt
                          ? 'bg-[#335C67] text-[#FFF3B0]'
                          : 'bg-[#FFF8D6] text-[#540B0E] hover:bg-[#E09F3E]/30'
                      }`}
                    >
                      {cnt}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* 4 Architectural Menu Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
            {displayedPackages.map((pkg, idx) => {
              const estTotal = (pkg.price ?? 0) * guestCount;
              const isFeatured = idx === 2;
              return (
                <div
                  key={pkg.id}
                  className={`group rounded-3xl overflow-hidden flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 ${
                    isFeatured
                      ? 'bg-[#540B0E] text-white border-2 border-[#E09F3E] shadow-editorialDark'
                      : 'bg-white text-[#540B0E] border border-[#E09F3E]/35 shadow-editorial hover:border-[#9E2A2B]'
                  }`}
                >
                  <div>
                    <div className="relative h-40 overflow-hidden">
                      <img
                        src={pkg.image}
                        alt={pkg.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#540B0E]/80 via-transparent to-transparent" />
                      <div className="absolute top-3 left-3">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#FFF3B0] text-[#540B0E] text-[10px] font-bold tracking-wider uppercase shadow-sm">
                          <span className={pkg.type === 'veg' ? 'veg-indicator' : 'nonveg-indicator'} />
                          {pkg.dishesCount} Dishes
                        </span>
                      </div>
                      {isFeatured && (
                        <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-[#E09F3E] text-[#540B0E] text-[10px] font-extrabold tracking-wider uppercase">
                          Popular
                        </span>
                      )}
                    </div>

                    <div className="p-6">
                      <div className="flex items-baseline justify-between gap-2">
                        <h3 className="font-editorial text-3xl font-bold leading-none">
                          {pkg.shortName}
                        </h3>
                        <span
                          className={`text-[11px] uppercase tracking-wider font-semibold ${
                            isFeatured ? 'text-[#FFF3B0]' : 'text-[#335C67]'
                          }`}
                        >
                          {pkg.type === 'veg' ? 'Pure Veg' : 'Non-Veg'}
                        </span>
                      </div>

                      <div
                        className={`mt-4 pb-4 border-b border-dashed ${
                          isFeatured ? 'border-[#FFF3B0]/25' : 'border-[#E09F3E]/40'
                        }`}
                      >
                        <div className="flex items-baseline gap-1.5">
                          <span
                            className={`font-editorial text-4xl font-bold leading-none ${
                              isFeatured ? 'text-[#FFF3B0]' : 'text-[#9E2A2B]'
                            }`}
                          >
                            {pkg.priceLabel}
                          </span>
                          <span
                            className={`text-xs ${
                              isFeatured ? 'text-[#FFF3B0]/80' : 'text-[#335C67]'
                            }`}
                          >
                            /plate
                          </span>
                        </div>
                        {pkg.price && (
                          <div
                            className={`text-[11px] mt-1.5 ${
                              isFeatured ? 'text-[#FFFDF2]/85' : 'text-[#335C67]'
                            }`}
                          >
                            Est. ~₹{estTotal.toLocaleString('en-IN')} for {guestCount} guests
                          </div>
                        )}
                      </div>

                      <div className="mt-4">
                        <div
                          className={`text-[10px] font-bold tracking-[0.18em] uppercase mb-2.5 ${
                            isFeatured ? 'text-[#E09F3E]' : 'text-[#9E2A2B]'
                          }`}
                        >
                          {pkg.previewCategory}
                        </div>
                        <ul
                          className={`space-y-1.5 text-xs sm:text-sm ${
                            isFeatured ? 'text-[#FFFDF2]/95' : 'text-[#335C67]'
                          }`}
                        >
                          {pkg.previewItems.map((item) => (
                            <li key={item} className="flex items-center gap-2">
                              <Check className="w-3.5 h-3.5 text-[#E09F3E] shrink-0" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                        <button
                          type="button"
                          onClick={() => setModalPkg(pkg)}
                          className={`mt-3 text-xs font-bold hover:underline inline-flex items-center gap-1 ${
                            isFeatured ? 'text-[#FFF3B0]' : 'text-[#9E2A2B]'
                          }`}
                        >
                          + {pkg.moreCount} more dishes
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="px-6 pb-6 grid grid-cols-2 gap-2.5">
                    <a
                      href={getWhatsAppUrl(
                        `Hi ${BRAND.name}, I would like to book the ${pkg.name} (${pkg.priceLabel}/plate) for ~${guestCount} guests.`
                      )}
                      target="_blank"
                      rel="noreferrer"
                      className={`py-2.5 px-3 rounded-full text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${
                        isFeatured
                          ? 'bg-[#E09F3E] hover:bg-[#FFF3B0] text-[#540B0E]'
                          : 'bg-[#9E2A2B] hover:bg-[#540B0E] text-[#FFF3B0]'
                      }`}
                    >
                      <MessageCircle
                        className={`w-3.5 h-3.5 ${isFeatured ? 'text-[#540B0E]' : 'text-[#FFF3B0]'}`}
                      />
                      Book
                    </a>
                    <button
                      type="button"
                      onClick={() => setModalPkg(pkg)}
                      className={`py-2.5 px-3 rounded-full border text-xs font-bold transition-colors ${
                        isFeatured
                          ? 'border-[#FFF3B0]/35 hover:border-[#FFF3B0] text-[#FFF3B0]'
                          : 'border-[#335C67]/35 hover:border-[#540B0E] text-[#335C67] hover:text-[#540B0E]'
                      }`}
                    >
                      Full Menu
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* All-Inclusive Transparency Strip */}
          <div className="mt-10 rounded-2xl bg-[#FFF8D6] border border-[#E09F3E]/40 px-6 py-4 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-2.5">
              {['Plates & glasses', 'Tissues', 'Service boys', 'Transportation', 'All inclusive'].map(
                (item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#E09F3E]/40 text-xs font-semibold text-[#540B0E]"
                  >
                    <Check className="w-3.5 h-3.5 text-[#9E2A2B]" />
                    {item}
                  </span>
                )
              )}
            </div>
            <div className="text-xs text-[#335C67] font-medium text-center md:text-right">
              Not included: Tables, dustbin &amp; handwash arranged by host.
            </div>
          </div>
        </div>
      </section>

      {/* ==================== 3. INTIMATE GATHERINGS (<30 GUESTS) IN DARK SLATE GREY (#335C67) ==================== */}
      <section className="py-16 bg-[#FFF8D6]/60">
        <div className="max-w-7xl mx-auto px-6">
          <div className="rounded-3xl bg-[#335C67] text-white overflow-hidden shadow-editorialDark border border-[#E09F3E]/45 grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-6 p-8 sm:p-12 lg:p-14 flex flex-col justify-center space-y-6">
              <BrassSectionRule label="Below 30 Guests · Direct Delivery" light />
              <h2 className="font-editorial text-4xl sm:text-5xl font-semibold text-white leading-[1.06]">
                Below 30 guests?{' '}
                <span className="italic text-[#FFF3B0]">Book your food directly.</span>
              </h2>
              <p className="text-sm sm:text-base text-[#E6F1F3] leading-relaxed">
                For birthdays, poojas, and intimate house parties under 30 guests, book ready-to-serve platter boxes with {BRAND.name} (or our fixed all-inclusive ₹16,000 package). Pick your menu on WhatsApp and we deliver it piping hot.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                {[
                  { icon: Truck, label: 'Delivered hot to your door' },
                  { icon: Package, label: 'Disposable trays, no staff needed' },
                  { icon: Users, label: 'Best for parties below 30 guests' },
                ].map((feat) => {
                  const Icon = feat.icon;
                  return (
                    <div
                      key={feat.label}
                      className="rounded-2xl bg-[#540B0E]/40 border border-[#FFF3B0]/20 p-4 space-y-2"
                    >
                      <div className="w-8 h-8 rounded-full bg-[#E09F3E] text-[#540B0E] flex items-center justify-center">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="text-xs font-medium text-[#FFFDF2] leading-snug">
                        {feat.label}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <a
                  href={getWhatsAppUrl(
                    `Hi ${BRAND.name}, I would like to order ready-to-serve Platter Boxes for a party below 30 guests.`
                  )}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#E09F3E] hover:bg-[#FFF3B0] text-[#540B0E] font-bold text-xs tracking-[0.16em] uppercase shadow-brassGlow transition-all"
                >
                  Book Platter Boxes on WhatsApp
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <span className="text-xs text-[#FFF3B0]/85">
                  Bigger event? See full menus above.
                </span>
              </div>
            </div>

            <div className="lg:col-span-6 relative min-h-[340px]">
              <img
                src={assetUrl('/images/platter-box.jpg')}
                alt="Ready-to-serve Indian Meal Platter Box"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#335C67]/75 via-transparent to-transparent lg:bg-gradient-to-r lg:from-[#335C67] lg:via-transparent lg:to-transparent" />
              <div className="absolute top-6 right-6 w-24 h-24 rounded-full bg-[#FFF3B0] text-[#540B0E] border-2 border-[#E09F3E] shadow-2xl flex flex-col items-center justify-center leading-none">
                <span className="font-editorial text-2xl font-bold">&lt;30</span>
                <span className="text-[9px] font-bold tracking-[0.2em] uppercase text-[#9E2A2B] mt-1">
                  GUESTS
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== 4. INTERACTIVE OCCASIONS ACCORDION STRIP ==================== */}
      <section className="py-24 bg-[#FFFDF2] text-[#540B0E]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="space-y-3">
              <BrassSectionRule label="Our Service · మా సేవలు" />
              <h2 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#540B0E]">
                Top Caterers in Hyderabad –{' '}
                <span className="italic text-[#9E2A2B]">{BRAND.fullName}</span>
              </h2>
            </div>
            <p className="text-sm text-[#335C67]">
              Select any occasion to preview &amp; get its instant WhatsApp quote.
            </p>
          </div>

          <div className="flex flex-col lg:flex-row gap-4 lg:h-[440px]">
            {SERVICE_OCCASIONS.map((svc, idx) => {
              const active = activeOccasionIdx === idx;
              return (
                <div
                  key={svc.subtitle}
                  onMouseEnter={() => setActiveOccasionIdx(idx)}
                  onClick={() => setActiveOccasionIdx(idx)}
                  className={`relative rounded-3xl overflow-hidden cursor-pointer transition-all duration-500 border ${
                    active
                      ? 'lg:flex-[2.6] h-[340px] lg:h-full border-[#E09F3E] shadow-editorialDark'
                      : 'lg:flex-1 h-[120px] lg:h-full border-[#E09F3E]/35'
                  }`}
                >
                  <img
                    src={svc.image}
                    alt={svc.subtitle}
                    className={`w-full h-full object-cover transition-transform duration-700 ${
                      active ? 'scale-105' : 'scale-100 brightness-75'
                    }`}
                  />
                  <div
                    className={`absolute inset-0 transition-opacity duration-300 ${
                      active
                        ? 'bg-gradient-to-t from-[#540B0E]/95 via-[#540B0E]/45 to-transparent'
                        : 'bg-[#335C67]/65 hover:bg-[#540B0E]/55'
                    }`}
                  />

                  <div className="absolute top-5 left-5 right-5 flex items-center justify-between gap-2 text-white">
                    <span className="font-editorial text-2xl font-bold text-[#FFF3B0] shrink-0">
                      0{idx + 1}
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-[#540B0E]/75 backdrop-blur-md border border-[#FFF3B0]/30 text-[9.5px] font-bold tracking-[0.14em] uppercase whitespace-nowrap truncate text-[#FFF3B0]">
                      {svc.occasion}
                    </span>
                  </div>

                  <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 text-white">
                    <h3
                      className={`font-editorial font-bold leading-tight transition-all ${
                        active ? 'text-2xl sm:text-3xl' : 'text-xl lg:text-2xl'
                      }`}
                    >
                      {active ? svc.subtitle : svc.occasion}
                    </h3>
                    <div
                      className={`overflow-hidden transition-all duration-500 ${
                        active ? 'max-h-40 opacity-100 mt-2.5' : 'max-h-0 opacity-0'
                      }`}
                    >
                      <p className="text-sm text-[#FFFDF2]/90 leading-relaxed max-w-md">
                        {svc.description}
                      </p>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          scrollToQuote(svc.occasion);
                        }}
                        className="mt-4 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#E09F3E] hover:bg-[#FFF3B0] text-[#540B0E] text-xs font-bold uppercase tracking-wider transition-all"
                      >
                        Get {svc.occasion} Price
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ==================== 5. SIGNATURE DISHES TASTING STAGE (#335C67 SLATE TEAL) ==================== */}
      <section className="py-24 bg-slate-grid text-white border-y border-[#E09F3E]/35">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="relative p-2.5 rounded-3xl border border-[#FFF3B0]/40 bg-[#540B0E]/35 shadow-editorialDark">
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-[#540B0E]">
                  {SIGNATURE_DISHES.map((dish, i) => (
                    <img
                      key={dish.title}
                      src={dish.image}
                      alt={dish.title}
                      className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ${
                        i === dishIdx ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
                      }`}
                    />
                  ))}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#540B0E]/90 via-transparent to-transparent" />
                  <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
                    <div>
                      <span className="inline-block px-3 py-1 rounded-full bg-[#E09F3E] text-[#540B0E] text-[10px] font-extrabold tracking-[0.18em] uppercase">
                        {SIGNATURE_DISHES[dishIdx].tag}
                      </span>
                      <h3 className="font-editorial text-4xl font-bold text-white mt-2">
                        {SIGNATURE_DISHES[dishIdx].title}
                      </h3>
                    </div>
                    <Link
                      to={SIGNATURE_DISHES[dishIdx].ctaTo}
                      className="px-5 py-2.5 rounded-full bg-[#FFF3B0] hover:bg-[#E09F3E] text-[#540B0E] text-xs font-bold tracking-wider uppercase transition-all shrink-0"
                    >
                      {SIGNATURE_DISHES[dishIdx].ctaLabel} →
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <BrassSectionRule label="Signature Tasting Room" light />
              <div>
                <h2 className="font-editorial text-4xl sm:text-5xl font-semibold text-white leading-tight">
                  Cooked fresh, <span className="italic text-[#FFF3B0]">served hot</span>
                </h2>
                <p className="text-sm text-[#E5F0F2] mt-2">
                  Explore eight signature favourites prepared from scratch on the morning of your celebration.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                {SIGNATURE_DISHES.map((dish, i) => {
                  const active = i === dishIdx;
                  return (
                    <button
                      key={dish.title}
                      type="button"
                      onClick={() => setDishIdx(i)}
                      onMouseEnter={() => setDishIdx(i)}
                      className={`text-left px-4 py-3.5 rounded-2xl border transition-all flex items-center justify-between gap-3 ${
                        active
                          ? 'bg-[#540B0E] border-[#E09F3E] text-white shadow-lg'
                          : 'bg-white/[0.06] border-white/15 text-[#FFFDF2] hover:border-[#FFF3B0]/55'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className={`font-editorial text-xl font-bold ${
                            active ? 'text-[#E09F3E]' : 'text-[#FFF3B0]/50'
                          }`}
                        >
                          0{i + 1}
                        </span>
                        <div>
                          <div className="font-editorial text-xl font-semibold leading-tight">
                            {dish.title}
                          </div>
                          <div className="text-[10px] tracking-[0.16em] uppercase text-[#FFF3B0]/85 mt-0.5">
                            {dish.tag}
                          </div>
                        </div>
                      </div>
                      <ArrowRight
                        className={`w-4 h-4 transition-transform ${
                          active ? 'text-[#E09F3E] translate-x-0.5' : 'opacity-40'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== 6. CATERING IN ACTION — FOREGROUND VIDEO REELS (#540B0E) ==================== */}
      <section className="py-24 bg-[#540B0E] text-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="space-y-3">
              <BrassSectionRule label="Live Cinema Reels · మా వంటకాలు" light />
              <h2 className="font-editorial text-4xl sm:text-5xl font-semibold text-white">
                Catering <span className="italic text-[#FFF3B0]">in action</span>
              </h2>
            </div>
            <p className="text-sm text-[#FFF3B0]/80 max-w-md">
              Watch our real event setups, brass buffets, and live culinary stations in motion. Tap any reel to expand in full cinema mode.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            {REELS_DATA.map((reel) => (
              <button
                key={reel.title}
                type="button"
                onClick={() => setActiveReel(reel)}
                className="group relative aspect-[9/15] rounded-3xl overflow-hidden border border-[#E09F3E]/40 hover:border-[#FFF3B0] text-left shadow-editorialDark transition-all bg-[#3D070A]"
              >
                <video
                  autoPlay
                  muted
                  loop
                  playsInline
                  poster={reel.image}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                >
                  <source src={reel.video} type="video/mp4" />
                </video>
                <div className="absolute inset-0 bg-gradient-to-t from-[#540B0E]/95 via-black/15 to-[#540B0E]/45" />

                <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#E09F3E] text-[#540B0E] text-[10px] font-extrabold tracking-wider uppercase">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#540B0E] animate-pulse" />
                    REEL · {reel.duration}
                  </span>
                  <div className="w-8 h-8 rounded-full bg-white p-0.5 border border-[#FFF3B0] overflow-hidden shadow">
                    <img src={BRAND.logo} alt={BRAND.name} className="w-full h-full object-contain" />
                  </div>
                </div>

                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="p-3.5 rounded-full bg-[#540B0E]/65 backdrop-blur-md border border-[#FFF3B0]/60 text-[#FFF3B0] flex items-center justify-center group-hover:scale-110 group-hover:bg-[#E09F3E] group-hover:border-[#E09F3E] group-hover:text-[#540B0E] transition-all">
                    <Play className="w-5 h-5 fill-current ml-0.5" />
                  </div>
                </div>

                <div className="absolute bottom-4 left-4 right-4 space-y-1">
                  <div className="font-editorial font-bold text-2xl text-white leading-tight">
                    {reel.title}
                  </div>
                  <p className="text-[11px] text-[#FFF3B0]/90 line-clamp-2 leading-snug">
                    {reel.subtitle}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== 7. HERITAGE FEATURE STORY (VANILLA CUSTARD CANVAS) ==================== */}
      <section className="py-24 bg-[#FFFDF2] text-[#540B0E]">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 relative">
            <div className="rounded-3xl overflow-hidden border-2 border-[#E09F3E]/45 shadow-editorial">
              <img
                src={assetUrl('/images/banana-leaf-feast.jpg')}
                alt="Traditional Banana Leaf Feast"
                className="w-full h-[400px] object-cover"
              />
            </div>
            <div className="hidden sm:block absolute -bottom-6 -right-6 w-44 h-44 rounded-2xl overflow-hidden border-4 border-[#FFF3B0] shadow-editorialDark">
              <img
                src={assetUrl('/images/about-chef.jpg')}
                alt="SubhaVindu Master Chef"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-5 lg:pl-4">
            <BrassSectionRule label={`${BRAND.name} · ${BRAND.teluguName}`} />
            <h2 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#540B0E] leading-[1.06]">
              Best Caterers in Hyderabad for Weddings, Parties &amp;{' '}
              <span className="italic text-[#9E2A2B]">Events</span>
            </h2>
            <p className="text-base text-[#335C67] leading-relaxed">
              When you search for the best caterers in Hyderabad, {BRAND.fullName} stands out for our experience, hygiene, and authentic home-style taste. We provide full-service catering for:
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-[#540B0E] pt-1">
              {[
                'Grand weddings and receptions',
                'Corporate events and office catering',
                'Birthdays, anniversaries & small gatherings',
                'Traditional poojas and family functions',
              ].map((pt) => (
                <li
                  key={pt}
                  className="flex items-center gap-3 rounded-xl bg-white border border-[#E09F3E]/35 px-4 py-3"
                >
                  <span className="w-2 h-2 rotate-45 bg-[#9E2A2B] shrink-0" />
                  <span className="font-medium">{pt}</span>
                </li>
              ))}
            </ul>

            {storyExpanded && (
              <p className="text-sm text-[#335C67] leading-relaxed pt-2 bg-[#FFF8D6] border border-[#E09F3E]/45 rounded-2xl p-4">
                With dedicated kitchens in Uppal and Kukatpally, separate vegetarian and non-vegetarian cookware, and 15+ years of culinary mastery across Telugu, Andhra, Telangana, and Hyderabadi cuisines, every dish is prepared fresh on the morning of your celebration.
              </p>
            )}

            <button
              type="button"
              onClick={() => setStoryExpanded((v) => !v)}
              className="inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.14em] uppercase text-[#9E2A2B] hover:text-[#540B0E] pt-1"
            >
              {storyExpanded ? 'Show less' : 'Read our kitchen story'}
              <ChevronDown
                className={`w-4 h-4 transition-transform ${storyExpanded ? 'rotate-180' : ''}`}
              />
            </button>
          </div>
        </div>
      </section>

      {/* ==================== 8. HOW IT WORKS (ARCHITECTURAL 4-STEP TIMELINE) ==================== */}
      <section className="py-24 bg-[#FFF8D6]/65 border-y border-[#E09F3E]/30">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <div className="flex justify-center">
              <BrassSectionRule label="How It Works · ఎలా పనిచేస్తుంది" />
            </div>
            <h2 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#540B0E]">
              From enquiry to <span className="italic text-[#9E2A2B]">feast</span>
            </h2>
          </div>

          <div className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div
              className="hidden lg:block absolute top-14 left-12 right-12 h-px bg-gradient-to-r from-[#E09F3E]/25 via-[#9E2A2B] to-[#E09F3E]/25 pointer-events-none"
              aria-hidden="true"
            />
            {HOW_IT_WORKS_STEPS.map((step, idx) => {
              const Icon = stepIcons[idx];
              const isFinal = idx === 3;
              return (
                <div
                  key={step.num}
                  className={`relative rounded-3xl p-7 border transition-all hover:-translate-y-1 ${
                    isFinal
                      ? 'bg-[#9E2A2B] text-white border-[#E09F3E] shadow-editorialDark'
                      : 'bg-white text-[#540B0E] border-[#E09F3E]/40 shadow-editorial'
                  }`}
                >
                  <div className="flex items-center justify-between mb-6">
                    <div
                      className={`w-12 h-12 rounded-2xl flex items-center justify-center ${
                        isFinal
                          ? 'bg-[#FFF3B0] text-[#540B0E]'
                          : 'bg-[#335C67] text-[#FFF3B0]'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <span
                      className={`font-editorial text-4xl font-bold leading-none ${
                        isFinal ? 'text-[#FFF3B0]/45' : 'text-[#E09F3E]/45'
                      }`}
                    >
                      {step.num}
                    </span>
                  </div>
                  <h3 className="font-editorial text-2xl font-bold leading-snug">{step.title}</h3>
                  <p
                    className={`text-sm mt-2.5 leading-relaxed ${
                      isFinal ? 'text-[#FFFDF2]/90' : 'text-[#335C67]'
                    }`}
                  >
                    {step.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ==================== 9. FROM OUR EVENTS DUAL MARQUEE ==================== */}
      <section className="py-20 bg-[#FFFDF2] overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2.5">
            <BrassSectionRule label="Real Events · మా వేడుకలు" />
            <h2 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#540B0E]">
              From <span className="italic text-[#9E2A2B]">our events</span>
            </h2>
          </div>
          <Link
            to="/gallery"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full border border-[#335C67]/35 hover:border-[#540B0E] hover:bg-[#540B0E] hover:text-[#FFF3B0] text-[#335C67] text-xs font-bold tracking-[0.14em] uppercase transition-all self-start sm:self-auto"
          >
            See Full Gallery <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="space-y-4 marquee-wrapper">
          <div className="animate-marquee-left gap-4">
            {[...EVENT_MARQUEE_ROW1, ...EVENT_MARQUEE_ROW1].map((ev, i) => (
              <div
                key={`r1-${i}`}
                className="relative w-72 sm:w-80 h-56 rounded-2xl overflow-hidden shrink-0 border border-[#E09F3E]/40 shadow-sm"
              >
                <img src={ev.image} alt={ev.caption} className="w-full h-full object-cover" />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#540B0E]/90 to-transparent p-4">
                  <div className="text-xs font-semibold text-[#FFF3B0]">{ev.caption}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="animate-marquee-right gap-4">
            {[...EVENT_MARQUEE_ROW2, ...EVENT_MARQUEE_ROW2].map((ev, i) => (
              <div
                key={`r2-${i}`}
                className="relative w-72 sm:w-80 h-56 rounded-2xl overflow-hidden shrink-0 border border-[#E09F3E]/40 shadow-sm"
              >
                <img src={ev.image} alt={ev.caption} className="w-full h-full object-cover" />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#540B0E]/90 to-transparent p-4">
                  <div className="text-xs font-semibold text-[#FFF3B0]">{ev.caption}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== 10. REVIEWS & MULTI-PLATFORM ACCLAIM ==================== */}
      <section className="py-24 bg-[#FFF8D6]/65 border-t border-[#E09F3E]/30">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <div className="flex justify-center">
              <BrassSectionRule label="650+ Happy Reviews" />
            </div>
            <h2 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#540B0E]">
              Rated the <span className="italic text-[#9E2A2B]">best caterers</span>
            </h2>
            <p className="text-sm text-[#335C67]">
              Families and corporate teams across Hyderabad rate us consistently on every major platform.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-10">
            {[
              { platform: 'GOOGLE', score: '4.8', sub: '470 reviews' },
              { platform: 'JUSTDIAL', score: '4.5', sub: 'Verified ratings' },
              { platform: 'WEDMEGOOD', score: '5', sub: 'Wedding reviews' },
              { platform: 'WEDDINGWIRE', score: '5', sub: 'Wedding reviews' },
            ].map((r) => (
              <div
                key={r.platform}
                className="rounded-2xl bg-white border border-[#E09F3E]/40 p-6 text-center shadow-sm"
              >
                <div className="text-[10.5px] font-bold tracking-[0.2em] text-[#335C67] uppercase">
                  {r.platform}
                </div>
                <div className="font-editorial text-4xl sm:text-5xl font-bold text-[#540B0E] mt-1.5">
                  {r.score}
                  <span className="text-base text-[#335C67] font-sans font-normal"> /5</span>
                </div>
                <div className="flex items-center justify-center gap-0.5 my-2">
                  {[0, 1, 2, 3, 4].map((s) => (
                    <Star key={s} className="w-3.5 h-3.5 fill-[#E09F3E] text-[#E09F3E]" />
                  ))}
                </div>
                <div className="text-xs text-[#335C67]">{r.sub}</div>
              </div>
            ))}
          </div>

          <div className="max-w-3xl mx-auto mt-6 rounded-3xl bg-[#335C67] text-white border border-[#E09F3E]/45 p-7 shadow-editorialDark">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-9 h-9 rounded-full bg-white text-[#1a73e8] font-extrabold flex items-center justify-center text-sm shadow">
                G
              </div>
              <div>
                <div className="text-xs font-bold text-[#FFF3B0]">Google review summary</div>
                <div className="flex items-center gap-0.5 mt-0.5">
                  {[0, 1, 2, 3, 4].map((s) => (
                    <Star key={s} className="w-3 h-3 fill-[#E09F3E] text-[#E09F3E]" />
                  ))}
                </div>
              </div>
            </div>
            <p className="font-editorial italic text-xl sm:text-2xl text-[#FFFDF2] leading-relaxed">
              “Customers say the food is delicious and authentic, the staff are polite and on time, and the service is well organised — from house functions to big weddings.”
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-1 text-xs font-bold tracking-wider uppercase text-[#FFF3B0] hover:underline mt-4"
            >
              Read all 470 Google reviews <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-8">
            {REVIEWS.slice(reviewPage * 3, reviewPage * 3 + 3).map((rev) => (
              <div
                key={rev.author}
                className="rounded-3xl bg-white border border-[#E09F3E]/35 p-7 flex flex-col justify-between shadow-sm"
              >
                <div>
                  <div className="font-editorial text-5xl text-[#E09F3E] leading-none mb-2">“</div>
                  <p className="font-editorial italic text-xl text-[#540B0E] leading-relaxed">
                    {rev.quote}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-[#FFF3B0] flex items-center justify-between">
                  <div>
                    <div className="font-bold text-sm text-[#540B0E]">{rev.author}</div>
                    <div className="text-xs text-[#335C67]">{rev.meta}</div>
                  </div>
                  <div className="flex items-center gap-0.5">
                    {[0, 1, 2, 3, 4].map((s) => (
                      <Star key={s} className="w-3 h-3 fill-[#E09F3E] text-[#E09F3E]" />
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-center gap-3 mt-7">
            <button
              type="button"
              onClick={() => setReviewPage((p) => (p === 0 ? 1 : 0))}
              aria-label="Previous reviews"
              className="w-9 h-9 rounded-full border border-[#335C67]/30 bg-white flex items-center justify-center text-[#540B0E] hover:border-[#9E2A2B]"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            {[0, 1].map((dot) => (
              <button
                key={dot}
                type="button"
                onClick={() => setReviewPage(dot)}
                aria-label={`Review page ${dot + 1}`}
                className={`h-1.5 rounded-full transition-all ${
                  reviewPage === dot ? 'w-7 bg-[#9E2A2B]' : 'w-2 bg-[#E09F3E]/45'
                }`}
              />
            ))}
            <button
              type="button"
              onClick={() => setReviewPage((p) => (p === 1 ? 0 : 1))}
              aria-label="Next reviews"
              className="w-9 h-9 rounded-full border border-[#335C67]/30 bg-white flex items-center justify-center text-[#540B0E] hover:border-[#9E2A2B]"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* ==================== 11. DIRECT WHATSAPP CONCIERGE DESK (ZERO FORMS) ==================== */}
      <section id="quote-section" className="py-24 bg-cherry-grid text-white border-y border-[#E09F3E]/40">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <div className="font-telugu text-sm text-[#FFF3B0]">{BRAND.teluguGreeting}</div>
            <h2 className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-semibold text-white leading-[1.04]">
              {BRAND.fullName} <span className="italic text-[#FFF3B0]">In Hyd</span>
            </h2>
            <p className="text-base text-[#FFFDF2]/90 leading-relaxed">
              Searching for caterers in Hyderabad with price list, wedding catering services, or top catering companies in Hyderabad? Look no further. {BRAND.fullName} delivers taste, tradition, and trust at every event.
            </p>
            <p className="text-xs text-[#FFF3B0]/80">
              Reach us directly on WhatsApp or phone — we reply with the menu and today&apos;s written quote within 30 minutes.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={getWhatsAppUrl(`Hi ${BRAND.name}, please share today's catering price list and menus.`)}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white font-bold text-xs tracking-[0.14em] uppercase shadow-lg"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp
              </a>
              <a
                href={`tel:${BRAND.phoneClean}`}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#E09F3E] hover:bg-[#FFF3B0] text-[#540B0E] font-bold text-xs tracking-[0.14em] uppercase transition-all"
              >
                <Phone className="w-4 h-4" />
                {BRAND.phone}
              </a>
            </div>
          </div>

          {/* Right Crisp Static WhatsApp Concierge Card (Zero Forms) */}
          <div className="lg:col-span-6">
            <div className="rounded-3xl bg-[#FFF3B0] text-[#540B0E] p-3 shadow-editorialDark">
              <div className="rounded-2xl border border-[#E09F3E] p-6 sm:p-8 bg-[#FFFDF2] space-y-5">
                <div className="text-center">
                  <div className="font-telugu text-xs text-[#9E2A2B] font-semibold">
                    శుభ కార్యానికి రుచికరమైన విందు
                  </div>
                  <h3 className="font-editorial text-4xl font-bold text-[#540B0E] mt-1">
                    Get today&apos;s <span className="italic text-[#9E2A2B]">price on WhatsApp</span>
                  </h3>
                  <div className="text-xs text-[#335C67] mt-1">
                    Tap your occasion &amp; food preference — start a direct WhatsApp chat
                  </div>
                </div>

                <div>
                  <div className="text-[10.5px] font-bold tracking-[0.18em] uppercase text-[#9E2A2B] mb-2">
                    1. Select Occasion
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {['Wedding', 'Engagement', 'House function', 'Pooja', 'Birthday', 'Corporate', 'Other'].map(
                      (occ) => (
                        <button
                          key={occ}
                          type="button"
                          onClick={() => setWaOccasion(occ)}
                          className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                            waOccasion === occ
                              ? 'bg-[#540B0E] text-[#FFF3B0]'
                              : 'bg-white border border-[#E09F3E]/45 text-[#335C67] hover:border-[#9E2A2B]'
                          }`}
                        >
                          {occ}
                        </button>
                      )
                    )}
                  </div>
                </div>

                <div>
                  <div className="text-[10.5px] font-bold tracking-[0.18em] uppercase text-[#9E2A2B] mb-2">
                    2. Food Preference
                  </div>
                  <div className="grid grid-cols-3 gap-1.5 p-1 rounded-full bg-[#FFF8D6] border border-[#E09F3E]/35">
                    {(['Veg', 'Non-veg', 'Both'] as const).map((diet) => (
                      <button
                        key={diet}
                        type="button"
                        onClick={() => setWaDiet(diet)}
                        className={`py-2 rounded-full text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${
                          waDiet === diet
                            ? 'bg-[#335C67] text-[#FFF3B0] shadow-sm'
                            : 'text-[#540B0E]'
                        }`}
                      >
                        {diet === 'Veg' && <span className="veg-indicator" />}
                        {diet === 'Non-veg' && <span className="nonveg-indicator" />}
                        {diet}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2.5 pt-1">
                  <a
                    href={getWhatsAppUrl(
                      `Hi ${BRAND.name}, I would like today's ${waDiet} catering price list and menu for a ${waOccasion} in Hyderabad.`
                    )}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full py-3.5 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white font-bold text-xs tracking-[0.16em] uppercase flex items-center justify-center gap-2 shadow-lg transition-all"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Get {waOccasion} Quote on WhatsApp
                  </a>
                  <a
                    href={`tel:${BRAND.phoneClean}`}
                    className="w-full py-3 rounded-full border border-[#335C67]/35 hover:border-[#540B0E] text-[#335C67] hover:text-[#540B0E] font-bold text-xs tracking-[0.14em] uppercase flex items-center justify-center gap-2 transition-all"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#9E2A2B]" />
                    Call {BRAND.phone}
                  </a>
                </div>

                <div className="text-center text-[11px] text-[#335C67]">
                  Direct WhatsApp reply within 30 minutes · {BRAND.hours}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== 12. HYDERABAD CATERING JOURNAL (BLOG) ==================== */}
      <section id="blog" className="py-24 bg-[#FFFDF2] text-[#540B0E]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div className="space-y-2.5">
              <BrassSectionRule label="From Our Blog · బ్లాగ్" />
              <h2 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#540B0E]">
                Catering <span className="italic text-[#9E2A2B]">tips &amp; guides</span>
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setActiveBlog(BLOG_POSTS[0])}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#540B0E] hover:bg-[#9E2A2B] text-[#FFF3B0] font-bold text-xs uppercase tracking-[0.14em] self-start sm:self-auto"
            >
              Read Guides <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {BLOG_POSTS.map((post) => (
              <article
                key={post.id}
                onClick={() => setActiveBlog(post)}
                className="group cursor-pointer rounded-3xl overflow-hidden bg-white border border-[#E09F3E]/35 hover:border-[#9E2A2B] shadow-sm hover:shadow-editorial transition-all flex flex-col"
              >
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-[#335C67]/92 border border-[#FFF3B0]/40 text-[10px] font-bold tracking-[0.18em] text-[#FFF3B0] uppercase">
                    {post.area}
                  </span>
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <div className="text-[10.5px] font-bold tracking-[0.18em] text-[#9E2A2B]">
                      {post.date}
                    </div>
                    <h3 className="font-editorial text-2xl font-bold text-[#540B0E] mt-1.5 group-hover:text-[#9E2A2B] transition-colors leading-snug">
                      {post.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#335C67] mt-2 leading-relaxed">
                      {post.excerpt}
                    </p>
                  </div>
                  <div className="text-xs font-bold tracking-wider uppercase text-[#E09F3E] group-hover:text-[#9E2A2B] inline-flex items-center gap-1 pt-1">
                    Read Guide <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== 13. CATERING FAQS + SERVICE AREAS ==================== */}
      <section className="py-24 bg-[#FFF8D6]/65 border-t border-[#E09F3E]/30">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-12 space-y-2.5">
            <div className="flex justify-center">
              <BrassSectionRule label="Questions · సందేహాలు" />
            </div>
            <h2 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#540B0E]">
              Catering <span className="italic text-[#9E2A2B]">FAQs</span>
            </h2>
          </div>

          <div className="space-y-3">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.q}
                  className="rounded-2xl bg-white border border-[#E09F3E]/35 overflow-hidden shadow-sm transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 font-semibold text-sm sm:text-base text-[#540B0E] hover:text-[#9E2A2B] transition-colors"
                  >
                    <span>{faq.q}</span>
                    <span className="w-8 h-8 rounded-full bg-[#FFF8D6] border border-[#E09F3E]/45 flex items-center justify-center shrink-0 text-[#9E2A2B]">
                      {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-sm text-[#335C67] leading-relaxed border-t border-[#FFF3B0] pt-4">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-14 text-center">
            <div className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.22em] text-[#9E2A2B] uppercase mb-5">
              <Sparkles className="w-3.5 h-3.5 text-[#E09F3E]" />
              We Also Cater In
            </div>
            <div className="flex flex-wrap justify-center gap-2">
              {HYDERABAD_AREAS.map((area) => (
                <a
                  key={area}
                  href={getWhatsAppUrl(`Hi ${BRAND.name}, I need catering services in ${area}, Hyderabad.`)}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-1.5 rounded-full text-xs font-medium text-[#335C67] bg-white border border-[#E09F3E]/40 hover:border-[#9E2A2B] hover:text-[#540B0E] transition-all"
                >
                  {area}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      <FullMenuModal pkg={modalPkg} onClose={() => setModalPkg(null)} />

      {/* Cinema Foreground Video Reel Modal */}
      {activeReel && (
        <div
          className="fixed inset-0 z-[110] bg-[#540B0E]/88 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setActiveReel(null)}
        >
          <div
            className="relative max-w-sm w-full aspect-[9/15] rounded-3xl overflow-hidden border-2 border-[#E09F3E] shadow-editorialDark bg-black"
            onClick={(e) => e.stopPropagation()}
          >
            <video
              autoPlay
              loop
              controls
              playsInline
              poster={activeReel.image}
              className="w-full h-full object-cover"
            >
              <source src={activeReel.video} type="video/mp4" />
            </video>
            <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-[#540B0E]/95 via-[#540B0E]/45 to-transparent pointer-events-none" />
            <button
              type="button"
              onClick={() => setActiveReel(null)}
              aria-label="Close reel"
              className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[#540B0E]/80 hover:bg-[#E09F3E] text-[#FFF3B0] hover:text-[#540B0E] flex items-center justify-center transition-colors z-10"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="absolute bottom-14 left-5 right-5 space-y-2.5 z-10">
              <span className="px-2.5 py-0.5 rounded-full bg-[#E09F3E] text-[#540B0E] text-[10px] font-extrabold uppercase tracking-wider">
                {BRAND.name} Showcase Reel
              </span>
              <h3 className="font-editorial text-3xl font-bold text-white leading-none">
                {activeReel.title}
              </h3>
              <p className="text-xs text-[#FFF3B0]/90 leading-relaxed">{activeReel.subtitle}</p>
              <a
                href={getWhatsAppUrl(`Hi ${BRAND.name}, I loved your ${activeReel.title} reel! Share pricing details.`)}
                target="_blank"
                rel="noreferrer"
                className="w-full py-2.5 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-colors"
              >
                <MessageCircle className="w-4 h-4" /> Enquire for this setup
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Blog Reader Modal */}
      {activeBlog && (
        <div
          className="fixed inset-0 z-[110] bg-[#540B0E]/85 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setActiveBlog(null)}
        >
          <div
            className="bg-[#FFFDF2] text-[#540B0E] border border-[#E09F3E]/55 rounded-3xl max-w-2xl w-full max-h-[88vh] overflow-y-auto shadow-editorialDark"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-60">
              <img src={activeBlog.image} alt={activeBlog.title} className="w-full h-full object-cover" />
              <button
                type="button"
                onClick={() => setActiveBlog(null)}
                aria-label="Close guide"
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[#540B0E]/80 hover:bg-[#E09F3E] text-[#FFF3B0] hover:text-[#540B0E] flex items-center justify-center transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-7 sm:p-8 space-y-4">
              <div className="text-xs font-bold tracking-[0.2em] text-[#9E2A2B] uppercase">
                {activeBlog.area} · {activeBlog.date}
              </div>
              <h3 className="font-editorial text-3xl sm:text-4xl font-bold text-[#540B0E] leading-tight">
                {activeBlog.title}
              </h3>
              {activeBlog.content.map((para, i) => (
                <p key={i} className="text-sm sm:text-base text-[#335C67] leading-relaxed">
                  {para}
                </p>
              ))}
              <div className="pt-4">
                <a
                  href={getWhatsAppUrl(`Hi ${BRAND.name}, I'm planning an event in ${activeBlog.area}, Hyderabad. Please share catering packages.`)}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white font-bold text-xs uppercase tracking-[0.14em]"
                >
                  <MessageCircle className="w-4 h-4" />
                  Plan your {activeBlog.area} event on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
