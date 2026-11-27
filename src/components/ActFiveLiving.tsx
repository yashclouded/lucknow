import { useState } from 'react';
import { Feather, Sparkles } from 'lucide-react';
import { LIVING_CRAFTS, POETS_ARCHIVE } from '../data/lucknowData';

function ChikankariMotifSVG({ active }: { active: boolean }) {
  return (
    <svg
      viewBox="0 0 240 240"
      aria-hidden="true"
      className="w-36 h-36 sm:w-44 sm:h-44 opacity-85"
      fill="none"
    >
      {/* Delicate 8-petal Nawabi chikankari jaali & paisley stitch geometry */}
      <circle
        cx="120"
        cy="120"
        r="96"
        stroke="currentColor"
        strokeWidth="1"
        strokeDasharray="4 5"
        className="opacity-35"
      />
      <circle
        cx="120"
        cy="120"
        r="62"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeDasharray="390"
        strokeDashoffset={active ? 0 : 390}
        style={{ transition: 'stroke-dashoffset 1.1s ease-out' }}
      />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
        <g key={deg} transform={`rotate(${deg} 120 120)`}>
          <path
            d="M120 120 C112 92, 112 66, 120 34 C128 66, 128 92, 120 120 Z"
            stroke="currentColor"
            strokeWidth="1.3"
            strokeDasharray="180"
            strokeDashoffset={active ? 0 : 180}
            style={{ transition: 'stroke-dashoffset 1s ease-out 0.12s' }}
          />
          <circle cx="120" cy="48" r="2.6" fill="currentColor" className="opacity-70" />
        </g>
      ))}
      <circle cx="120" cy="120" r="10" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="120" cy="120" r="3" fill="currentColor" />
    </svg>
  );
}

