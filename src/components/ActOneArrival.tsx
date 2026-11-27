import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface ActOneArrivalProps {
  onEnterCity: () => void;
}

export function ActOneArrival({ onEnterCity }: ActOneArrivalProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const cameraRigRef = useRef<HTMLDivElement>(null);
  const skyPlaneRef = useRef<HTMLDivElement>(null);
  const titlePlaneRef = useRef<HTMLDivElement>(null);
  const archPlaneRef = useRef<HTMLDivElement>(null);
  const veilPlaneRef = useRef<HTMLDivElement>(null);
  const cuePlaneRef = useRef<HTMLButtonElement>(null);

  const archTiltRef = useRef<HTMLDivElement>(null);
  const titleTiltRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Whisper-quiet luxury reveal on initial load
      gsap.fromTo(
        '.hero-luxe-fade',
        { y: 14, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.1, stagger: 0.14, ease: 'power3.out', delay: 0.1 }
      );

      // True 3D spatial walk-through: pinned camera flying forward through the scalloped veranda
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.75,
          anticipatePin: 1,
        },
      });

      // Foreground sandstone pillars & scalloped arch rush toward and past the viewer in 3D space
      tl.to(
        archPlaneRef.current,
        {
          scale: 2.35,
          z: 220,
          yPercent: 6,
          rotateX: 1.8,
          transformOrigin: '51% 42%',
          ease: 'power2.in',
        },
        0
      )
        // Distant Lucknow title advances slower inside the arch opening before yielding to the courtyard
        .to(
          titlePlaneRef.current,
          {
            scale: 1.24,
            yPercent: -6,
            ease: 'power1.out',
          },
          0
        )
        .to(
          titlePlaneRef.current,
          {
            opacity: 0,
            ease: 'power1.in',
          },
          0.32
        )
        // Sky plane gently brightens toward pale morning limestone daylight
        .to(
          skyPlaneRef.current,
          {
            scale: 1.08,
            ease: 'none',
          },
          0
        )
        // Scroll cue whispers away immediately on first scroll
        .to(
          cuePlaneRef.current,
          {
            opacity: 0,
            y: 12,
            ease: 'power2.out',
          },
          0
        )
        // Seamless sunlit ivory crossfade right as the viewer passes between the columns
        .to(
          veilPlaneRef.current,
          {
            opacity: 1,
            ease: 'power1.inOut',
          },
          0.4
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (window.innerWidth < 768) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;

    gsap.to(archTiltRef.current, {
      x: nx * 16,
      y: ny * 10,
      rotateY: nx * 1.8,
      rotateX: -ny * 1.4,
      duration: 1.0,
      ease: 'power2.out',
      overwrite: 'auto',
    });

    gsap.to(titleTiltRef.current, {
      x: nx * -8,
      y: ny * -6,
      duration: 1.0,
      ease: 'power2.out',
      overwrite: 'auto',
    });
  };

  return (
    <section
      id="act-1"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      aria-label="Act I: Arriving in Lucknow"
      className="relative h-[100svh] min-h-[640px] w-full overflow-hidden bg-[#ECE6DA] text-[#181410]"
      style={{ perspective: '1200px' }}
    >
      <div
        ref={cameraRigRef}
        className="relative w-full h-full"
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* Z-PLANE 0: Natural, clean sunlit morning atmosphere matching real limestone photography */}
        <div
          ref={skyPlaneRef}
          className="pointer-events-none absolute inset-0 z-0 will-change-transform"
          style={{
            background:
              'linear-gradient(180deg, #CFD6DC 0%, #E1E3E2 34%, #EDE8DE 70%, #F3ECE0 100%)',
          }}
        >
          {/* Whisper-soft natural morning sun mist in the distant sky */}
          <div
            className="absolute left-1/2 top-[44%] -translate-x-1/2 -translate-y-1/2 h-[420px] w-[560px] rounded-full opacity-75 blur-3xl"
            style={{
              background:
                'radial-gradient(ellipse at center, rgba(255,252,245,0.95) 0%, rgba(246,238,224,0.4) 55%, rgba(236,230,218,0) 80%)',
            }}
          />
        </div>

        {/* Z-PLANE 1: Ultra-minimal Monumental Title suspended inside the scalloped arch opening */}
        <div
          ref={titlePlaneRef}
          className="pointer-events-none absolute inset-x-0 top-[30%] md:top-[25%] z-10 flex flex-col items-center text-center px-6 select-none will-change-transform"
        >
          <div ref={titleTiltRef} className="flex flex-col items-center md:pl-[1.5%]">
            <span className="hero-luxe-fade font-urdu text-xl sm:text-2xl md:text-[1.75rem] text-[#5B4B3A] mb-1">
              لکھنؤ
            </span>
            <h1 className="hero-luxe-fade font-editorial font-normal text-[clamp(2.4rem,5.4vw,5.2rem)] leading-[0.95] tracking-[0.22em] uppercase text-[#191511]">
              Lucknow
            </h1>
            <p className="hero-luxe-fade mt-4 font-editorial italic text-base sm:text-lg md:text-xl text-[#4B3F33] tracking-[0.02em]">
              Some cities are visited. Some are felt.
            </p>
          </div>
        </div>

        {/* Z-PLANE 2: Foreground 3D Sandstone Veranda Portal */}
        <div
          ref={archPlaneRef}
          className="pointer-events-none absolute inset-0 z-20 will-change-transform"
          style={{ transformStyle: 'preserve-3d' }}
        >
          <div ref={archTiltRef} className="w-full h-full flex items-end justify-center">
            {/* Desktop Widescreen 16:9 Architectural Veranda (3 copy.png) */}
            <img
              src="./assets/3-hero-wide.png"
              width={1280}
              height={720}
              alt="Sunlit scalloped sandstone veranda framing Bara Imambara and Asafi Mosque across Lucknow gardens"
              className="hidden md:block w-full h-full object-cover object-[50%_20%] select-none brightness-[0.99] contrast-[1.02]"
              loading="eager"
              decoding="sync"
            />

            {/* Mobile Full-Height Cropped Scalloped Arch (3.png) */}
            <img
              src="./assets/3-asafi-arch.png"
              width={1080}
              height={1350}
              alt="Looking through a scalloped sandstone Awadhi arch over the Asafi courtyard"
              className="md:hidden w-full h-full object-cover object-[50%_18%] select-none"
              loading="eager"
              decoding="sync"
            />
          </div>

          {/* Whisper-light edge darkening strictly under bottom scroll cue */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/45 via-black/15 to-transparent"
          />
        </div>

        {/* Z-PLANE 3: Minimal Scroll Prompt anchored quietly over center balustrade */}
        <button
          ref={cuePlaneRef}
          type="button"
          onClick={onEnterCity}
          aria-label="Enter Lucknow"
          className="hero-luxe-fade absolute bottom-7 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-2.5 text-[#F7F3EA] group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C99D4E]"
        >
          <span className="text-[10px] uppercase tracking-[0.34em] font-medium opacity-90 group-hover:text-[#E3BA70] transition-colors">
            Scroll to Enter
          </span>
          <span className="block h-6 w-px bg-[#F7F3EA]/70 group-hover:h-8 group-hover:bg-[#E3BA70] transition-all duration-300" />
        </button>

        {/* Z-PLANE 4: Seamless Parchment Veil dissolving straight into Act II */}
        <div
          ref={veilPlaneRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-40 bg-[#F3ECE0] opacity-0"
        />
      </div>
    </section>
  );
}
