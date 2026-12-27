import React from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle, Phone } from 'lucide-react';
import { BRAND, TERMS_AND_CONDITIONS, getWhatsAppUrl } from '../data/cateringData';
import { assetUrl } from '../utils/assetUrl';
import { BrassSectionRule } from './Decorations';

export const MenuSwitcher: React.FC<{ active: 'breakfast' | 'veg' | 'nonveg' }> = ({ active }) => {
  return (
    <div className="inline-flex items-center p-1.5 rounded-full bg-[#FFF8D6] border border-[#E09F3E]/45 flex-wrap gap-1">
      <Link
        to="/breakfast"
        className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold transition-all ${
          active === 'breakfast'
            ? 'bg-[#540B0E] text-[#FFF3B0] shadow-md'
            : 'text-[#335C67] hover:text-[#540B0E]'
        }`}
      >
        <span className="veg-indicator" />
        Breakfast · ₹180+
      </Link>
      <Link
        to="/veg-menu"
        className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold transition-all ${
          active === 'veg'
            ? 'bg-[#540B0E] text-[#FFF3B0] shadow-md'
            : 'text-[#335C67] hover:text-[#540B0E]'
        }`}
      >
        <span className="veg-indicator" />
        Veg · ₹240+
      </Link>
      <Link
        to="/non-veg-menu"
        className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold transition-all ${
          active === 'nonveg'
            ? 'bg-[#540B0E] text-[#FFF3B0] shadow-md'
            : 'text-[#335C67] hover:text-[#540B0E]'
        }`}
      >
        <span className="nonveg-indicator" />
        Non-Veg · ₹320+
      </Link>
    </div>
  );
};

export const NeedCustomPackageBanner: React.FC<{
  headingPrefix?: string;
  headingItalic?: string;
  subtitle?: string;
}> = ({
  headingPrefix = 'Need a',
  headingItalic = 'Custom Package?',
  subtitle = `Create your perfect catering package in Hyderabad with ${BRAND.name}. Customize veg, non-veg menus, live counters, desserts, and beverages for weddings, parties, corporate events, or festivals.`,
}) => (
  <section className="py-20 bg-slate-grid text-white border-y border-[#E09F3E]/40">
    <div className="max-w-4xl mx-auto px-6 text-center space-y-5">
      <div className="font-telugu text-sm text-[#FFF3B0]">{BRAND.teluguGreeting}</div>
      <h2 className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-semibold text-white leading-tight">
        {headingPrefix} <span className="italic text-[#FFF3B0]">{headingItalic}</span>
      </h2>
      <p className="text-sm sm:text-base text-[#E6F1F3] max-w-2xl mx-auto leading-relaxed">
        {subtitle}
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3 pt-3">
        <a
          href={getWhatsAppUrl(`Hi ${BRAND.name}, I would like a custom catering package quote.`)}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white font-bold text-xs tracking-[0.14em] uppercase shadow-lg transition-all"
        >
          <MessageCircle className="w-4 h-4" />
          WhatsApp for Custom Menu
        </a>
        <a
          href={`tel:${BRAND.phoneClean}`}
          className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#E09F3E] hover:bg-[#FFF3B0] text-[#540B0E] font-bold text-xs tracking-[0.14em] uppercase shadow-brassGlow transition-all"
        >
          <Phone className="w-4 h-4" />
          Free Consultation · {BRAND.phone}
        </a>
      </div>
    </div>
  </section>
);

export const TermsSection: React.FC = () => (
  <section className="py-20 bg-[#FFFDF2] text-[#540B0E]">
    <div className="max-w-5xl mx-auto px-6">
      <div className="mb-10 space-y-3">
        <BrassSectionRule label="Before You Book" />
        <h2 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#540B0E]">
          Terms &amp; <span className="italic text-[#9E2A2B]">Conditions</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {TERMS_AND_CONDITIONS.map((term) => (
          <div
            key={term.num}
            className="flex items-start gap-4 rounded-2xl bg-white border border-[#E09F3E]/35 px-5 py-4 hover:border-[#9E2A2B]/60 transition-colors shadow-sm"
          >
            <span className="font-editorial font-bold text-[#E09F3E] text-2xl shrink-0 leading-none pt-0.5">
              {term.num}
            </span>
            <p className="text-sm text-[#335C67] leading-relaxed">{term.text}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export const PlanFeastBanner: React.FC = () => (
  <section className="py-16 bg-[#FFF8D6]/60">
    <div className="max-w-6xl mx-auto px-6">
      <div className="rounded-3xl bg-[#540B0E] text-white border border-[#E09F3E]/45 overflow-hidden shadow-editorialDark grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-7 p-8 sm:p-12 flex flex-col justify-center space-y-4">
          <BrassSectionRule label="Planning An Event?" light />
          <h2 className="font-editorial text-4xl sm:text-5xl font-semibold text-white leading-tight">
            Let&apos;s plan your <span className="italic text-[#FFF3B0]">feast together.</span>
          </h2>
          <p className="text-sm sm:text-base text-[#FFFDF2]/85 max-w-lg leading-relaxed">
            Message us your date and guest count on WhatsApp — we&apos;ll send a curated menu and clear written quote within 30 minutes.
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href={getWhatsAppUrl(`Hi ${BRAND.name}, let's plan our event menu together!`)}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white font-bold text-xs uppercase tracking-[0.14em] shadow-lg transition-all"
            >
              <MessageCircle className="w-4 h-4" />
              Chat on WhatsApp
            </a>
            <a
              href={`tel:${BRAND.phoneClean}`}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#E09F3E] hover:bg-[#FFF3B0] text-[#540B0E] font-bold text-xs uppercase tracking-[0.14em] shadow-brassGlow transition-all"
            >
              <Phone className="w-4 h-4" />
              {BRAND.phone}
            </a>
          </div>
        </div>

        <div className="lg:col-span-5 relative min-h-[260px]">
          <img
            src={assetUrl('/images/hero-thali.jpg')}
            alt="Traditional Indian Festive Feast"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#540B0E] via-transparent to-transparent hidden lg:block" />
        </div>
      </div>
    </div>
  </section>
);
