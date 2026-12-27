import React, { useState } from 'react';
import { Minus, Plus, MessageCircle, Sparkles } from 'lucide-react';
import { BRAND, getWhatsAppUrl } from '../data/cateringData';
import { BrassSectionRule } from './Decorations';

export interface EstimatorOption {
  label: string;
  price: number;
}

interface CostEstimatorProps {
  options: EstimatorOption[];
  defaultIndex?: number;
}

const QUICK_COUNTS = [30, 55, 100, 250, 500, 800];

export const CostEstimator: React.FC<CostEstimatorProps> = ({ options, defaultIndex = 0 }) => {
  const [selectedIdx, setSelectedIdx] = useState(defaultIndex);
  const [guests, setGuests] = useState(100);

  const selected = options[selectedIdx] ?? options[0];
  const isSmallParty = guests <= 30;
  const isMidSmall = guests >= 40 && guests <= 50;
  const estimatedTotal = isSmallParty
    ? 16000
    : isMidSmall
      ? guests * 450
      : selected.price * guests;

  return (
    <section className="py-20 bg-[#FFF8D6]/65 border-y border-[#E09F3E]/30">
      <div className="max-w-5xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Context & Pricing Transparency */}
          <div className="lg:col-span-5 space-y-5">
            <BrassSectionRule label="Transparent Calculator" />
            <h2 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#540B0E] leading-[1.08]">
              What will your feast <span className="italic text-[#9E2A2B]">cost?</span>
            </h2>
            <p className="text-sm text-[#335C67] leading-relaxed">
              Pick a package and tap a guest count to estimate your all-inclusive Hyderabad catering budget instantly. Every package includes food, service staff, disposables, and transportation.
            </p>
            <div className="rounded-2xl bg-white border border-[#E09F3E]/40 p-4 space-y-1.5 text-xs text-[#335C67] shadow-sm">
              <div className="font-bold text-[#540B0E] flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#E09F3E]" />
                Standard Catering Tiers
              </div>
              <div>• 55+ guests: Per-plate package rate applies (+10% complimentary extra food)</div>
              <div>• 40–50 guests: Fixed rate of ₹450 / person</div>
              <div>• 30 guests or below: Fixed all-inclusive ₹16,000 package</div>
            </div>
          </div>

          {/* Right Static Interactive Estimator Studio in Dark Slate Grey (#335C67) */}
          <div className="lg:col-span-7 rounded-3xl bg-[#335C67] text-white p-7 sm:p-9 shadow-editorialDark border border-[#E09F3E]/45 space-y-6">
            <div>
              <div className="text-[11px] font-bold tracking-[0.2em] text-[#FFF3B0] uppercase mb-3">
                1. Choose Menu Package
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {options.map((opt, idx) => {
                  const active = idx === selectedIdx;
                  return (
                    <button
                      key={opt.label}
                      type="button"
                      onClick={() => setSelectedIdx(idx)}
                      className={`px-4 py-3 rounded-xl text-left border transition-all flex items-center justify-between gap-2 ${
                        active
                          ? 'bg-[#E09F3E] border-[#FFF3B0] text-[#540B0E] shadow-brassGlow'
                          : 'bg-[#540B0E]/35 border-white/15 text-[#FFFDF2] hover:border-[#FFF3B0]/60'
                      }`}
                    >
                      <span className="text-xs font-bold leading-snug">{opt.label}</span>
                      <span
                        className={`font-editorial text-lg font-bold shrink-0 ${
                          active ? 'text-[#540B0E]' : 'text-[#FFF3B0]'
                        }`}
                      >
                        ₹{opt.price}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Guest Count Controls (Zero Form Inputs — Pure Buttons & Presets) */}
            <div className="space-y-3.5">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold tracking-[0.2em] text-[#FFF3B0] uppercase">
                  2. Number of Guests
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setGuests((g) => Math.max(20, g - 10))}
                    aria-label="Decrease guests"
                    className="w-8 h-8 rounded-full border border-[#FFF3B0]/35 hover:border-[#FFF3B0] flex items-center justify-center text-[#FFF3B0] transition-colors"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="min-w-[4.5rem] text-center bg-[#540B0E]/45 border border-[#E09F3E]/50 rounded-lg py-1 px-2.5 font-editorial text-2xl font-bold text-[#FFF3B0]">
                    {guests}
                  </span>
                  <button
                    type="button"
                    onClick={() => setGuests((g) => g + 10)}
                    aria-label="Increase guests"
                    className="w-8 h-8 rounded-full bg-[#E09F3E] hover:bg-[#FFF3B0] text-[#540B0E] flex items-center justify-center transition-colors"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {QUICK_COUNTS.map((cnt) => (
                  <button
                    key={cnt}
                    type="button"
                    onClick={() => setGuests(cnt)}
                    className={`px-3.5 py-1.5 rounded-full text-[11px] font-bold transition-colors ${
                      guests === cnt
                        ? 'bg-[#FFF3B0] text-[#540B0E] shadow-sm'
                        : 'bg-white/10 border border-white/15 text-[#FFFDF2] hover:border-[#FFF3B0]'
                    }`}
                  >
                    {cnt} guests
                  </button>
                ))}
              </div>
            </div>

            {/* Live Estimate Readout */}
            <div className="pt-5 border-t border-white/15 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <div className="text-xs text-[#FFF3B0]">
                  {isSmallParty
                    ? 'Fixed all-inclusive package (≤30 guests)'
                    : isMidSmall
                      ? `${guests} guests × ₹450 fixed small-event rate`
                      : `${guests} guests × ₹${selected.price}/plate`}
                </div>
                <div className="text-[11px] text-[#E0EDF0] mt-0.5">
                  Approximate estimate. Final quote depends on live counters &amp; venue.
                </div>
              </div>
              <div className="font-editorial text-4xl sm:text-5xl font-bold text-[#FFF3B0] leading-none">
                ₹{estimatedTotal.toLocaleString('en-IN')}
              </div>
            </div>

            <a
              href={getWhatsAppUrl(
                `Hi ${BRAND.name}, I estimated ${selected.label} (₹${selected.price}/plate) for ${guests} guests (~₹${estimatedTotal.toLocaleString('en-IN')}). Please share an exact written quote.`
              )}
              target="_blank"
              rel="noreferrer"
              className="w-full py-3.5 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white font-bold text-xs tracking-[0.14em] uppercase flex items-center justify-center gap-2 shadow-lg transition-all"
            >
              <MessageCircle className="w-4 h-4" />
              Send Estimate on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
