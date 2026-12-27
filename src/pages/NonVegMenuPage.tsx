import React, { useState } from 'react';
import { Phone, MessageCircle, ArrowUpRight } from 'lucide-react';
import { NONVEG_PACKAGES, BRAND, CateringPackage, getWhatsAppUrl } from '../data/cateringData';
import { SubpageHero } from '../components/SubpageHero';
import { BrassSectionRule } from '../components/Decorations';
import {
  MenuSwitcher,
  NeedCustomPackageBanner,
  TermsSection,
  PlanFeastBanner,
} from '../components/MenuExtras';
import { CostEstimator } from '../components/CostEstimator';
import { FullMenuModal } from '../components/FullMenuModal';

export const NonVegMenuPage: React.FC = () => {
  const [modalPkg, setModalPkg] = useState<CateringPackage | null>(null);

  const estimatorOptions = NONVEG_PACKAGES.filter((p) => p.price !== null).map((p) => ({
    label: p.name,
    price: p.price as number,
  }));

  return (
    <div className="bg-[#FFFDF2] text-[#540B0E]">
      <SubpageHero
        breadcrumb="Non-Veg Menu"
        eyebrow="OUR MENUS"
        titleWhite="NON-VEG"
        titleGold="MENUS"
        telugu="మాంసాహారం"
        subtitle="Professional Non Veg Catering in Hyderabad for Weddings, Corporate Events, and More."
        circleImage="/images/hero-biryani.jpg"
      />

      <section className="py-20 bg-[#FFFDF2]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
            <div className="space-y-2.5">
              <BrassSectionRule label="Select Your Package" />
              <h2 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#540B0E]">
                Our Non-Veg <span className="italic text-[#9E2A2B]">packages</span>
              </h2>
            </div>
            <MenuSwitcher active="nonveg" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {NONVEG_PACKAGES.map((pkg) => {
              const previewCats = pkg.categories.slice(0, 6);
              const remainingCats = pkg.categories.length - previewCats.length;
              return (
                <article
                  key={pkg.id}
                  className="rounded-3xl bg-white border border-[#E09F3E]/40 overflow-hidden shadow-editorial hover:border-[#9E2A2B] transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="relative h-56 overflow-hidden">
                      <img
                        src={pkg.image}
                        alt={pkg.name}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#540B0E]/90 via-[#540B0E]/25 to-transparent" />
                      <div className="absolute top-4 left-4 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFF3B0] text-[#540B0E] text-[10.5px] font-bold tracking-[0.14em] uppercase shadow-sm">
                        <span className="nonveg-indicator" />
                        NON-VEG · {pkg.dishesCount} DISHES
                      </div>
                      <div className="absolute bottom-4 left-6 right-6 flex items-end justify-between gap-4 text-white">
                        <div>
                          <div className="text-[11px] uppercase tracking-[0.18em] text-[#E09F3E] font-semibold">
                            Separate Non-Veg Kitchen
                          </div>
                          <h3 className="font-editorial text-3xl font-bold leading-tight">
                            {pkg.name}
                          </h3>
                        </div>
                        <div className="text-right shrink-0">
                          {pkg.price ? (
                            <>
                              <div className="font-editorial text-4xl font-bold text-[#FFF3B0] leading-none">
                                {pkg.priceLabel}/-
                              </div>
                              <div className="text-[11px] text-[#FFF3B0]/85 mt-0.5">per plate</div>
                            </>
                          ) : (
                            <span className="inline-block px-3 py-1.5 rounded-full bg-[#E09F3E] text-[#540B0E] text-xs font-bold">
                              Price on request
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="p-6 sm:p-7 space-y-3.5 text-xs sm:text-sm">
                      {previewCats.map((cat) => (
                        <div
                          key={cat.title}
                          className="grid grid-cols-12 gap-3 items-start pb-3 border-b border-[#FFF3B0] last:border-b-0 last:pb-0"
                        >
                          <div className="col-span-5">
                            <div className="font-bold text-[#540B0E] leading-snug">{cat.title}</div>
                            <div className="text-[11px] text-[#9E2A2B] font-medium">{cat.rule}</div>
                          </div>
                          <div className="col-span-7 text-[#335C67] leading-relaxed">
                            {cat.items.slice(0, 5).join(', ')}
                            {cat.items.length > 5 ? '...' : ''}
                          </div>
                        </div>
                      ))}

                      <div className="pt-2">
                        <button
                          type="button"
                          onClick={() => setModalPkg(pkg)}
                          className="inline-flex items-center gap-1 text-xs font-bold tracking-wider uppercase text-[#9E2A2B] hover:text-[#540B0E] transition-colors"
                        >
                          {remainingCats > 0
                            ? `+${remainingCats} more courses · See full menu`
                            : 'See complete tasting menu'}
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="px-6 sm:px-7 py-5 bg-[#FFF8D6]/60 border-t border-[#E09F3E]/30 grid grid-cols-2 gap-3">
                    <a
                      href={getWhatsAppUrl(
                        `Hi ${BRAND.name}, I'm interested in the ${pkg.name} (${pkg.priceLabel}). Please share availability and details.`
                      )}
                      target="_blank"
                      rel="noreferrer"
                      className="py-3 px-4 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white font-bold text-[11px] uppercase tracking-[0.14em] flex items-center justify-center gap-2 transition-colors"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      WhatsApp
                    </a>
                    <a
                      href={`tel:${BRAND.phoneClean}`}
                      className="py-3 px-4 rounded-full bg-[#540B0E] hover:bg-[#9E2A2B] text-[#FFF3B0] font-bold text-[11px] uppercase tracking-[0.14em] flex items-center justify-center gap-2 transition-colors"
                    >
                      <Phone className="w-3.5 h-3.5 text-[#E09F3E]" />
                      Call Desk
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <CostEstimator options={estimatorOptions} defaultIndex={0} />

      <NeedCustomPackageBanner />
      <TermsSection />
      <PlanFeastBanner />

      <FullMenuModal pkg={modalPkg} onClose={() => setModalPkg(null)} />
    </div>
  );
};
