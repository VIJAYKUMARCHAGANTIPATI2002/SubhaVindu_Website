import React, { useState, useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, Expand } from 'lucide-react';
import { GALLERY_ITEMS, VIDEOS } from '../data/cateringData';
import { SubpageHero } from '../components/SubpageHero';
import { NeedCustomPackageBanner, PlanFeastBanner } from '../components/MenuExtras';

const CATEGORIES = ['All', 'Weddings', 'Buffets', 'Banana Leaf', 'Live Counters', 'Sweets', 'Biryani & Curries'];

export const GalleryPage: React.FC = () => {
  const [filter, setFilter] = useState('All');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const items =
    filter === 'All' ? GALLERY_ITEMS : GALLERY_ITEMS.filter((g) => g.category === filter);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowLeft')
        setLightboxIdx((i) => (i === null ? null : (i - 1 + items.length) % items.length));
      if (e.key === 'ArrowRight')
        setLightboxIdx((i) => (i === null ? null : (i + 1) % items.length));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIdx, items.length]);

  return (
    <div className="bg-[#FFFDF2] text-[#540B0E]">
      <SubpageHero
        breadcrumb="Gallery"
        eyebrow="REAL EVENTS. REAL FOOD"
        titleWhite="EVENT"
        titleGold="GALLERY"
        telugu="మా వేడుకలు"
        subtitle="Take a look at how we craft, plate, and serve celebrations across Hyderabad."
        showActions={false}
        circleImage="/images/buffet-setup.jpg"
        videoBg={VIDEOS.heroBg}
      />

      <section className="py-16 bg-[#FFFDF2]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
            {CATEGORIES.map((cat) => {
              const count =
                cat === 'All'
                  ? GALLERY_ITEMS.length
                  : GALLERY_ITEMS.filter((g) => g.category === cat).length;
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setFilter(cat);
                    setLightboxIdx(null);
                  }}
                  className={`px-4 py-2 rounded-full text-xs font-bold tracking-wider transition-all inline-flex items-center gap-2 ${
                    active
                      ? 'bg-[#540B0E] text-[#FFF3B0] shadow-md'
                      : 'bg-white border border-[#E09F3E]/40 text-[#335C67] hover:border-[#9E2A2B] hover:text-[#540B0E]'
                  }`}
                >
                  <span>{cat}</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                      active ? 'bg-[#335C67] text-[#FFF3B0]' : 'bg-[#FFF8D6] text-[#9E2A2B]'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="columns-1 sm:columns-2 lg:columns-4 gap-5 space-y-5">
            {items.map((item, idx) => (
              <button
                key={`${item.title}-${idx}`}
                type="button"
                onClick={() => setLightboxIdx(idx)}
                className="group relative block w-full break-inside-avoid rounded-2xl overflow-hidden bg-white border border-[#E09F3E]/40 hover:border-[#9E2A2B] shadow-sm hover:shadow-editorial transition-all text-left"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#540B0E]/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-between p-4">
                  <div className="self-end w-8 h-8 rounded-full bg-[#335C67]/85 text-[#FFF3B0] flex items-center justify-center">
                    <Expand className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold tracking-[0.18em] uppercase text-[#E09F3E]">
                      {item.category}
                    </span>
                    <div className="font-editorial font-bold text-xl text-white leading-snug mt-0.5">
                      {item.title}
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      <NeedCustomPackageBanner
        headingPrefix="Want this spread at"
        headingItalic="your event?"
        subtitle="Message us your event date, guest count and preferred dishes on WhatsApp — we'll handle the entire feast."
      />
      <PlanFeastBanner />

      {lightboxIdx !== null && items[lightboxIdx] && (
        <div
          className="fixed inset-0 z-[110] bg-[#540B0E]/92 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setLightboxIdx(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxIdx(null)}
            aria-label="Close lightbox"
            className="absolute top-5 right-5 w-11 h-11 rounded-full bg-[#335C67] hover:bg-[#E09F3E] hover:text-[#540B0E] text-[#FFF3B0] flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <button
            type="button"
            aria-label="Previous photo"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIdx((lightboxIdx - 1 + items.length) % items.length);
            }}
            className="absolute left-4 sm:left-8 w-11 h-11 rounded-full bg-[#335C67] hover:bg-[#E09F3E] hover:text-[#540B0E] text-[#FFF3B0] flex items-center justify-center transition-colors"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <div
            className="max-w-4xl max-h-[86vh] flex flex-col items-center gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={items[lightboxIdx].image}
              alt={items[lightboxIdx].title}
              className="max-h-[75vh] w-auto rounded-2xl border-2 border-[#E09F3E] shadow-editorialDark object-contain"
            />
            <div className="text-center">
              <div className="text-xs font-bold uppercase tracking-[0.22em] text-[#E09F3E]">
                {items[lightboxIdx].category} · {lightboxIdx + 1} / {items.length}
              </div>
              <div className="font-editorial text-2xl font-bold text-white mt-0.5">
                {items[lightboxIdx].title}
              </div>
            </div>
          </div>

          <button
            type="button"
            aria-label="Next photo"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIdx((lightboxIdx + 1) % items.length);
            }}
            className="absolute right-4 sm:right-8 w-11 h-11 rounded-full bg-[#335C67] hover:bg-[#E09F3E] hover:text-[#540B0E] text-[#FFF3B0] flex items-center justify-center transition-colors"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      )}
    </div>
  );
};
