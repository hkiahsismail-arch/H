import { useState } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import { SERVICES, type ServiceId } from '../data/business';
import { ResilientImage } from './ResilientImage';

interface ServicesSectionProps {
  onSelectService: (serviceId: ServiceId) => void;
}

type FilterValue = 'all' | ServiceId;

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const [activeFilter, setActiveFilter] = useState<FilterValue>('all');

  const visibleServices =
    activeFilter === 'all'
      ? SERVICES
      : SERVICES.filter((service) => service.id === activeFilter);

  return (
    <section id="services" className="bg-[#F7F8FA] py-16 sm:py-22 border-b border-[#DFE4EA]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-[60ch]">
            <h2 className="font-display text-[clamp(1.75rem,3vw,2.5rem)] font-bold tracking-[-0.02em] leading-[1.12] text-[#0F1F33] text-balance">
              Core plumbing services
            </h2>
            <p className="mt-3 text-[15px] sm:text-base leading-[1.6] text-[#4B586A]">
              Four focused areas handled directly by our licensed crew—from ground-up new
              home plumbing to same-week leak and water heater repairs.
            </p>
          </div>

          {/* Interactive Filter Segmented Control */}
          <div
            role="tablist"
            aria-label="Filter plumbing services"
            className="flex flex-wrap items-center gap-1 p-1 bg-[#E9EDF2] rounded-md self-start lg:self-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeFilter === 'all'}
              onClick={() => setActiveFilter('all')}
              className={`px-3.5 py-2 text-xs sm:text-[13px] font-semibold rounded-[4px] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                activeFilter === 'all'
                  ? 'bg-white text-[#0F1F33]'
                  : 'text-[#4B586A] hover:text-[#0F1F33]'
              }`}
            >
              All Services
            </button>
            {SERVICES.map((service) => (
              <button
                key={service.id}
                type="button"
                role="tab"
                aria-selected={activeFilter === service.id}
                onClick={() => setActiveFilter(service.id)}
                className={`px-3.5 py-2 text-xs sm:text-[13px] font-semibold rounded-[4px] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  activeFilter === service.id
                    ? 'bg-white text-[#0F1F33]'
                    : 'text-[#4B586A] hover:text-[#0F1F33]'
                }`}
              >
                {service.filterLabel}
              </button>
            ))}
          </div>
        </div>

        {/* Asymmetric Bento Grid when showing All; Focused Split when filtered */}
        {activeFilter === 'all' ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {visibleServices.map((service) => {
              const isWide = service.featured;
              return (
                <article
                  key={service.id}
                  className={`bg-white border border-[#DFE4EA] rounded-md overflow-hidden flex flex-col ${
                    isWide ? 'lg:col-span-2 lg:flex-row' : 'lg:col-span-1'
                  }`}
                >
                  <div
                    className={`bg-[#E9EDF2] overflow-hidden shrink-0 ${
                      isWide
                        ? 'aspect-[4/3] lg:aspect-auto lg:w-[46%] lg:min-h-[340px]'
                        : 'aspect-[4/3]'
                    }`}
                  >
                    <ResilientImage
                      src={service.image}
                      alt={service.imageAlt}
                      className="w-full h-full object-cover transition-transform duration-300 hover:scale-[1.03]"
                      fallbackTitle={service.title}
                    />
                  </div>

                  <div className="p-6 sm:p-7 flex flex-col justify-between flex-1">
                    <div>
                      <p className="text-xs font-mono tabular-nums text-[#B4532A] font-medium mb-2">
                        {service.number}. {service.filterLabel}
                      </p>
                      <h3 className="font-display text-xl sm:text-[22px] font-bold tracking-[-0.015em] text-[#0F1F33]">
                        {service.title}
                      </h3>
                      <p className="mt-2.5 text-sm sm:text-[15px] leading-[1.6] text-[#4B586A]">
                        {service.description}
                      </p>

                      {isWide && (
                        <ul className="mt-5 space-y-2 border-t border-[#DFE4EA] pt-4">
                          {service.highlights.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2.5 text-sm text-[#111C2D]"
                            >
                              <Check
                                className="w-4 h-4 text-[#B4532A] shrink-0 mt-0.5"
                                strokeWidth={2.2}
                                aria-hidden="true"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>

                    <div className="mt-6 pt-4 border-t border-[#DFE4EA] flex flex-wrap items-center justify-between gap-3">
                      <span className="text-xs text-[#4B586A]">{service.typicalScope}</span>
                      <button
                        type="button"
                        onClick={() => onSelectService(service.id)}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F1F33] hover:text-[#B4532A] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        Request estimate
                        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          visibleServices.map((service) => (
            <article
              key={service.id}
              className="bg-white border border-[#DFE4EA] rounded-md overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch"
            >
              <div className="lg:col-span-6 aspect-[4/3] lg:aspect-auto lg:min-h-[380px] bg-[#E9EDF2] overflow-hidden">
                <ResilientImage
                  src={service.image}
                  alt={service.imageAlt}
                  className="w-full h-full object-cover"
                  fallbackTitle={service.title}
                />
              </div>
              <div className="lg:col-span-6 p-7 sm:p-10 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-mono tabular-nums text-[#B4532A] font-medium mb-2">
                    {service.number}. {service.shortTagline}
                  </p>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-[#0F1F33]">
                    {service.title}
                  </h3>
                  <p className="mt-4 text-[15px] leading-[1.65] text-[#4B586A]">
                    {service.description}
                  </p>

                  <ul className="mt-6 space-y-2.5 border-t border-[#DFE4EA] pt-5">
                    {service.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm sm:text-[15px] text-[#111C2D]"
                      >
                        <Check
                          className="w-4 h-4 text-[#B4532A] shrink-0 mt-1"
                          strokeWidth={2.2}
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-5 border-t border-[#DFE4EA] flex flex-wrap items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => onSelectService(service.id)}
                    className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2.5 text-sm font-semibold text-white bg-[#B4532A] hover:bg-[#96411E] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Request {service.title} Estimate
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveFilter('all')}
                    className="text-sm font-medium text-[#4B586A] hover:text-[#0F1F33] underline underline-offset-4 cursor-pointer"
                  >
                    View all services
                  </button>
                </div>
              </div>
            </article>
          ))
        )}
      </div>
    </section>
  );
}
