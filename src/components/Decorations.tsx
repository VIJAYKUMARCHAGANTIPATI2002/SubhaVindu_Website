import React from 'react';

export const BrassSectionRule: React.FC<{ label?: string; light?: boolean }> = ({
  label,
  light = false,
}) => (
  <div className="flex items-center gap-3 select-none" aria-hidden="true">
    <span className="w-8 h-px bg-[#E09F3E]" />
    <span className="w-1.5 h-1.5 rotate-45 bg-[#E09F3E]" />
    {label && (
      <span
        className={`text-[11px] font-semibold tracking-[0.24em] uppercase ${
          light ? 'text-[#FFF3B0]' : 'text-[#9E2A2B]'
        }`}
      >
        {label}
      </span>
    )}
  </div>
);

export const DiyaRow: React.FC = () => (
  <div
    className="flex items-center justify-center gap-10 sm:gap-16 pt-8 pb-4 select-none"
    aria-hidden="true"
  >
    {[0, 1, 2, 3, 4].map((idx) => (
      <div key={idx} className="flex flex-col items-center">
        <div className="w-2.5 h-3.5 rounded-full bg-gradient-to-t from-[#E09F3E] via-[#FFF3B0] to-white shadow-[0_0_16px_rgba(255,243,176,0.9)] animate-pulse" />
        <svg width="28" height="14" viewBox="0 0 32 16" fill="none" className="-mt-0.5">
          <path
            d="M2 5C4 12 10 15 16 15C22 15 28 12 30 5C25 7 7 7 2 5Z"
            fill="#9E2A2B"
            stroke="#E09F3E"
            strokeWidth="1"
          />
          <ellipse cx="16" cy="5.5" rx="13" ry="2.2" fill="#E09F3E" />
        </svg>
      </div>
    ))}
  </div>
);

export const WeddingGoldBorder: React.FC = () => (
  <div
    className="w-full py-2.5 bg-[#3D070A] border-y border-[#E09F3E]/45 overflow-hidden select-none"
    aria-hidden="true"
  >
    <div className="flex items-center justify-center gap-5 text-[#FFF3B0]/80 text-[10px] tracking-[0.55em] whitespace-nowrap">
      {'✦ ◇ ❖ ✧ '.repeat(18)}
    </div>
  </div>
);
