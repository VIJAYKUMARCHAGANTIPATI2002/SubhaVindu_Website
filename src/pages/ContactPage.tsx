import React from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  MapPin,
  Mail,
  Phone,
  MessageCircle,
  ArrowUpRight,
  Clock,
  Instagram,
  Youtube,
  Sparkles,
} from 'lucide-react';
import { BRAND, HYDERABAD_AREAS, getWhatsAppUrl } from '../data/cateringData';
import { SubpageHero } from '../components/SubpageHero';
import { BrassSectionRule } from '../components/Decorations';
import { PlanFeastBanner } from '../components/MenuExtras';

const WHATSAPP_TOPICS = [
  {
    title: 'Pure Veg Catering Quote',
    price: 'from ₹240 / plate',
    desc: 'Silver (₹240), Gold (₹270), Platinum (₹320) & Diamond (₹420) packages.',
    diet: 'veg' as const,
    msg: 'Hi SubhaVindu, I would like a Pure Veg catering quote in Hyderabad.',
  },
  {
    title: 'Non-Veg Catering Quote',
    price: 'from ₹320 / plate',
    desc: 'Silver (₹320), Platinum (₹500), Diamond (₹580) & Premium (₹650) menus.',
    diet: 'nonveg' as const,
    msg: 'Hi SubhaVindu, I would like a Non-Veg catering quote in Hyderabad.',
  },
  {
    title: 'Breakfast Tiffin Packages',
    price: 'from ₹180 / plate',
    desc: 'Basic (₹180) & Premium (₹250) South Indian morning menus.',
    diet: 'veg' as const,
    msg: 'Hi SubhaVindu, I would like to book a Breakfast catering package in Hyderabad.',
  },
  {
    title: 'Grand Wedding & Tasting',
    price: 'Custom royal menus',
    desc: 'Multi-function wedding feasts, live counters, and complimentary tastings.',
    diet: 'both' as const,
    msg: 'Hi SubhaVindu, we are planning a wedding in Hyderabad and would like to discuss menus and tasting.',
  },
  {
    title: 'Below 30 Guests Platter Boxes',
    price: '₹16,000 fixed / boxes',
    desc: 'Hot ready-to-serve trays delivered directly to your doorstep.',
    diet: 'both' as const,
    msg: 'Hi SubhaVindu, I would like to order Platter Boxes for an intimate gathering below 30 guests.',
  },
  {
    title: 'Corporate & Office Buffet',
    price: 'All-inclusive setup',
    desc: 'Punctual executive buffet spreads across HITEC City, Madhapur & Gachibowli.',
    diet: 'both' as const,
    msg: 'Hi SubhaVindu, I would like a quote for corporate event catering in Hyderabad.',
  },
];

