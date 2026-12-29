import { ArrowRight, Phone } from 'lucide-react';
import { BUSINESS } from '../data/business';
import { ResilientImage } from './ResilientImage';

interface HeroProps {
  onScheduleClick: () => void;
}

const KEY_FACTS = [
  { label: 'State License', value: BUSINESS.license, mono: true },
  { label: 'Business Hours', value: 'Mon–Fri 8–5 · Sat 8–2', mono: true },
  { label: 'Shop Location', value: 'New Waverly, Texas', mono: false },
  { label: 'Coverage', value: 'Montgomery & Walker County', mono: false },
];

export function Hero({ onScheduleClick }: HeroProps) {
  return (
    <section id="top" className="bg-white border-b border-[#DFE4EA]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 pt-10 pb-12 lg:pt-14 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Copy Column */}
          <div className="lg:col-span-6 flex flex-col justify-between py-1">
            <div>
              <p className="text-sm font-medium text-[#4B586A] mb-5">
                New Waverly, TX
                <span aria-hidden="true" className="mx-2 text-[#B4532A]">·</span>
                Licensed Master Plumber
                <span aria-hidden="true" className="mx-2 text-[#B4532A]">·</span>
                <span className="font-mono tabular-nums text-[#111C2D]">{BUSINESS.license}</span>
              </p>

              <h1 className="font-display text-[clamp(2.25rem,4.3vw,3.65rem)] font-bold leading-[1.06] tracking-[-0.025em] text-[#0F1F33] text-balance">
                Dependable plumbing built to last.
              </h1>

              <p className="mt-6 text-base sm:text-[17px] leading-[1.65] text-[#4B586A] max-w-[52ch]">
                Residential and commercial plumbing across Willis, New Waverly, Conroe,
                Montgomery, and Huntsville. From turnkey new construction and whole-home repipes
                to water heaters and everyday repairs.
              </p>
            </div>

            <div className="mt-9 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
              <button
                type="button"
                onClick={onScheduleClick}
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3 text-[15px] font-semibold text-white bg-[#B4532A] hover:bg-[#96411E] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                Schedule Service
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <a
                href={BUSINESS.phoneHref}
                className="inline-flex items-center gap-2.5 min-h-[44px] text-[15px] font-semibold text-[#0F1F33] hover:text-[#B4532A] transition-colors whitespace-nowrap shrink-0"
              >
                <Phone className="w-4 h-4 text-[#B4532A]" aria-hidden="true" />
                <span className="font-mono tabular-nums">{BUSINESS.phoneDisplay}</span>
              </a>
            </div>
          </div>

          {/* Right Media Column */}
          <div className="lg:col-span-6">
            <div className="relative h-[280px] sm:h-[380px] lg:h-full lg:min-h-[430px] rounded-md overflow-hidden bg-[#E9EDF2] border border-[#DFE4EA]">
              <ResilientImage
                src={BUSINESS.heroImage}
                alt={BUSINESS.heroImageAlt}
                className="w-full h-full object-cover object-center"
                fallbackTitle="Copper Supply Manifold Installation"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0F1F33]/80 via-[#0F1F33]/35 to-transparent px-5 pb-4 pt-12">
                <p className="text-xs sm:text-[13px] font-medium text-white/95">
                  Residential &amp; Commercial Craftsmanship
                  <span aria-hidden="true" className="mx-2 text-white/60">·</span>
                  Texas Code Compliant
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Full-width 4-column hairline fact strip below hero split */}
      <div className="border-t border-[#DFE4EA] bg-[#F7F8FA]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-[#DFE4EA]">
            {KEY_FACTS.map((fact, idx) => (
              <div
                key={fact.label}
                className={`py-5 ${idx % 2 === 1 ? 'pl-5 lg:pl-7' : 'pr-5 lg:pr-7'} ${idx >= 2 ? 'lg:pl-7' : ''} lg:first:pl-0`}
              >
                <p className="text-xs font-medium text-[#4B586A]">{fact.label}</p>
                <p
                  className={`mt-1 text-sm sm:text-[15px] font-semibold text-[#0F1F33] ${
                    fact.mono ? 'font-mono tabular-nums' : ''
                  }`}
                >
                  {fact.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
