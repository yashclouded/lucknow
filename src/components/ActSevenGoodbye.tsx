import { ArrowUp, Compass } from 'lucide-react';

interface ActSevenGoodbyeProps {
  savedCount: number;
  onOpenWalk: () => void;
  onBackToTop: () => void;
}

export function ActSevenGoodbye({
  savedCount,
  onOpenWalk,
  onBackToTop,
}: ActSevenGoodbyeProps) {
  return (
    <footer
      id="act-7"
      aria-label="Act VII: The Goodbye"
      className="relative bg-[#0D0B0A] text-[#F3ECE0] overflow-hidden pt-28 pb-16 md:pt-44 md:pb-20 px-5 sm:px-10"
    >
      {/* Subtle warm dusk horizon aligned behind Qaiserbagh dome */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 72% 46%, rgba(226,174,108,0.16) 0%, rgba(120,66,42,0.08) 28%, rgba(13,11,10,0) 60%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end pb-20 border-b border-[#F3ECE0]/12">
          {/* Left: Emotional Farewell */}
          <div className="lg:col-span-7">
            <p className="text-xs uppercase tracking-[0.28em] text-[#E3BA70] mb-4">
              Act VII · Farewell
            </p>
            <p className="font-urdu text-3xl sm:text-4xl text-[#C99D4E] mb-3">
              خدا حافظ، پھر آئیے گا
            </p>
            <h2 className="font-editorial text-[clamp(2.8rem,6.5vw,5.8rem)] leading-[0.94] font-medium mb-6">
              Khuda Hafiz, <br />
              <span className="italic text-[#E3BA70]">phir aaiyega.</span>
            </h2>
            <p className="text-base sm:text-lg text-[#F3ECE0]/75 max-w-md leading-relaxed mb-9">
              Come walk Lucknow slowly — from dawn kulhad in Lalbagh to dusk under the arches of Husainabad.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onOpenWalk}
                className="inline-flex items-center gap-3 rounded-full bg-[#C99D4E] text-[#12100D] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] transition-colors hover:bg-[#E3BA70] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E3BA70]"
              >
                <Compass className="h-4 w-4" aria-hidden="true" />
                <span>Open My Lucknow Walk ({savedCount})</span>
              </button>

              <button
                type="button"
                onClick={onBackToTop}
                className="inline-flex items-center gap-2.5 rounded-full border border-[#F3ECE0]/25 px-6 py-3.5 text-xs uppercase tracking-[0.18em] text-[#F3ECE0] transition-colors hover:border-[#E3BA70] hover:text-[#E3BA70] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E3BA70]"
              >
                <ArrowUp className="h-4 w-4" aria-hidden="true" />
                <span>Return to the Arch</span>
              </button>
            </div>
          </div>

          {/* Right: Sunset Silhouette Cutout (10-qaiserbagh-sunset.png) with soft edge dissolution */}
          <div className="lg:col-span-5 relative flex justify-center lg:justify-end">
            <img
              src="./assets/10-qaiserbagh-sunset.png"
              width={1080}
              height={1350}
              alt="Dusk silhouette of Qaiserbagh mausoleum dome against fading Lucknow light"
              className="w-full max-w-[440px] h-auto select-none mask-fade-sides-bottom cutout-shadow-deep"
              loading="eager"
              decoding="async"
            />
          </div>
        </div>

        {/* Colophon */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#F3ECE0]/50">
          <p>
            Lucknow · Uttar Pradesh, India · 26.8467° N, 80.9462° E · On the Gomti River
          </p>
          <p className="font-hindi text-sm text-[#C99D4E]/80">
            मुस्कुराइए, आप लखनऊ में हैं
          </p>
        </div>
      </div>
    </footer>
  );
}
