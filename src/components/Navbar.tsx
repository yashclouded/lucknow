import { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  activeAct: string;
  scrollProgress: number;
  savedCount: number;
  onJump: (id: string) => void;
  onOpenTrailDrawer: () => void;
}

const CHAPTERS = [
  { id: 'act-1', label: 'Arrival', numeral: 'I' },
  { id: 'act-2', label: 'Soul', numeral: 'II' },
  { id: 'act-3', label: 'Stone', numeral: 'III' },
  { id: 'act-4', label: 'Taste', numeral: 'IV' },
  { id: 'act-5', label: 'Craft', numeral: 'V' },
  { id: 'act-6', label: 'Atlas', numeral: 'VI' },
];

export function Navbar({
  activeAct,
  scrollProgress,
  savedCount,
  onJump,
  onOpenTrailDrawer,
}: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLink = (id: string) => {
    setMenuOpen(false);
    onJump(id);
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 pointer-events-none px-5 sm:px-10 pt-5">
        <div className="mx-auto max-w-[1440px] flex items-center justify-between gap-4">
          {/* Minimal Luxury Brand Mark */}
          <button
            type="button"
            onClick={() => handleLink('act-1')}
            className="pointer-events-auto flex items-center gap-3 rounded-full border border-white/15 bg-[#12100E]/65 backdrop-blur-md px-4 py-1.5 text-[#F3ECE0] transition-colors hover:border-[#C99D4E]/70 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C99D4E]"
            aria-label="Return to top of Lucknow experience"
          >
            <span className="font-urdu text-sm leading-none text-[#C99D4E] pt-0.5">لکھنؤ</span>
            <span className="h-3 w-px bg-[#F3ECE0]/20" aria-hidden="true" />
            <span className="font-sans-clean text-[11px] font-medium tracking-[0.28em] uppercase">
              Lucknow
            </span>
          </button>

          {/* Quiet Editorial Chapter Strip */}
          <nav
            aria-label="Chapters"
            className="pointer-events-auto hidden lg:flex items-center gap-1 rounded-full border border-white/15 bg-[#12100E]/65 backdrop-blur-md p-1"
          >
            {CHAPTERS.map((ch) => {
              const isActive = activeAct === ch.id;
              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => handleLink(ch.id)}
                  className={`rounded-full px-3.5 py-1 text-[11px] tracking-[0.18em] uppercase transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C99D4E] ${
                    isActive
                      ? 'bg-[#F3ECE0] text-[#12100E] font-semibold'
                      : 'text-[#F3ECE0]/70 hover:text-[#F3ECE0]'
                  }`}
                >
                  <span className="font-editorial italic lowercase mr-1 opacity-60">{ch.numeral}.</span>
                  {ch.label}
                </button>
              );
            })}
          </nav>

          {/* Minimal Walk Trigger & Mobile Menu */}
          <div className="pointer-events-auto flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenTrailDrawer}
              className="flex items-center gap-2 rounded-full border border-white/15 bg-[#12100E]/65 backdrop-blur-md px-4 py-1.5 text-[11px] tracking-[0.2em] uppercase text-[#F3ECE0] transition-colors hover:border-[#C99D4E] hover:text-[#E3BA70] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C99D4E]"
              aria-label={`Open saved Lucknow walk (${savedCount} stops saved)`}
            >
              <span>Walk</span>
              <span className="text-[#C99D4E] font-semibold">{savedCount}</span>
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              className="lg:hidden flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-[#12100E]/70 backdrop-blur-md text-[#F3ECE0] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C99D4E]"
              aria-label={menuOpen ? 'Close chapters menu' : 'Open chapters menu'}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X className="h-3.5 w-3.5" /> : <Menu className="h-3.5 w-3.5" />}
            </button>
          </div>
        </div>

        {/* Hairline Scroll Progress */}
        <div className="mx-auto max-w-[1440px] mt-2.5">
          <div className="h-px w-full bg-white/10 overflow-hidden">
            <div
              className="h-full bg-[#C99D4E]/80 transition-[width] duration-75"
              style={{ width: `${Math.min(100, Math.max(0, scrollProgress * 100))}%` }}
            />
          </div>
        </div>
      </header>

      {/* Mobile Menu Drawer */}
      {menuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Chapters of Lucknow"
          className="fixed inset-0 z-40 bg-[#11100E]/96 backdrop-blur-xl flex flex-col justify-between p-7 pt-24 pb-10 text-[#F3ECE0] lg:hidden"
        >
          <ul className="space-y-3">
            {[...CHAPTERS, { id: 'act-7', label: 'Farewell', numeral: 'VII' }].map((ch) => (
              <li key={ch.id}>
                <button
                  type="button"
                  onClick={() => handleLink(ch.id)}
                  className="w-full flex items-baseline justify-between border-b border-[#F3ECE0]/10 py-3.5 text-left transition-colors hover:text-[#C99D4E]"
                >
                  <span className="font-editorial text-3xl italic">
                    <span className="text-sm not-italic text-[#C99D4E] mr-3">{ch.numeral}.</span>
                    {ch.label}
                  </span>
                  <span className="text-[11px] uppercase tracking-[0.22em] opacity-45">Enter</span>
                </button>
              </li>
            ))}
          </ul>

          <div className="border-t border-[#F3ECE0]/12 pt-4 flex items-center justify-between text-xs text-[#F3ECE0]/55">
            <span>26.8467° N · 80.9462° E</span>
            <span className="font-urdu text-base text-[#C99D4E]">لکھنؤ</span>
          </div>
        </div>
      )}
    </>
  );
}
