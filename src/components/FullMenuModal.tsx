import React from 'react';
import { X, Check, MessageCircle, Phone } from 'lucide-react';
import { CateringPackage, BRAND, getWhatsAppUrl } from '../data/cateringData';

interface FullMenuModalProps {
  pkg: CateringPackage | null;
  onClose: () => void;
}

export const FullMenuModal: React.FC<FullMenuModalProps> = ({ pkg, onClose }) => {
  if (!pkg) return null;

  return (
    <div
      className="fixed inset-0 z-[110] bg-[#540B0E]/85 backdrop-blur-md flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-[#FFFDF2] text-[#540B0E] border border-[#E09F3E]/60 rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-hidden shadow-editorialDark flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative h-44 sm:h-48 shrink-0 overflow-hidden bg-[#540B0E]">
          <img
            src={pkg.image}
            alt={pkg.name}
            className="w-full h-full object-cover opacity-55"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#540B0E] via-[#540B0E]/60 to-transparent" />

          <button
            type="button"
            onClick={onClose}
            aria-label="Close tasting menu"
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[#540B0E]/80 hover:bg-[#E09F3E] text-[#FFF3B0] hover:text-[#540B0E] border border-[#FFF3B0]/30 flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="absolute bottom-5 left-6 right-6 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#335C67]/90 border border-[#FFF3B0]/30 text-[10px] font-bold tracking-[0.2em] uppercase text-[#FFF3B0] mb-2">
                <span className={pkg.type === 'veg' ? 'veg-indicator' : 'nonveg-indicator'} />
                {pkg.type === 'veg' ? 'PURE VEG' : 'NON-VEG'} · {pkg.dishesCount} DISHES
              </div>
              <h3 className="font-editorial text-3xl sm:text-4xl font-bold text-white leading-none">
                {pkg.name}
              </h3>
            </div>
            <div className="sm:text-right">
              <div className="font-editorial text-3xl sm:text-4xl font-bold text-[#FFF3B0] leading-none">
                {pkg.price ? `${pkg.priceLabel}/-` : pkg.priceLabel}
              </div>
              {pkg.price && (
                <div className="text-[11px] text-[#FFF3B0]/85 mt-1">per plate · all inclusive</div>
              )}
            </div>
          </div>
        </div>

        <div className="p-6 sm:p-7 overflow-y-auto space-y-5">
          <div className="text-xs text-[#335C67] bg-[#FFF8D6] border border-[#E09F3E]/40 rounded-2xl p-4 leading-relaxed">
            Every dish in this tasting folio can be customized or swapped before your event. Plates, glasses, tissues, uniformed service boys, and Hyderabad transportation are included.
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {pkg.categories.map((cat) => (
              <div
                key={cat.title}
                className="rounded-2xl bg-white border border-[#E09F3E]/35 p-4 shadow-sm"
              >
                <div className="flex items-center justify-between gap-2 pb-2.5 mb-3 border-b border-[#FFF3B0]">
                  <h4 className="font-editorial font-bold text-[#540B0E] text-lg leading-none">
                    {cat.title}
                  </h4>
                  <span className="text-[10px] font-bold tracking-wider uppercase px-2.5 py-0.5 rounded-full bg-[#FFF8D6] border border-[#E09F3E]/50 text-[#9E2A2B]">
                    {cat.rule}
                  </span>
                </div>
                <div className="space-y-1.5">
                  {cat.items.map((item) => (
                    <div key={item} className="flex items-center gap-2 text-xs sm:text-sm text-[#335C67]">
                      <Check className="w-3.5 h-3.5 text-[#E09F3E] shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="px-6 py-4 border-t border-[#E09F3E]/30 bg-white flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs text-[#335C67] hidden sm:inline">
            Free menu customization before final confirmation
          </span>
          <div className="flex items-center gap-2.5 w-full sm:w-auto justify-end">
            <a
              href={`tel:${BRAND.phoneClean}`}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#540B0E] hover:bg-[#9E2A2B] text-[#FFF3B0] font-bold text-xs uppercase tracking-wider transition-colors"
            >
              <Phone className="w-4 h-4 text-[#E09F3E]" />
              Call Desk
            </a>
            <a
              href={getWhatsAppUrl(
                `Hi ${BRAND.name}, I'm interested in the ${pkg.name} (${pkg.priceLabel}). Please share availability and customization options.`
              )}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white font-bold text-xs uppercase tracking-wider transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              Book on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
