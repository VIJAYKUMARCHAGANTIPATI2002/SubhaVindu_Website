import React from 'react';
import { Check, MessageCircle, Sparkles } from 'lucide-react';
import { BRAND, BREAKFAST_PACKAGES, getWhatsAppUrl } from '../data/cateringData';
import { assetUrl } from '../utils/assetUrl';
import { SubpageHero } from '../components/SubpageHero';
import { BrassSectionRule } from '../components/Decorations';
import {
  MenuSwitcher,
  NeedCustomPackageBanner,
  TermsSection,
  PlanFeastBanner,
} from '../components/MenuExtras';
import { CostEstimator } from '../components/CostEstimator';

export const BreakfastPage: React.FC = () => {
  return (
    <div className="bg-[#FFFDF2] text-[#540B0E]">
      <SubpageHero
        breadcrumb="Breakfast Menu"
        eyebrow="OUR MENUS"
        titleWhite="BREAKFAST"
        titleGold="MENU"
        telugu="అల్పాహారం"
        subtitle="Professional Catering Services in Hyderabad for Weddings, Corporate Events, and More."
        circleImage="/images/dish-dosa.jpg"
      />

      <section className="py-20 bg-[#FFFDF2]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
            <div className="space-y-2.5">
              <BrassSectionRule label="Select Your Package" />
              <h2 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#540B0E]">
                Our Breakfast <span className="italic text-[#9E2A2B]">packages</span>
              </h2>
            </div>
            <MenuSwitcher active="breakfast" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl">
            {BREAKFAST_PACKAGES.map((pkg) => (
              <div
                key={pkg.id}
                className={`rounded-3xl overflow-hidden flex flex-col justify-between transition-all ${
                  pkg.featured
                    ? 'bg-[#540B0E] text-white border-2 border-[#E09F3E] shadow-editorialDark'
                    : 'bg-white text-[#540B0E] border border-[#E09F3E]/40 shadow-editorial'
                }`}
              >
                <div>
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={assetUrl(pkg.featured ? '/images/dish-dosa.jpg' : '/images/hero-thali.jpg')}
                      alt={pkg.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#540B0E]/80 via-transparent to-transparent" />
                    <div className="absolute top-4 left-4 flex items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFF3B0] text-[#540B0E] text-[10px] font-bold tracking-wider uppercase">
                        <span className="veg-indicator" />
                        PURE VEG
                      </span>
                      {pkg.featured && (
                        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#E09F3E] text-[#540B0E] text-[10px] font-bold tracking-wider uppercase">
                          <Sparkles className="w-3 h-3" />
                          Most Popular
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="p-7 sm:p-8">
                    <h3 className="font-editorial text-3xl font-bold">{pkg.name}</h3>
                    <p
                      className={`text-sm mt-2 leading-relaxed ${
                        pkg.featured ? 'text-[#FFFDF2]/85' : 'text-[#335C67]'
                      }`}
                    >
                      {pkg.description}
                    </p>

                    <div
                      className={`mt-5 pb-5 border-b border-dashed flex items-baseline gap-2 ${
                        pkg.featured ? 'border-[#FFF3B0]/25' : 'border-[#E09F3E]/40'
                      }`}
                    >
                      <span
                        className={`font-editorial text-5xl font-bold ${
                          pkg.featured ? 'text-[#FFF3B0]' : 'text-[#9E2A2B]'
                        }`}
                      >
                        ₹{pkg.price}
                      </span>
                      <span
                        className={`text-xs ${
                          pkg.featured ? 'text-[#FFF3B0]/80' : 'text-[#335C67]'
                        }`}
                      >
                        /Starts From
                      </span>
                    </div>

                    <div className="mt-6">
                      <div
                        className={`text-[10.5px] font-bold tracking-[0.2em] uppercase mb-3.5 ${
                          pkg.featured ? 'text-[#E09F3E]' : 'text-[#9E2A2B]'
                        }`}
                      >
                        Items Included ({pkg.items.length})
                      </div>
                      <ul
                        className={`grid grid-cols-2 gap-y-2.5 gap-x-4 text-sm ${
                          pkg.featured ? 'text-[#FFFDF2]' : 'text-[#335C67]'
                        }`}
                      >
                        {pkg.items.map((item) => (
                          <li key={item} className="flex items-center gap-2">
                            <Check className="w-4 h-4 text-[#E09F3E] shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="px-7 pb-8 pt-2">
                  <a
                    href={getWhatsAppUrl(
                      `Hi ${BRAND.name}, I would like to book the Breakfast ${pkg.name} (₹${pkg.price}/starts from). Please share availability.`
                    )}
                    target="_blank"
                    rel="noreferrer"
                    className={`w-full py-3.5 rounded-full text-center text-xs font-bold tracking-[0.16em] uppercase inline-flex items-center justify-center gap-2 transition-all ${
                      pkg.featured
                        ? 'bg-[#E09F3E] hover:bg-[#FFF3B0] text-[#540B0E] shadow-brassGlow'
                        : 'bg-[#9E2A2B] hover:bg-[#540B0E] text-[#FFF3B0]'
                    }`}
                  >
                    <MessageCircle className="w-4 h-4" />
                    Book on WhatsApp
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CostEstimator
        options={[
          { label: 'Breakfast Basic Package', price: 180 },
          { label: 'Breakfast Premium Package', price: 250 },
        ]}
      />

      <NeedCustomPackageBanner />
      <TermsSection />
      <PlanFeastBanner />
    </div>
  );
};