export function ActFiveLiving() {
  const [activeCraftIdx, setActiveCraftIdx] = useState(0);
  const [activePoetIdx, setActivePoetIdx] = useState(0);

  const activePoet = POETS_ARCHIVE[activePoetIdx];

  return (
    <section
      id="act-5"
      aria-label="Act V: The Art of Living"
      className="relative bg-[#10221B] text-[#F3ECE0] py-28 md:py-40 px-5 sm:px-10 overflow-hidden"
    >
      {/* Subtle geometric lattice watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-20 h-[480px] w-[480px] rounded-full border border-[#C99D4E]/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 top-34 h-[360px] w-[360px] rounded-full border border-[#C99D4E]/10"
      />

      <div className="mx-auto max-w-7xl relative z-10">
        {/* Chapter Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#F3ECE0]/14 pb-5 mb-14">
          <div className="flex items-center gap-3 text-xs uppercase tracking-[0.26em] text-[#C99D4E]">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Act V · The Art of Living</span>
          </div>
          <span className="font-urdu text-lg text-[#C99D4E]">ہنر اور شاعری · Craft &amp; Verse</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14 md:mb-16">
          <div className="lg:col-span-8">
            <h2 className="font-editorial text-[clamp(2.5rem,5.4vw,4.9rem)] leading-[0.98] font-medium">
              Shadow on muslin, rain inside copper, <span className="italic text-[#C99D4E]">grace in motion.</span>
            </h2>
          </div>
          <div className="lg:col-span-4">
            <p className="text-sm sm:text-base text-[#F3ECE0]/72 leading-relaxed">
              Chowk needleworkers, copper-still perfumers, and Kathak storytellers.
            </p>
          </div>
        </div>

        {/* Horizontal Interactive Craft Accordion (Desktop expands columns; Mobile stacks smoothly) */}
        <div className="flex flex-col lg:flex-row gap-3 lg:h-[520px] mb-24 md:mb-32">
          {LIVING_CRAFTS.map((craft, idx) => {
            const isExpanded = activeCraftIdx === idx;
            return (
              <div
                key={craft.id}
                onMouseEnter={() => setActiveCraftIdx(idx)}
                className={`relative rounded-2xl border transition-[flex,background-color,border-color] duration-500 ease-out overflow-hidden flex flex-col justify-between ${
                  isExpanded
                    ? 'lg:flex-[3.2] border-[#C99D4E]/55 bg-[#152D24]'
                    : 'lg:flex-[0.85] border-[#F3ECE0]/14 bg-[#0D1C16] hover:border-[#F3ECE0]/35'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setActiveCraftIdx(idx)}
                  aria-expanded={isExpanded}
                  className="w-full text-left p-6 sm:p-7 flex flex-col h-full justify-between focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#C99D4E]"
                >
                  {/* Top Bar */}
                  <div
                    className={`flex gap-3 w-full ${
                      isExpanded ? 'items-start justify-between' : 'flex-col items-start'
                    }`}
                  >
                    <div>
                      <span className="text-xs font-semibold uppercase tracking-[0.24em] text-[#C99D4E] block mb-2">
                        {craft.index}
                      </span>
                      <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#F3ECE0] leading-tight">
                        {craft.title}
                      </h3>
                    </div>
                    <span
                      className={`${
                        isExpanded ? 'text-lg' : 'text-sm opacity-75'
                      } ${
                        craft.nativeLang === 'ur' ? 'font-urdu' : 'font-hindi'
                      } text-[#C99D4E]`}
                    >
                      {craft.nativeTitle}
                    </span>
                  </div>

                  {/* Expanded Body */}
                  {isExpanded ? (
                    <div className="mt-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-center w-full">
                      <div className="md:col-span-7 space-y-4">
                        <p className="text-[11px] uppercase tracking-[0.2em] text-[#8DAE8B]">
                          {craft.era}
                        </p>
                        <p className="font-editorial italic text-xl sm:text-2xl text-[#F3ECE0]">
                          {craft.subtitle}
                        </p>
                        <p className="text-sm sm:text-base text-[#F3ECE0]/82 leading-relaxed">
                          {craft.originNote}
                        </p>
                        <div className="flex flex-wrap gap-2 pt-2">
                          {craft.keyElements.map((el) => (
                            <span
                              key={el}
                              className="rounded-full border border-[#C99D4E]/35 bg-[#10221B]/70 px-3 py-1 text-[11px] text-[#F3ECE0]/90"
                            >
                              {el}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="md:col-span-5 flex flex-col items-center justify-center text-center border-t md:border-t-0 md:border-l border-[#F3ECE0]/12 pt-5 md:pt-0 md:pl-5">
                        <div style={{ color: craft.accent }}>
                          <ChikankariMotifSVG active={isExpanded} />
                        </div>
                        <p className="mt-3 text-xs italic font-editorial text-[#F3ECE0]/70 max-w-[220px]">
                          {craft.sensoryDetail}
                        </p>
                      </div>
                    </div>
                  ) : (
                    <div className="mt-6 lg:mt-auto pt-4 flex items-center justify-between text-xs uppercase tracking-[0.18em] text-[#F3ECE0]/55">
                      <span className="truncate pr-2">{craft.subtitle}</span>
                      <span className="text-[#C99D4E] shrink-0">Inspect →</span>
                    </div>
                  )}
                </button>
              </div>
            );
          })}
        </div>

        {/* Scene V-B: The Mushaira Salon — Authentic Lucknowi Poets */}
        <div className="rounded-3xl border border-[#F3ECE0]/14 bg-[#0B1712] p-6 sm:p-10 md:p-14">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-[#F3ECE0]/12 pb-6 mb-10">
            <div className="flex items-center gap-3">
              <Feather className="h-4 w-4 text-[#C99D4E]" aria-hidden="true" />
              <span className="text-xs uppercase tracking-[0.24em] text-[#C99D4E]">
                Mushaira Archive · Literary Lucknow
              </span>
            </div>

            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Lucknow poets">
              {POETS_ARCHIVE.map((poet, idx) => (
                <button
                  key={poet.id}
                  type="button"
                  role="tab"
                  aria-selected={activePoetIdx === idx}
                  onClick={() => setActivePoetIdx(idx)}
                  className={`rounded-full border px-4 py-1.5 text-xs uppercase tracking-[0.15em] transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C99D4E] ${
                    activePoetIdx === idx
                      ? 'border-[#C99D4E] bg-[#C99D4E] text-[#10221B] font-semibold'
                      : 'border-[#F3ECE0]/20 text-[#F3ECE0]/75 hover:border-[#F3ECE0]/50'
                  }`}
                >
                  {poet.name}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center" role="tabpanel">
            <div className="lg:col-span-5 space-y-2">
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#8DAE8B]">{activePoet.dates}</p>
              <h3 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#F3ECE0]">
                {activePoet.name}
              </h3>
              <p className="font-editorial italic text-base text-[#C99D4E]">{activePoet.epithet}</p>
            </div>

            <div className="lg:col-span-7 rounded-2xl border border-[#C99D4E]/25 bg-[#10221B]/65 p-6 sm:p-8 space-y-5">
              <p
                className={`whitespace-pre-line text-xl sm:text-2xl text-[#E3BA70] ${
                  activePoet.scriptLang === 'ur' ? 'font-urdu text-right' : 'font-hindi'
                }`}
              >
                {activePoet.originalScript}
              </p>

              <p className="whitespace-pre-line font-editorial italic text-xl sm:text-2xl text-[#F3ECE0] leading-relaxed border-t border-[#F3ECE0]/12 pt-4">
                “{activePoet.transliteration}”
              </p>

              <p className="whitespace-pre-line text-xs sm:text-sm text-[#F3ECE0]/72 leading-relaxed">
                {activePoet.translation}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
