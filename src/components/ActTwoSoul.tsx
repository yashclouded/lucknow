import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { TEHZEEB_LEXICON } from '../data/lucknowData';

gsap.registerPlugin(ScrollTrigger);

const SCRUB_WORDS =
  'Along the Gomti sits a city that refused to hurry — where stone became tehzeeb.'.split(
    ' '
  );

export function ActTwoSoul() {
  const sectionRef = useRef<HTMLElement>(null);
  const towerRef = useRef<HTMLDivElement>(null);
  const archFrameRef = useRef<HTMLDivElement>(null);
  const [activePillar, setActivePillar] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        towerRef.current,
        { y: 110, rotate: 0.6 },
        {
          y: -100,
          rotate: -0.6,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.7,
          },
        }
      );

      gsap.fromTo(
        archFrameRef.current,
        { scale: 0.94, y: 30 },
        {
          scale: 1.02,
          y: -16,
          ease: 'none',
          scrollTrigger: {
            trigger: archFrameRef.current,
            start: 'top 90%',
            end: 'bottom 20%',
            scrub: 0.8,
          },
        }
      );

      gsap.fromTo(
        '.soul-scrub-word',
        { opacity: 0.2 },
        {
          opacity: 1,
          stagger: 0.05,
          ease: 'none',
          scrollTrigger: {
            trigger: '.soul-essay-block',
            start: 'top 84%',
            end: 'bottom 45%',
            scrub: 0.5,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const currentPillar = TEHZEEB_LEXICON[activePillar];

  return (
    <section
      id="act-2"
      ref={sectionRef}
      aria-label="Act II: The City Has a Soul"
      className="relative bg-[#F3ECE0] text-[#181410] pt-24 pb-28 md:pt-36 md:pb-40"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #181410 1px, transparent 1px), linear-gradient(to bottom, #181410 1px, transparent 1px)',
          backgroundSize: '96px 96px',
        }}
      />

      <div
        ref={towerRef}
        className="pointer-events-none hidden lg:block absolute top-28 right-[1.5%] xl:right-[3%] w-[210px] xl:w-[250px] z-20"
      >
        <img
          src="./assets/1-clock-tower.png"
          width={1080}
          height={1350}
          alt="Hussainabad Clock Tower cutout rising beside the text"
          className="w-full h-auto mask-fade-bottom cutout-shadow-soft select-none"
          loading="eager"
          decoding="async"
        />
        <p className="-mt-3 text-center text-[10px] uppercase tracking-[0.22em] text-[#675B4E]">
          Ghantaghar · 1881
        </p>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-10 lg:pr-64 xl:pr-72">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#181410]/15 pb-5 mb-14 md:mb-18">
          <span className="text-xs uppercase tracking-[0.24em] text-[#A74936] font-semibold">
            Act II · Soul
          </span>
          <span className="font-hindi text-xs text-[#675B4E]">गंगा-जमुनी तहज़ीब</span>
        </div>

        <div className="max-w-4xl mb-14 md:mb-18">
          <h2 className="font-editorial text-[clamp(2.4rem,5.2vw,4.8rem)] leading-[1.03] tracking-[-0.02em] text-[#181410]">
            Where{' '}
            <span
              aria-hidden="true"
              className="inline-block align-middle mx-1.5 h-[0.7em] w-[1.4em] rounded-full bg-cover bg-center border border-[#181410]/20"
              style={{ backgroundImage: 'url(./assets/9-misty-arch.png)' }}
            />{' '}
            stone <span className="italic text-[#A74936]">bows</span> to leisure, and{' '}
            <span
              aria-hidden="true"
              className="inline-block align-middle mx-1.5 h-[0.7em] w-[1.4em] rounded-full bg-cover bg-center border border-[#181410]/20"
              style={{ backgroundImage: 'url(./assets/4-royal-feast.png)', backgroundColor: '#EAE0CE' }}
            />{' '}
            grace speaks softly.
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 relative">
            <div ref={archFrameRef} className="relative mx-auto max-w-md lg:max-w-none">
              <div className="awadhi-arch-clip overflow-hidden bg-[#D9CBB7] aspect-[4/5] shadow-[0_24px_48px_rgba(24,18,12,0.14)]">
                <img
                  src="./assets/9-misty-arch.png"
                  width={1080}
                  height={1350}
                  alt="Warm terracotta scalloped arch framing Bara Imambara in morning mist"
                  className="w-full h-full object-cover"
                  loading="eager"
                  decoding="async"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <p className="soul-essay-block font-editorial text-[clamp(1.6rem,2.7vw,2.45rem)] leading-[1.35] text-[#181410]">
              {SCRUB_WORDS.map((word, idx) => (
                <span key={`${word}-${idx}`} className="soul-scrub-word inline-block mr-[0.26em]">
                  {word}
                </span>
              ))}
            </p>

            {/* Minimal Hairline Tehzeeb Index (no heavy box) */}
            <div className="mt-14 border-t border-[#181410]/15 pt-8">
              <div className="flex flex-wrap gap-2.5 mb-8" role="tablist" aria-label="Pillars of Tehzeeb">
                {TEHZEEB_LEXICON.map((item, idx) => {
                  const selected = idx === activePillar;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setActivePillar(idx)}
                      className={`flex items-center gap-3 rounded-full border px-5 py-2 text-xs uppercase tracking-[0.16em] transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A74936] ${
                        selected
                          ? 'border-[#181410] bg-[#181410] text-[#F3ECE0] font-semibold'
                          : 'border-[#181410]/20 text-[#181410] hover:border-[#A74936]'
                      }`}
                    >
                      <span>{item.word}</span>
                      <span className={`font-urdu text-sm ${selected ? 'text-[#E3BA70]' : 'text-[#A74936]'}`}>
                        {item.urdu}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div role="tabpanel" className="border-l-2 border-[#A74936] pl-5 py-1">
                <div className="flex items-baseline gap-3 mb-1.5">
                  <h3 className="font-editorial text-2xl sm:text-3xl italic text-[#181410]">
                    {currentPillar.word}
                  </h3>
                  <span className="text-[11px] uppercase tracking-[0.2em] text-[#A74936]">
                    {currentPillar.meaning}
                  </span>
                </div>
                <p className="text-sm sm:text-base text-[#352C24] leading-relaxed max-w-lg">
                  {currentPillar.essay}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
