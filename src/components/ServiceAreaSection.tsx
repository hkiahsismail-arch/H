import { useState } from 'react';
import { ArrowRight, MapPin } from 'lucide-react';
import { BUSINESS, SERVICE_CITIES } from '../data/business';

interface ServiceAreaSectionProps {
  onSelectCity: (cityName: string) => void;
}

export function ServiceAreaSection({ onSelectCity }: ServiceAreaSectionProps) {
  const [selectedCityId, setSelectedCityId] = useState<string>('new-waverly');
  const activeCity =
    SERVICE_CITIES.find((city) => city.id === selectedCityId) ?? SERVICE_CITIES[0];

  return (
    <section id="service-area" className="bg-[#0F1F33] text-white py-16 sm:py-22">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Heritage & City Details Column */}
          <div className="lg:col-span-6">
            <p className="text-xs font-mono tracking-wide text-[#E59B79] font-medium mb-3">
              Montgomery &amp; Walker County, Texas
            </p>
            <h2 className="font-display text-[clamp(1.75rem,3vw,2.5rem)] font-bold tracking-[-0.02em] leading-[1.12] text-white text-balance">
              Local coverage along the I-45 corridor.
            </h2>

            <blockquote className="mt-6 border-y border-white/15 py-5">
              <p className="text-base sm:text-[17px] leading-[1.6] text-white/90 font-normal">
                &ldquo;{BUSINESS.motto}&rdquo;
              </p>
              <footer className="mt-2 text-xs text-white/65 tracking-wide">
                — {BUSINESS.mottoAuthor}
              </footer>
            </blockquote>

            <p className="mt-6 text-[15px] leading-[1.65] text-white/75">
              Based in New Waverly, we serve homeowners, custom builders, and local businesses
              with fair pricing, dependable workmanship, and lasting relationships across five
              neighboring communities.
            </p>

            {/* City Selector Buttons */}
            <div
              role="tablist"
              aria-label="Select a Texas service city"
              className="mt-8 flex flex-wrap gap-2"
            >
              {SERVICE_CITIES.map((city) => {
                const isSelected = city.id === activeCity.id;
                return (
                  <button
                    key={city.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedCityId(city.id)}
                    className={`px-4 py-2 text-sm font-medium rounded-md border transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                      isSelected
                        ? 'bg-[#B4532A] border-[#B4532A] text-white'
                        : 'bg-white/5 border-white/15 text-white/85 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    {city.name}
                  </button>
                );
              })}
            </div>

            {/* Active City Detail Plane */}
            <div className="mt-6 p-6 rounded-md bg-[#172A43] border border-white/10">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-display text-xl font-bold text-white">
                  {activeCity.name}, TX
                </h3>
                <span className="text-xs font-mono text-white/70">
                  {activeCity.county} · {activeCity.driveNote}
                </span>
              </div>
              <p className="mt-1 text-xs text-[#E59B79] font-medium">{activeCity.corridor}</p>
              <p className="mt-3 text-sm leading-[1.65] text-white/80">{activeCity.summary}</p>

              <p className="mt-4 text-xs text-white/65">
                Frequent requests:{' '}
                <span className="text-white/90">{activeCity.commonWork.join(' · ')}</span>
              </p>

              <div className="mt-5 pt-4 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => onSelectCity(activeCity.name)}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-[#E59B79] transition-colors cursor-pointer"
                >
                  Request service in {activeCity.name}
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          {/* Right Bespoke SVG Corridor Diagram */}
          <div className="lg:col-span-6 lg:pt-4">
            <div className="rounded-md bg-[#172A43] border border-white/10 p-5 sm:p-7">
              <div className="flex items-center justify-between gap-4 pb-4 border-b border-white/10">
                <div className="flex items-center gap-2 text-sm font-medium text-white">
                  <MapPin className="w-4 h-4 text-[#E59B79]" aria-hidden="true" />
                  <span>Primary Dispatch Corridor</span>
                </div>
                <span className="text-xs font-mono text-white/65 tabular-nums">
                  I-45 · TX-105 · HWY 150
                </span>
              </div>

              <div className="mt-4 aspect-[4/3.6] w-full">
                <svg
                  viewBox="0 0 420 380"
                  className="w-full h-full"
                  role="img"
                  aria-label="Schematic service map showing Liberty Plumbing base in New Waverly with routes to Huntsville, Willis, Montgomery, and Conroe"
                >
                  {/* Subtle geographic grid lines */}
                  <g stroke="rgba(255,255,255,0.06)" strokeWidth="1">
                    <line x1="0" y1="95" x2="420" y2="95" />
                    <line x1="0" y1="190" x2="420" y2="190" />
                    <line x1="0" y1="285" x2="420" y2="285" />
                    <line x1="105" y1="0" x2="105" y2="380" />
                    <line x1="210" y1="0" x2="210" y2="380" />
                    <line x1="315" y1="0" x2="315" y2="380" />
                  </g>

                  {/* County boundary divider (Walker / Montgomery) */}
                  <line
                    x1="28"
                    y1="204"
                    x2="392"
                    y2="194"
                    stroke="rgba(255,255,255,0.18)"
                    strokeWidth="1"
                    strokeDasharray="4 6"
                  />
                  <text
                    x="36"
                    y="194"
                    fill="rgba(255,255,255,0.45)"
                    fontSize="10"
                    fontFamily="IBM Plex Mono, monospace"
                  >
                    WALKER COUNTY
                  </text>
                  <text
                    x="36"
                    y="218"
                    fill="rgba(255,255,255,0.45)"
                    fontSize="10"
                    fontFamily="IBM Plex Mono, monospace"
                  >
                    MONTGOMERY COUNTY
                  </text>

                  {/* Stylized Lake Conroe silhouette */}
                  <path
                    d="M174 226 C188 214, 212 224, 206 246 C214 260, 208 282, 192 288 C178 278, 174 256, 178 242 Z"
                    fill="rgba(56, 114, 168, 0.24)"
                    stroke="rgba(125, 176, 224, 0.35)"
                    strokeWidth="1"
                  />
                  <text
                    x="189"
                    y="259"
                    textAnchor="middle"
                    fill="rgba(190, 220, 245, 0.65)"
                    fontSize="8.5"
                    fontFamily="Public Sans, sans-serif"
                  >
                    Lake
                  </text>
                  <text
                    x="189"
                    y="270"
                    textAnchor="middle"
                    fill="rgba(190, 220, 245, 0.65)"
                    fontSize="8.5"
                    fontFamily="Public Sans, sans-serif"
                  >
                    Conroe
                  </text>

                  {/* Radius rings centered on New Waverly base */}
                  <circle
                    cx="250"
                    cy="162"
                    r="112"
                    fill="none"
                    stroke="rgba(229,155,121,0.16)"
                    strokeWidth="1"
                    strokeDasharray="3 5"
                  />
                  <circle
                    cx="250"
                    cy="162"
                    r="168"
                    fill="none"
                    stroke="rgba(255,255,255,0.08)"
                    strokeWidth="1"
                  />

                  {/* TX-105 & FM-1097 west route to Montgomery */}
                  <path
                    d="M282 314 Q212 292 148 274"
                    fill="none"
                    stroke="rgba(255,255,255,0.22)"
                    strokeWidth="2"
                  />
                  <path
                    d="M266 236 Q216 250 148 274"
                    fill="none"
                    stroke="rgba(255,255,255,0.16)"
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                  />

                  {/* Main I-45 Corridor */}
                  <path
                    d="M210 34 L222 78 L250 162 L266 236 L282 314 L292 356"
                    fill="none"
                    stroke="rgba(229,155,121,0.55)"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                  <text
                    x="275"
                    y="122"
                    fill="rgba(229,155,121,0.85)"
                    fontSize="10"
                    fontFamily="IBM Plex Mono, monospace"
                  >
                    I-45
                  </text>

                  {/* Interactive City Nodes */}
                  {SERVICE_CITIES.map((city) => {
                    const isSelected = city.id === activeCity.id;
                    const labelLeft = city.id === 'montgomery';
                    const textX = labelLeft ? city.mapX - 16 : city.mapX + 16;
                    const anchor = labelLeft ? 'end' : 'start';

                    return (
                      <g
                        key={city.id}
                        role="button"
                        tabIndex={0}
                        aria-label={`View ${city.name} service details`}
                        onClick={() => setSelectedCityId(city.id)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            setSelectedCityId(city.id);
                          }
                        }}
                        className="cursor-pointer outline-none"
                      >
                        {isSelected && (
                          <circle
                            cx={city.mapX}
                            cy={city.mapY}
                            r="16"
                            fill="rgba(180,83,42,0.28)"
                            stroke="#E59B79"
                            strokeWidth="1.5"
                          />
                        )}
                        <circle
                          cx={city.mapX}
                          cy={city.mapY}
                          r={city.isBase ? 8 : isSelected ? 7.5 : 5.5}
                          fill={isSelected ? '#B4532A' : city.isBase ? '#FFFFFF' : '#CBD5E1'}
                          stroke="#0F1F33"
                          strokeWidth="2"
                        />
                        <text
                          x={textX}
                          y={city.mapY + 4}
                          textAnchor={anchor}
                          fill={isSelected ? '#FFFFFF' : 'rgba(255,255,255,0.78)'}
                          fontSize={isSelected ? '13.5' : '12'}
                          fontWeight={isSelected ? '700' : '500'}
                          fontFamily="Archivo, sans-serif"
                        >
                          {city.name}
                        </text>
                        {city.isBase && (
                          <text
                            x={textX}
                            y={city.mapY + 18}
                            textAnchor={anchor}
                            fill="#E59B79"
                            fontSize="9.5"
                            fontFamily="IBM Plex Mono, monospace"
                          >
                            SHOP BASE
                          </text>
                        )}
                      </g>
                    );
                  })}
                </svg>
              </div>

              <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs text-white/65">
                <span>Click any city on the map to check coverage details</span>
                <span className="font-mono tabular-nums">{BUSINESS.streetAddress}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
