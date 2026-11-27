import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Flame } from 'lucide-react';
import { FEAST_HOTSPOTS, FOOD_STREETS } from '../data/lucknowData';

gsap.registerPlugin(ScrollTrigger);

export function ActFourTaste() {
  const sectionRef = useRef<HTMLElement>(null);
  const feastRef = useRef<HTMLImageElement>(null);
  const plateRef = useRef<HTMLImageElement>(null);
  const marqueeOneRef = useRef<HTMLDivElement>(null);
  const marqueeTwoRef = useRef<HTMLDivElement>(null);

  const [selectedDish, setSelectedDish] = useState(0);
  const [activeStreetIdx, setActiveStreetIdx] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Rotating kebab plate scrubbed to scroll
      if (plateRef.current) {
        gsap.fromTo(
          plateRef.current,
          { rotate: -22, y: 40 },
          {
            rotate: 28,
            y: -55,
            ease: 'none',
            scrollTrigger: {
              trigger: '.feast-stage',
              start: 'top 90%',
              end: 'bottom 15%',
              scrub: 0.75,
            },
          }
        );
      }

      // Diagonal feast cutout glides up independently
      if (feastRef.current) {
        gsap.fromTo(
          feastRef.current,
          { y: 65, scale: 0.94 },
          {
            y: -45,
            scale: 1.03,
            ease: 'none',
            scrollTrigger: {
              trigger: '.feast-stage',
              start: 'top 90%',
              end: 'bottom 15%',
              scrub: 0.75,
            },
          }
        );
      }

      // Opposing oversized culinary typography bands
      if (marqueeOneRef.current && marqueeTwoRef.current) {
        gsap.fromTo(
          marqueeOneRef.current,
          { xPercent: -8 },
          {
            xPercent: 8,
            ease: 'none',
            scrollTrigger: {
              trigger: '.feast-stage',
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
        gsap.fromTo(
          marqueeTwoRef.current,
          { xPercent: 8 },
          {
            xPercent: -10,
            ease: 'none',
            scrollTrigger: {
              trigger: '.feast-stage',
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const currentDish = FEAST_HOTSPOTS[selectedDish];
  const currentStreet = FOOD_STREETS[activeStreetIdx];

  return (
    <section
      id="act-4"
      ref={sectionRef}
      aria-label="Act IV: A City You Can Taste"
      className="relative bg-[#1B110C] text-[#F3ECE0] overflow-hidden"
    >
      {/* SCENE IV-A: The Floating Feast & Rotating Kebab Plate */}
      <div className="feast-stage relative pt-28 pb-24 md:pt-40 md:pb-32 px-5 sm:px-10">
        {/* Background Oversized Typography sliding behind cutouts */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-[22%] z-0 select-none overflow-hidden opacity-[0.08]"
        >
          <div
            ref={marqueeOneRef}
            className="whitespace-nowrap font-display text-[clamp(4.5rem,14vw,13rem)] leading-[0.88] tracking-[-0.04em] uppercase text-[#E3BA70]"
          >
            GALAWATI · DUM PUKHT · SHEERMAL · NIHARI ·
          </div>
          <div
            ref={marqueeTwoRef}
            className="whitespace-nowrap font-editorial italic text-[clamp(4rem,13vw,12rem)] leading-[0.88] text-[#F3ECE0] mt-2"
          >
            Saffron · Kewda · 160 Spices · Charcoal ·
          </div>
        </div>

        <div className="relative z-10 mx-auto max-w-7xl">
          {/* Chapter header */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#F3ECE0]/14 pb-5 mb-12">
            <div className="flex items-center gap-3 text-xs uppercase tracking-[0.26em] text-[#E3BA70]">
              <Flame className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Act IV · A City You Can Taste</span>
            </div>
            <span className="font-hindi text-sm sm:text-base text-[#F3ECE0]/70">
              दस्तरख्वान-ए-लखनऊ · Awadhi Dastarkhwan
            </span>
          </div>

          <div className="max-w-4xl mb-12 md:mb-16">
            <h2 className="font-editorial text-[clamp(2.7rem,6vw,5.2rem)] leading-[0.96] font-medium">
              Slow fire. Brass handi. <br className="hidden sm:inline" />
              Kebabs that <span className="italic text-[#E3BA70]">surrender.</span>
            </h2>
          </div>

          {/* 3D Layered Cutout Collage + Interactive Tasting Dossier */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center">
            {/* Left/Center: Large diagonal feast cutout (4.png) with soft edge dissolution */}
            <div className="lg:col-span-6 relative">
              <img
                ref={feastRef}
                src="./assets/4-royal-feast.png"
                width={1080}
                height={1350}
                alt="Cutout platter of Galawati kebabs on onion rings, green mint chutney, Lucknowi Dum Biryani in a copper handi, and ulte tawe ka paratha"
                className="w-full max-w-[560px] mx-auto h-auto mask-fade-all-edges cutout-shadow-deep select-none"
                loading="eager"
                decoding="async"
              />
            </div>

            {/* Right: Spinning Kebab Plate (5.png) + Interactive Dish Selector */}
            <div className="lg:col-span-6 flex flex-col items-center lg:items-start">
              <div className="relative w-full max-w-[400px] mx-auto lg:mx-0 -mt-4 lg:-mt-16 mb-8">
                <img
                  ref={plateRef}
                  src="./assets/5-kebab-plate.png"
                  width={1080}
                  height={1350}
                  alt="Floating white ceramic plate with seared Galawati kebabs, flaky paratha, green chillies, and fresh lime"
                  className="w-full h-auto cutout-shadow-deep select-none"
                  loading="eager"
                  decoding="async"
                />
              </div>

              {/* Minimal Dish Selector */}
              <div className="w-full border-t border-[#F3ECE0]/15 pt-6">
                <div className="flex flex-wrap gap-2 mb-5" role="tablist" aria-label="Awadhi dishes">
                  {FEAST_HOTSPOTS.map((item, idx) => {
                    const active = selectedDish === idx;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setSelectedDish(idx)}
                        className={`rounded-full border px-4 py-1.5 text-[11px] uppercase tracking-[0.15em] transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E3BA70] ${
                          active
                            ? 'border-[#E3BA70] bg-[#E3BA70] text-[#1B110C] font-semibold'
                            : 'border-[#F3ECE0]/20 text-[#F3ECE0]/75 hover:border-[#E3BA70]/60'
                        }`}
                      >
                        {item.dish}
                      </button>
                    );
                  })}
                </div>

                <div role="tabpanel">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1.5">
                    <h3 className="font-editorial text-3xl italic font-medium text-[#F3ECE0]">
                      {currentDish.dish}
                    </h3>
                    <span className="font-hindi text-base text-[#E3BA70]">{currentDish.hindi}</span>
                  </div>
                  <p className="text-[11px] uppercase tracking-[0.2em] text-[#E3BA70]/80 mb-2">
                    {currentDish.place}
                  </p>
                  <p className="text-sm text-[#F3ECE0]/80 leading-relaxed max-w-lg">
                    {currentDish.origin}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* SCENE IV-B: Dawn-to-Midnight Street Awning Diorama (8.png, 6.png, 7.png) */}
      <div
        className="relative transition-[background] duration-700 pt-20 pb-0 border-t border-[#F3ECE0]/10"
        style={{ background: currentStreet.skyTone }}
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-10">
          {/* Top selector strip floating inside the changing Lucknow sky */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p
                className={`text-xs uppercase tracking-[0.26em] font-semibold mb-2 ${
                  activeStreetIdx === 0 ? 'text-[#5A422E]' : 'text-[#F3ECE0]/85'
                }`}
              >
                Dawn to Midnight · Old Food Streets
              </p>
              <h3
                className={`font-editorial text-[clamp(2.2rem,4.5vw,3.9rem)] leading-[0.98] font-semibold ${
                  activeStreetIdx === 0 ? 'text-[#181410]' : 'text-[#F3ECE0]'
                }`}
              >
                Follow the street by the hour.
              </h3>
            </div>

            {/* Interactive Hour Switcher */}
            <div
              className="flex flex-wrap gap-2"
              role="tablist"
              aria-label="Lucknow street food stops by time of day"
            >
              {FOOD_STREETS.map((stop, idx) => {
                const isSelected = activeStreetIdx === idx;
                return (
                  <button
                    key={stop.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveStreetIdx(idx)}
                    className={`rounded-full border px-4 py-2 text-xs uppercase tracking-[0.14em] transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#181410] ${
                      isSelected
                        ? 'border-[#181410] bg-[#181410] text-[#F3ECE0] shadow-lg'
                        : activeStreetIdx === 0
                        ? 'border-[#181410]/25 bg-[#F3ECE0]/55 text-[#181410] hover:bg-[#181410] hover:text-[#F3ECE0]'
                        : 'border-[#F3ECE0]/35 bg-[#12100D]/55 text-[#F3ECE0] hover:bg-[#F3ECE0] hover:text-[#181410]'
                    }`}
                  >
                    <span className="font-semibold mr-1.5">{stop.time}</span>
                    <span className="opacity-75">· {stop.neighborhood.split('·').pop()?.trim()}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Stage: Transparent Storefront Cutout + Monumental Typographic Sky */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            {/* Left Editorial Street Note */}
            <div className="lg:col-span-5 pb-12 lg:pb-16">
              <div
                className={`rounded-2xl border p-6 sm:p-8 backdrop-blur-md transition-colors duration-500 ${
                  activeStreetIdx === 0
                    ? 'border-[#181410]/15 bg-[#F6F0E6]/85 text-[#181410]'
                    : 'border-[#F3ECE0]/20 bg-[#14100D]/80 text-[#F3ECE0]'
                }`}
              >
                <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.2em] opacity-75 mb-3">
                  <span>{currentStreet.time} · {currentStreet.period}</span>
                  <span>{currentStreet.streetCoordinate}</span>
                </div>
                <p className="font-hindi text-xl sm:text-2xl text-[#C99D4E] mb-1">
                  {currentStreet.hindiName}
                </p>
                <h4 className="font-editorial text-3xl sm:text-4xl font-semibold leading-tight mb-2">
                  {currentStreet.name}
                </h4>
                <p className="text-xs uppercase tracking-[0.18em] opacity-70 mb-4">
                  {currentStreet.neighborhood} · {currentStreet.established}
                </p>
                <p className="text-sm sm:text-base leading-relaxed opacity-90 mb-5">
                  {currentStreet.story}
                </p>

                <div className="border-t border-current/15 pt-4">
                  <p className="text-[11px] uppercase tracking-[0.2em] opacity-65 mb-2.5">
                    Signature Order: {currentStreet.signatureDish}
                  </p>
                  <ul className="flex flex-wrap gap-2">
                    {currentStreet.tastingNotes.map((note) => (
                      <li
                        key={note}
                        className="rounded-full border border-current/20 px-3 py-1 text-xs font-medium"
                      >
                        {note}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Right: Storefront Cutout anchored flush to the street floor, giant title filling the transparent sky above! */}
            <div className="lg:col-span-7 relative flex flex-col justify-end min-h-[340px] sm:min-h-[420px] overflow-hidden">
              {/* Typographic Sky Layer floating RIGHT inside the transparent upper space of 8.png / 7.png / 6.png */}
              <div
                aria-hidden="true"
                className={`pointer-events-none select-none mb-2 lg:mb-0 lg:absolute lg:top-2 lg:inset-x-0 z-0 ${
                  activeStreetIdx === 1 ? 'text-left pl-2' : 'text-right pr-2'
                }`}
              >
                <span
                  className={`font-display text-[clamp(2.2rem,5.2vw,4.5rem)] uppercase leading-[0.88] tracking-[-0.03em] block ${
                    activeStreetIdx === 0 ? 'text-[#181410]/20' : 'text-[#F3ECE0]/24'
                  }`}
                >
                  {currentStreet.period}
                </span>
                <span
                  className={`font-editorial italic text-xl sm:text-2xl block mt-1 ${
                    activeStreetIdx === 0 ? 'text-[#181410]/60' : 'text-[#E3BA70]/90'
                  }`}
                >
                  {currentStreet.signatureDish}
                </span>
              </div>

              <div
                className={`relative z-10 w-full max-w-[600px] mx-auto lg:ml-auto lg:mr-0 ${
                  activeStreetIdx === 0
                    ? '-mt-20 sm:-mt-24 lg:-mt-28'
                    : activeStreetIdx === 2
                    ? '-mt-6 sm:-mt-10 lg:-mt-12'
                    : 'mt-6'
                }`}
              >
                <img
                  key={currentStreet.id}
                  src={currentStreet.image}
                  width={1080}
                  height={1350}
                  alt={currentStreet.imageAlt}
                  className="w-full max-h-[540px] object-contain object-bottom block select-none mask-fade-sides-soft-bottom cutout-shadow-deep"
                  loading="eager"
                  decoding="async"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
