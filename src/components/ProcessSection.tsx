import { BUSINESS, PROCESS_STEPS } from '../data/business';

export function ProcessSection() {
  return (
    <section id="process" className="bg-white py-16 sm:py-22 border-b border-[#DFE4EA]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-[58ch]">
            <h2 className="font-display text-[clamp(1.75rem,3vw,2.35rem)] font-bold tracking-[-0.02em] leading-[1.12] text-[#0F1F33] text-balance">
              Straightforward from call to completion
            </h2>
            <p className="mt-3 text-[15px] sm:text-base leading-[1.6] text-[#4B586A]">
              No guesswork or surprise add-ons. Every job follows a clear three-step workflow
              backed by {BUSINESS.licenseLabel}.
            </p>
          </div>
          <p className="text-xs font-mono tabular-nums text-[#4B586A] whitespace-nowrap shrink-0">
            License {BUSINESS.license} · Texas
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 border-t border-[#DFE4EA] divide-y md:divide-y-0 md:divide-x divide-[#DFE4EA]">
          {PROCESS_STEPS.map((step, idx) => (
            <div
              key={step.number}
              className={`py-8 md:py-9 ${idx === 0 ? 'md:pr-8' : idx === 1 ? 'md:px-8' : 'md:pl-8'}`}
            >
              <p className="font-mono tabular-nums text-sm font-medium text-[#B4532A]">
                {step.number}
              </p>
              <h3 className="mt-3 font-display text-xl font-bold tracking-[-0.015em] text-[#0F1F33]">
                {step.title}
              </h3>
              <p className="mt-3 text-[15px] leading-[1.65] text-[#4B586A]">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
