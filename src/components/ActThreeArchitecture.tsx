import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ARCHITECTURE_PANELS,
  BARA_IMAMBARA_HOTSPOTS,
  RESIDENCY_CHRONICLE,
} from '../data/lucknowData';

gsap.registerPlugin(ScrollTrigger);

const PANEL_THEMES = {
  ivory: 'bg-[#ECE3D3] text-[#181410]',
  dark: 'bg-[#131210] text-[#F3ECE0]',
  emerald: 'bg-[#10221B] text-[#F3ECE0]',
  ember: 'bg-[#1A110C] text-[#F3ECE0]',
};

export function ActThreeArchitecture() {
  const sectionRef = useRef<HTMLElement>(null);
  const imambaraStageRef = useRef<HTMLDivElement>(null);
  const imambaraImgRef = useRef<HTMLImageElement>(null);
  const imambaraBgTypeRef = useRef<HTMLDivElement>(null);
  const stickyStageRef = useRef<HTMLDivElement>(null);
  const horizontalTrackRef = useRef<HTMLDivElement>(null);

  const [activeHotspot, setActiveHotspot] = useState(BARA_IMAMBARA_HOTSPOTS[1]);
  const [activeResidencyStep, setActiveResidencyStep] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (imambaraImgRef.current && imambaraBgTypeRef.current && imambaraStageRef.current) {
        gsap.fromTo(
          imambaraImgRef.current,
          { y: 24 },
          {
            y: -18,
            ease: 'none',
            scrollTrigger: {
              trigger: imambaraStageRef.current,
              start: 'top 85%',
              end: 'bottom 20%',
              scrub: 0.7,
            },
          }
        );

        gsap.fromTo(
          imambaraBgTypeRef.current,
          { y: -18 },
          {
            y: 26,
            ease: 'none',
            scrollTrigger: {
              trigger: imambaraStageRef.current,
              start: 'top 85%',
              end: 'bottom 20%',
              scrub: 0.7,
            },
          }
        );
      }

      // Sticky scroll-driven horizontal track (no GSAP pin-spacer overlap possible)
      const mm = gsap.matchMedia();
      mm.add('(min-width: 1024px)', () => {
        if (!stickyStageRef.current || !horizontalTrackRef.current) return;

        gsap.to(horizontalTrackRef.current, {
          xPercent: -75,
          ease: 'none',
          scrollTrigger: {
            trigger: stickyStageRef.current,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.65,
            invalidateOnRefresh: true,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="act-3"
      ref={sectionRef}
      aria-label="Act III: Architecture That Tells Stories"
      className="relative bg-[#12110F] text-[#F3ECE0]"
    >
      {/* PART A: Isolated Monumental Bara Imambara Stage */}
      <div
        ref={imambaraStageRef}
        className="relative z-10 overflow-hidden bg-[#12110F] pt-24 pb-16 md:pt-32 md:pb-24 border-b border-[#F3ECE0]/10"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-10 mb-8 flex flex-wrap items-center justify-between gap-4">
          <span className="text-xs uppercase tracking-[0.26em] text-[#C99D4E]">
            Act III · Stone
          </span>
          <span className="text-xs text-[#F3ECE0]/50 tracking-[0.18em] uppercase">
            1784 · Kifayatullah
          </span>
        </div>

        <div className="relative mx-auto max-w-6xl px-4 sm:px-10">
          <div
            ref={imambaraBgTypeRef}
            className="relative z-10 text-center select-none pointer-events-none"
          >
            <p className="font-urdu text-2xl sm:text-3xl text-[#C99D4E]/90 mb-1">
              آصفی امام باڑہ
            </p>
            <h2 className="font-display text-[clamp(2.3rem,8.4vw,7.8rem)] leading-[0.86] tracking-[-0.04em] uppercase text-[#F3ECE0]/92">
              Bara Imambara
            </h2>
          </div>

          <div className="relative z-20 -mt-4 sm:-mt-9 mx-auto max-w-[660px]">
            <div className="relative aspect-[4/5]">
              <img
                ref={imambaraImgRef}
                src="./assets/2-bara-imambara.png"
                width={1080}
                height={1350}
                alt="Monochrome architectural facade of Bara Imambara with octagonal chhatri and cusped arches"
                className="w-full h-full object-contain mask-fade-sides-bottom cutout-shadow-deep select-none"
                loading="eager"
                decoding="async"
              />

              {BARA_IMAMBARA_HOTSPOTS.map((spot) => {
                const isSelected = activeHotspot.id === spot.id;
                return (
                  <button
                    key={spot.id}
                    type="button"
                    onClick={() => setActiveHotspot(spot)}
                    onMouseEnter={() => setActiveHotspot(spot)}
                    style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                    aria-label={`Inspect ${spot.title}`}
                    aria-pressed={isSelected}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 flex items-center gap-2 rounded-full border px-3 py-1 text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.15em] backdrop-blur-md transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E3BA70] ${
                      isSelected
                        ? 'border-[#E3BA70] bg-[#E3BA70] text-[#12100D] scale-105 z-30'
                        : 'border-[#F3ECE0]/40 bg-[#12100D]/80 text-[#F3ECE0] hover:border-[#E3BA70] z-20'
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        isSelected ? 'bg-[#12100D]' : 'bg-[#E3BA70]'
                      }`}
                      aria-hidden="true"
                    />
                    <span className="whitespace-nowrap">{spot.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Minimal Museum Hairline Caption placed cleanly below monument (never overlapping arches or next section) */}
          <div className="mt-6 border-t border-[#F3ECE0]/12 pt-5 flex flex-col md:flex-row md:items-baseline justify-between gap-4 max-w-4xl mx-auto">
            <div className="shrink-0">
              <span className="text-[10px] uppercase tracking-[0.22em] text-[#C99D4E] block">
                {activeHotspot.label}
              </span>
              <h3 className="font-editorial text-2xl sm:text-3xl italic text-[#F3ECE0] mt-0.5">
                {activeHotspot.title}
              </h3>
            </div>
            <p className="text-sm text-[#F3ECE0]/72 max-w-md leading-relaxed">
              {activeHotspot.detail}
            </p>
          </div>
        </div>
      </div>

      {/* PART B (Desktop): Native Sticky Full-Screen Horizontal Panorama */}
      <div ref={stickyStageRef} className="hidden lg:block relative z-20 h-[340vh] bg-[#12110F]">
        <div className="sticky top-0 h-screen w-full overflow-hidden">
          <div
            ref={horizontalTrackRef}
            className="flex h-full w-[400vw] will-change-transform"
          >
            {ARCHITECTURE_PANELS.map((panel, index) => {
              const themeClass = PANEL_THEMES[panel.tone];
              const isDarkTone = panel.tone !== 'ivory';

              return (
                <article
                  key={panel.id}
                  className={`relative w-screen h-screen shrink-0 overflow-hidden px-14 xl:px-20 flex items-center ${themeClass}`}
                >
                  {panel.tone === 'ember' && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background:
                          'radial-gradient(circle at 64% 38%, rgba(226,174,108,0.18) 0%, rgba(120,66,42,0.08) 32%, rgba(26,17,12,0) 64%)',
                      }}
                    />
                  )}

                  <div className="relative z-10 mx-auto max-w-7xl w-full grid grid-cols-12 gap-12 items-center">
                    <div className="col-span-5">
                      <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.22em] opacity-65 mb-4">
                        <span className="text-[#C99D4E] font-semibold">0{index + 1} / 04</span>
                        <span>·</span>
                        <span>{panel.district}</span>
                      </div>

                      <span className="font-urdu text-2xl text-[#C99D4E] block mb-1">
                        {panel.urduName}
                      </span>

                      <h3 className="font-editorial text-[clamp(2.4rem,4.2vw,4.1rem)] leading-[0.96] font-medium mb-4">
                        {panel.name}
                      </h3>

                      <p
                        className={`text-base leading-relaxed mb-7 max-w-md ${
                          isDarkTone ? 'text-[#F3ECE0]/78' : 'text-[#2B241D]/82'
                        }`}
                      >
                        {panel.story}
                      </p>

                      <div
                        className={`border-t pt-4 flex items-center justify-between text-xs ${
                          isDarkTone ? 'border-[#F3ECE0]/15 text-[#F3ECE0]/60' : 'border-[#181410]/15 text-[#181410]/65'
                        }`}
                      >
                        <span>{panel.architect}</span>
                        <span>{panel.year}</span>
                      </div>
                    </div>

                    <div className="col-span-7 relative flex items-center justify-center">
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 text-center select-none overflow-hidden"
                      >
                        <span
                          className={`font-display text-[clamp(4rem,8vw,7.5rem)] uppercase tracking-[-0.04em] leading-none block ${
                            isDarkTone ? 'text-[#F3ECE0]/[0.05]' : 'text-[#181410]/[0.05]'
                          }`}
                        >
                          {panel.year.split(' ')[0]}
                        </span>
                      </div>

                      <div
                        className={`relative z-10 flex items-center justify-center ${
                          panel.isLandscape ? 'w-full max-w-[780px]' : 'w-full max-w-[440px]'
                        }`}
                      >
                        <img
                          src={panel.image}
                          width={panel.isLandscape ? 1350 : 1080}
                          height={panel.isLandscape ? 1080 : 1350}
                          alt={panel.imageAlt}
                          className={`w-full h-auto select-none ${
                            panel.id === 'clock-tower'
                              ? 'max-h-[70vh] object-contain mask-fade-bottom cutout-shadow-deep'
                              : panel.id === 'rumi-darwaza'
                              ? 'object-contain mask-fade-rumi cutout-shadow-soft'
                              : 'object-contain mask-fade-sides-bottom cutout-shadow-deep'
                          }`}
                          loading="eager"
                          decoding="async"
                        />
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>

      {/* PART B (Mobile / Tablet): Stacked Clean Monument Plates */}
      <div className="lg:hidden relative z-20">
        {ARCHITECTURE_PANELS.map((panel, index) => {
          const themeClass = PANEL_THEMES[panel.tone];
          const isDarkTone = panel.tone !== 'ivory';

          return (
            <article key={panel.id} className={`px-5 sm:px-10 py-16 ${themeClass}`}>
              <div className="mx-auto max-w-2xl space-y-6">
                <img
                  src={panel.image}
                  width={panel.isLandscape ? 1350 : 1080}
                  height={panel.isLandscape ? 1080 : 1350}
                  alt={panel.imageAlt}
                  className={`w-full max-h-[380px] object-contain mx-auto ${
                    panel.id === 'clock-tower'
                      ? 'mask-fade-bottom'
                      : panel.id === 'rumi-darwaza'
                      ? 'mask-fade-rumi'
                      : 'mask-fade-sides-bottom'
                  }`}
                  loading="lazy"
                />
                <div>
                  <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.2em] opacity-65 mb-2">
                    <span className="text-[#C99D4E]">0{index + 1} · {panel.district}</span>
                    <span>{panel.year}</span>
                  </div>
                  <h3 className="font-editorial text-3xl font-medium mb-2">{panel.name}</h3>
                  <p className={`text-sm leading-relaxed ${isDarkTone ? 'text-[#F3ECE0]/78' : 'text-[#2B241D]/80'}`}>
                    {panel.story}
                  </p>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* PART C: Chota Imambara & The Residency (Minimal Hairline Index) */}
      <div className="relative z-20 bg-[#151310] text-[#F3ECE0] border-t border-[#F3ECE0]/10 py-20 md:py-24 px-5 sm:px-10">
        <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 border-t border-[#F3ECE0]/15 pt-6">
            <div className="flex items-center justify-between text-xs uppercase tracking-[0.2em] text-[#C99D4E] mb-3">
              <span>Husainabad · 1838</span>
              <span className="font-urdu text-base">چھوٹا امام باڑہ</span>
            </div>
            <h3 className="font-editorial text-3xl font-medium mb-3">
              Chota Imambara &amp; Satkhanda
            </h3>
            <p className="text-sm text-[#F3ECE0]/75 leading-relaxed">
              Muhammad Ali Shah’s 1838 “Palace of Lights,” lit by Belgian chandeliers alongside the unfinished four-storey Satkhanda tower.
            </p>
          </div>

          <div className="lg:col-span-7 border-t border-[#F3ECE0]/15 pt-6">
            <div className="flex items-baseline justify-between gap-2 mb-4">
              <h3 className="font-editorial text-3xl font-medium">The Residency</h3>
              <span className="font-urdu text-xl text-[#C99D4E]/90">ریزیڈنسی</span>
            </div>

            <div className="flex flex-wrap gap-2 mb-5" role="tablist" aria-label="Residency timeline">
              {RESIDENCY_CHRONICLE.map((epoch, idx) => (
                <button
                  key={epoch.year}
                  type="button"
                  role="tab"
                  aria-selected={activeResidencyStep === idx}
                  onClick={() => setActiveResidencyStep(idx)}
                  className={`rounded-full border px-4 py-1.5 text-[11px] uppercase tracking-[0.16em] transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C99D4E] ${
                    activeResidencyStep === idx
                      ? 'border-[#C99D4E] bg-[#C99D4E] text-[#12100D] font-semibold'
                      : 'border-[#F3ECE0]/20 text-[#F3ECE0]/70 hover:border-[#F3ECE0]/50'
                  }`}
                >
                  {epoch.year}
                </button>
              ))}
            </div>

            <p className="font-editorial italic text-xl text-[#E3BA70] mb-1">
              {RESIDENCY_CHRONICLE[activeResidencyStep].title}
            </p>
            <p className="text-sm text-[#F3ECE0]/75 leading-relaxed max-w-xl">
              {RESIDENCY_CHRONICLE[activeResidencyStep].text}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