export const ContactPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const pkgParam = searchParams.get('package');
  const areaParam = searchParams.get('area');

  const contextMessage = `Hi ${BRAND.name}, I would like a catering quote${
    pkgParam ? ` for ${pkgParam}` : ''
  }${areaParam ? ` in ${areaParam}, Hyderabad` : ' in Hyderabad'}. Please share today's details.`;

  return (
    <div className="bg-[#FFFDF2] text-[#540B0E]">
      <SubpageHero
        breadcrumb="Contact Us"
        eyebrow="LET'S PLAN YOUR FEAST"
        titleWhite="CONTACT"
        titleGold="CONCIERGE"
        telugu="మీ వేడుక, మా బాధ్యత"
        subtitle="Reach our catering desk directly on WhatsApp or by phone for instant menus and transparent quotes."
        circleImage="/images/event-corporate.jpg"
      />

      {/* Two Column Direct Concierge (Strictly Static — WhatsApp & Call Only) */}
      <section className="py-20 bg-[#FFFDF2]">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-5">
            <div className="space-y-3">
              <BrassSectionRule label="Get In Touch" />
              <h2 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#540B0E] leading-[1.06]">
                We&apos;d love to <span className="italic text-[#9E2A2B]">cook for you.</span>
              </h2>
              <p className="text-sm sm:text-base text-[#335C67] leading-relaxed">
                {BRAND.fullName} ensures seamless coordination and service for events, delivering delicious food and memorable experiences across Hyderabad.
              </p>
            </div>

            <div className="space-y-3.5 pt-2">
              <a
                href={getWhatsAppUrl(contextMessage)}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4 rounded-2xl bg-[#335C67] text-white border border-[#E09F3E]/55 hover:border-[#FFF3B0] p-5 transition-all shadow-editorial group"
              >
                <div className="w-11 h-11 rounded-xl bg-[#25D366]/20 text-[#25D366] flex items-center justify-center shrink-0">
                  <MessageCircle className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <div className="text-[10.5px] font-bold tracking-[0.18em] text-[#FFF3B0] uppercase">
                    WHATSAPP CONCIERGE
                  </div>
                  <div className="text-sm font-semibold text-white mt-0.5">
                    Chat with our team — reply within 30 mins
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#FFF3B0]" />
              </a>

              <a
                href={`tel:${BRAND.phoneClean}`}
                className="flex items-center gap-4 rounded-2xl bg-white border border-[#E09F3E]/40 hover:border-[#9E2A2B] p-5 transition-all shadow-sm group"
              >
                <div className="w-11 h-11 rounded-xl bg-[#FFF8D6] border border-[#E09F3E]/45 text-[#9E2A2B] flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <div className="text-[10.5px] font-bold tracking-[0.18em] text-[#9E2A2B] uppercase">
                    LET&apos;S TALK
                  </div>
                  <div className="text-sm font-semibold text-[#540B0E] mt-0.5">{BRAND.phone}</div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#9E2A2B]" />
              </a>

              <a
                href={`mailto:${BRAND.email}`}
                className="flex items-center gap-4 rounded-2xl bg-white border border-[#E09F3E]/40 hover:border-[#9E2A2B] p-5 transition-all shadow-sm group"
              >
                <div className="w-11 h-11 rounded-xl bg-[#FFF8D6] border border-[#E09F3E]/45 text-[#9E2A2B] flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <div className="text-[10.5px] font-bold tracking-[0.18em] text-[#9E2A2B] uppercase">
                    EMAIL SUPPORT
                  </div>
                  <div className="text-sm font-semibold text-[#540B0E] mt-0.5">{BRAND.email}</div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#9E2A2B]" />
              </a>

              <a
                href="https://maps.google.com/?q=Uppal+Chilkanagar+Hyderabad+500039"
                target="_blank"
                rel="noreferrer"
                className="flex items-start gap-4 rounded-2xl bg-white border border-[#E09F3E]/40 hover:border-[#9E2A2B] p-5 transition-all shadow-sm group"
              >
                <div className="w-11 h-11 rounded-xl bg-[#FFF8D6] border border-[#E09F3E]/45 text-[#9E2A2B] flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div className="flex-1 text-xs leading-relaxed text-[#335C67] space-y-1">
                  <div className="text-[10.5px] font-bold tracking-[0.18em] text-[#9E2A2B] uppercase">
                    OUR HYDERABAD KITCHENS
                  </div>
                  <div>
                    <strong className="text-[#540B0E]">Branch 1:</strong> Uppal Chilkanagar, Hyderabad 500039
                  </div>
                  <div>
                    <strong className="text-[#540B0E]">Branch 2:</strong> Kukatpally, Vivekananda Nagar, back side Royal Enfield showroom, Hyderabad
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#9E2A2B] shrink-0" />
              </a>
            </div>

            <div className="pt-2 flex items-center justify-between flex-wrap gap-3">
              <div className="inline-flex items-center gap-2 text-xs font-medium text-[#335C67]">
                <Clock className="w-4 h-4 text-[#E09F3E]" />
                {BRAND.hours}
              </div>
              <div className="flex items-center gap-2.5">
                <a
                  href="#instagram"
                  aria-label="Instagram"
                  className="w-9 h-9 rounded-full border border-[#E09F3E]/50 bg-white flex items-center justify-center text-[#540B0E] hover:bg-[#540B0E] hover:text-[#FFF3B0] transition-all"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a
                  href="#youtube"
                  aria-label="YouTube"
                  className="w-9 h-9 rounded-full border border-[#E09F3E]/50 bg-white flex items-center justify-center text-[#540B0E] hover:bg-[#540B0E] hover:text-[#FFF3B0] transition-all"
                >
                  <Youtube className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div className="rounded-3xl bg-white border border-[#E09F3E]/45 p-7 sm:p-9 shadow-editorial space-y-6">
              <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-[#FFF3B0]">
                <div>
                  <div className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-[0.22em] text-[#9E2A2B] uppercase">
                    <Sparkles className="w-3.5 h-3.5 text-[#E09F3E]" />
                    INSTANT WHATSAPP ENQUIRY
                  </div>
                  <h3 className="font-editorial text-3xl sm:text-4xl font-bold text-[#540B0E] mt-1">
                    Tap your requirement to{' '}
                    <span className="italic text-[#9E2A2B]">chat directly.</span>
                  </h3>
                </div>
                {(pkgParam || areaParam) && (
                  <a
                    href={getWhatsAppUrl(contextMessage)}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#25D366] text-white text-xs font-bold shadow"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    Continue for {pkgParam || areaParam}
                  </a>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {WHATSAPP_TOPICS.map((topic) => (
                  <a
                    key={topic.title}
                    href={getWhatsAppUrl(
                      areaParam ? `${topic.msg} Location: ${areaParam}, Hyderabad.` : topic.msg
                    )}
                    target="_blank"
                    rel="noreferrer"
                    className="group rounded-2xl bg-[#FFFDF2] border border-[#E09F3E]/40 hover:border-[#25D366] hover:bg-white p-5 flex flex-col justify-between gap-3 transition-all shadow-sm"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="inline-flex items-center gap-1.5 text-[10.5px] font-bold tracking-wider uppercase text-[#9E2A2B]">
                          {topic.diet === 'veg' && <span className="veg-indicator" />}
                          {topic.diet === 'nonveg' && <span className="nonveg-indicator" />}
                          {topic.price}
                        </span>
                        <MessageCircle className="w-4 h-4 text-[#25D366] shrink-0" />
                      </div>
                      <h4 className="font-editorial text-2xl font-bold text-[#540B0E] group-hover:text-[#9E2A2B] transition-colors leading-snug">
                        {topic.title}
                      </h4>
                      <p className="text-xs text-[#335C67] mt-1.5 leading-relaxed">{topic.desc}</p>
                    </div>
                    <div className="text-[11px] font-bold tracking-wider uppercase text-[#335C67] group-hover:text-[#15803D] inline-flex items-center gap-1 pt-1">
                      Message on WhatsApp <ArrowUpRight className="w-3.5 h-3.5" />
                    </div>
                  </a>
                ))}
              </div>

              <div className="pt-4 border-t border-[#FFF3B0]">
                <div className="text-[10.5px] font-bold tracking-[0.2em] uppercase text-[#9E2A2B] mb-3">
                  Serving All Hyderabad Areas
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {HYDERABAD_AREAS.map((area) => (
                    <a
                      key={area}
                      href={getWhatsAppUrl(
                        `Hi ${BRAND.name}, I need catering services in ${area}, Hyderabad. Please share today's menu and prices.`
                      )}
                      target="_blank"
                      rel="noreferrer"
                      className="px-3 py-1 rounded-full text-xs text-[#335C67] bg-[#FFF8D6]/70 border border-[#E09F3E]/40 hover:border-[#9E2A2B] hover:text-[#540B0E] transition-colors"
                    >
                      {area}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-20 bg-[#FFFDF2]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="rounded-3xl overflow-hidden border-2 border-[#E09F3E]/45 shadow-editorial h-[360px] bg-[#FFF8D6]">
            <iframe
              title="SubhaVindu Hyderabad Locations"
              src="https://www.google.com/maps?q=Hyderabad,+Telangana&output=embed"
              className="w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      <PlanFeastBanner />
    </div>
  );
};
