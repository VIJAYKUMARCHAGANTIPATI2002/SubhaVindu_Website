import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, MessageCircle, ChevronRight } from 'lucide-react';
import { BRAND, getWhatsAppUrl } from '../data/cateringData';
import { assetUrl } from '../utils/assetUrl';

interface SubpageHeroProps {
  breadcrumb: string;
  eyebrow: string;
  titleWhite: string;
  titleGold: string;
  telugu: string;
  subtitle: string;
  showActions?: boolean;
  circleImage?: string;
  videoBg?: string;
}

export const SubpageHero: React.FC<SubpageHeroProps> = ({
  breadcrumb,
  eyebrow,
  titleWhite,
  titleGold,
  telugu,
  subtitle,
  showActions = true,
  circleImage = '/images/buffet-setup.jpg',
  videoBg,
}) => {
  return (
    <section className="relative bg-cherry-grid text-white pt-32 lg:pt-40 pb-16 lg:pb-20 overflow-hidden border-b border-[#E09F3E]/35">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at 74% 45%, rgba(224, 159, 62, 0.2), transparent 60%)',
        }}
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Editorial Copy */}
        <div className="lg:col-span-6 space-y-5">
          <div className="inline-flex items-center gap-2 text-xs text-[#FFF3B0]/80">
            <Link to="/" className="hover:text-[#E09F3E] transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-white/35" />
            <span className="text-[#FFF3B0] font-semibold">{breadcrumb}</span>
          </div>

          <div className="flex items-center gap-3 pt-1">
            <span className="w-8 h-px bg-[#E09F3E]" />
            <span className="text-[11px] font-bold tracking-[0.24em] text-[#E09F3E] uppercase">
              {eyebrow}
            </span>
            <span className="font-telugu text-xs text-[#FFF3B0]">· {telugu}</span>
          </div>

          <h1 className="font-editorial text-5xl sm:text-6xl lg:text-7xl font-semibold leading-[1.02] tracking-tight">
            <span className="text-white">{titleWhite} </span>
            {titleGold && <span className="italic text-[#FFF3B0]">{titleGold}</span>}
          </h1>

          <p className="text-[#FFFDF2]/85 text-base max-w-lg leading-relaxed">{subtitle}</p>

          {showActions && (
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={getWhatsAppUrl(`Hi ${BRAND.name}, I'm checking your ${breadcrumb} details.`)}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#E09F3E] hover:bg-[#FFF3B0] text-[#540B0E] font-bold text-xs tracking-[0.14em] uppercase shadow-brassGlow transition-all"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp Concierge
              </a>
              <a
                href={`tel:${BRAND.phoneClean}`}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#FFF3B0]/35 hover:border-[#FFF3B0] text-[#FFF3B0] font-semibold text-xs tracking-wider transition-all"
              >
                <Phone className="w-4 h-4 text-[#E09F3E]" />
                {BRAND.phone}
              </a>
            </div>
          )}
        </div>

        {/* Right Architectural Framed Media Showcase */}
        <div className="lg:col-span-6">
          <div className="relative p-2.5 rounded-3xl border border-[#E09F3E]/50 bg-[#335C67]/25 shadow-editorialDark">
            <div className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-[#540B0E]">
              {videoBg ? (
                <video
                  autoPlay
                  muted
                  loop
                  playsInline
                  poster={assetUrl(circleImage)}
                  className="w-full h-full object-cover"
                >
                  <source src={assetUrl(videoBg)} type="video/mp4" />
                </video>
              ) : (
                <img
                  src={assetUrl(circleImage)}
                  alt={breadcrumb}
                  className="w-full h-full object-cover"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-[#540B0E]/80 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs">
                <span className="px-3 py-1 rounded-full bg-[#335C67]/90 backdrop-blur-md border border-[#FFF3B0]/35 text-[#FFF3B0] font-semibold">
                  {BRAND.fullName} · Hyderabad
                </span>
                <span className="text-[#FFF3B0]/90 font-medium hidden sm:inline">
                  Freshly cooked on event day
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
