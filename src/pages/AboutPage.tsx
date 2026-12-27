import React from 'react';
import { MessageCircle, ShieldCheck, Award, Sparkles, Clock } from 'lucide-react';
import { BRAND, VIDEOS, getWhatsAppUrl } from '../data/cateringData';
import { assetUrl } from '../utils/assetUrl';
import { SubpageHero } from '../components/SubpageHero';
import { BrassSectionRule } from '../components/Decorations';
import { NeedCustomPackageBanner, PlanFeastBanner } from '../components/MenuExtras';

const PROMISES = [
  {
    icon: Award,
    title: 'Professional Service',
    desc: 'Expert caterers delivering seamless hospitality for weddings, parties, and events.',
  },
  {
    icon: Sparkles,
    title: 'Exceptional Values',
    desc: 'Best catering packages with unmatched taste, quality, and complete satisfaction.',
  },
  {
    icon: Clock,
    title: 'Convenience',
    desc: 'Hassle-free catering solutions tailored for every occasion across Hyderabad.',
  },
  {
    icon: ShieldCheck,
    title: 'Hygiene and Safety',
    desc: 'Fresh, hygienic food prepared with strict safety and quality standards.',
  },
];

const EVENT_STRIP = [
  'Housewarmings',
  'Birthdays',
  'Corporate events',
  'Poojas',
  'Festivals',
  'Outdoor events',
  'Weddings',
];

export const AboutPage: React.FC = () => {
  return (
    <div className="bg-[#FFFDF2] text-[#540B0E]">
      <SubpageHero
        breadcrumb="About Us"
        eyebrow="OUR STORY"
        titleWhite="ABOUT"
        titleGold="US"
        telugu="మా కథ"
        subtitle="The Only Language We Speak Is The Food Language."
        showActions={false}
        circleImage="/images/about-chef.jpg"
        videoBg={VIDEOS.culinaryBg}
      />

      <section className="py-20 bg-[#FFFDF2]">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5">
            <div className="relative">
              <div className="absolute -inset-3 rounded-3xl border border-[#E09F3E]/55 translate-x-2 translate-y-2 pointer-events-none" />
              <div className="relative rounded-3xl overflow-hidden border border-[#E09F3E]/40 shadow-editorial bg-white">
                <img
                  src={assetUrl('/images/about-chef.jpg')}
                  alt={`${BRAND.name} Master Chef`}
                  className="w-full h-[420px] object-cover"
                />
                <div className="absolute bottom-4 left-4 right-4 rounded-2xl bg-[#335C67]/92 backdrop-blur-md border border-[#FFF3B0]/35 p-4 text-white">
                  <div className="text-[10px] font-bold tracking-[0.2em] uppercase text-[#FFF3B0]">
                    TWO DEDICATED HYDERABAD KITCHENS
                  </div>
                  <div className="text-xs text-[#E6F1F3] mt-1">
                    Uppal &amp; Kukatpally · 100% separate Veg &amp; Non-Veg cookware
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <BrassSectionRule label="Who We Are" />
            <h2 className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#540B0E] leading-[1.06]">
              Trusted Caterers in <span className="italic text-[#9E2A2B]">Hyderabad</span>
            </h2>
            <p className="text-base text-[#335C67] leading-relaxed">
              {BRAND.fullName} is a leading catering company in Hyderabad, committed to delivering delicious, hygienic, and affordable catering services for every occasion. From weddings and birthday parties to corporate events and festive celebrations, we ensure every meal delights your guests. Our expertise in veg and non-veg catering in Hyderabad has made us a preferred choice across Kukatpally, Secunderabad, Gachibowli, Miyapur, LB Nagar, and all major Hyderabad locations.
            </p>
            <div className="pt-2">
              <a
                href={getWhatsAppUrl(`Hi ${BRAND.name}, I would like to plan an event in Hyderabad.`)}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white font-bold text-xs tracking-[0.16em] uppercase shadow-editorial transition-all"
              >
                <MessageCircle className="w-4 h-4" />
                Plan Your Event on WhatsApp
              </a>
            </div>
          </div>
        </div>

        {/* Architectural Stats Strip in Black Cherry (#540B0E) */}
        <div className="max-w-5xl mx-auto px-6 mt-16">
          <div className="rounded-3xl bg-[#540B0E] text-white border border-[#E09F3E]/45 grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-[#FFF3B0]/15 shadow-editorialDark">
            {[
              { value: '400', suffix: '+', label: 'Daily Services' },
              { value: '3,000', suffix: '+', label: 'Home Events' },
              { value: '4.9', suffix: '★', label: 'Customer Ratings' },
              { value: '175', suffix: '+', label: 'Wedding Events' },
            ].map((s) => (
              <div key={s.label} className="p-7 text-center">
                <div className="font-editorial text-4xl sm:text-5xl font-bold text-white">
                  {s.value}
                  <span className="text-[#E09F3E]">{s.suffix}</span>
                </div>
                <div className="text-xs tracking-widest uppercase text-[#FFF3B0]/85 mt-1.5">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Editorial Marquee Ticker in Dark Slate Grey (#335C67) */}
      <div className="py-4 bg-[#335C67] border-y border-[#E09F3E]/40 overflow-hidden marquee-wrapper">
        <div className="animate-marquee-ticker items-center gap-10 font-editorial italic text-xl text-[#FFF3B0]">
          {[...EVENT_STRIP, ...EVENT_STRIP, ...EVENT_STRIP].map((ev, i) => (
            <span key={i} className="inline-flex items-center gap-10 shrink-0">
              <span>{ev}</span>
              <span className="text-[#E09F3E] text-xs not-italic">✦</span>
            </span>
          ))}
        </div>
      </div>

      {/* What We Promise */}
      <section className="py-20 bg-[#FFF8D6]/65">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
            <div className="flex justify-center">
              <BrassSectionRule label="What We Promise" />
            </div>
            <h2 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#540B0E]">
              Food made the <span className="italic text-[#9E2A2B]">family way</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PROMISES.map((p, idx) => {
              const Icon = p.icon;
              return (
                <div
                  key={p.title}
                  className="rounded-3xl bg-white border border-[#E09F3E]/40 p-7 space-y-4 hover:border-[#9E2A2B] hover:-translate-y-1 transition-all shadow-sm hover:shadow-editorial"
                >
                  <div className="flex items-center justify-between">
                    <div className="w-11 h-11 rounded-2xl bg-[#335C67] text-[#FFF3B0] flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="font-editorial text-3xl font-bold text-[#E09F3E]/50">
                      0{idx + 1}
                    </span>
                  </div>
                  <h3 className="font-editorial text-2xl font-bold text-[#540B0E]">{p.title}</h3>
                  <p className="text-sm text-[#335C67] leading-relaxed">{p.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <NeedCustomPackageBanner
        headingPrefix="The only language we speak is"
        headingItalic="the food language."
        subtitle="Message us your date and guest count on WhatsApp — we'll send a menu and a clear quote within 30 minutes."
      />

      <PlanFeastBanner />
    </div>
  );
};
