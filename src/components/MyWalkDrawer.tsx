import { useState } from 'react';
import { Check, Copy, Trash2, X } from 'lucide-react';
import { ATLAS_STOPS } from '../data/lucknowData';

interface MyWalkDrawerProps {
  open: boolean;
  savedStopIds: string[];
  onClose: () => void;
  onRemoveStop: (id: string) => void;
  onLoadOneDayPreset: () => void;
}

export function MyWalkDrawer({
  open,
  savedStopIds,
  onClose,
  onRemoveStop,
  onLoadOneDayPreset,
}: MyWalkDrawerProps) {
  const [copied, setCopied] = useState(false);

  if (!open) return null;

  const stops = savedStopIds
    .map((id) => ATLAS_STOPS.find((s) => s.id === id))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  const handleCopy = async () => {
    if (stops.length === 0) return;
    const text = [
      'MY LUCKNOW WALK (26.8467° N, 80.9462° E)',
      '----------------------------------------',
      ...stops.map((s, idx) => `${idx + 1}. [${s.timeSlot}] ${s.name} — ${s.quarter}\n   ${s.fact}`),
    ].join('\n');

    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="My Lucknow Walk Itinerary"
      className="fixed inset-0 z-50 flex justify-end bg-black/65 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md h-full bg-[#15120F] text-[#F3ECE0] border-l border-[#F3ECE0]/15 flex flex-col justify-between p-6 sm:p-8 overflow-y-auto"
      >
        <div>
          <div className="flex items-center justify-between border-b border-[#F3ECE0]/14 pb-4 mb-6">
            <div>
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#C99D4E]">
                Curated Field Notebook
              </p>
              <h3 className="font-editorial text-3xl font-semibold mt-0.5">
                My Lucknow Walk
              </h3>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close saved walk drawer"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#F3ECE0]/20 hover:border-[#C99D4E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C99D4E]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {stops.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[#F3ECE0]/20 p-6 text-center space-y-4">
              <p className="font-editorial italic text-2xl text-[#C99D4E]">
                No stops pinned yet.
              </p>
              <p className="text-sm text-[#F3ECE0]/70 leading-relaxed">
                Explore the Interactive Atlas in Act VI to build your own path, or load the curated dawn-to-midnight walk below.
              </p>
              <button
                type="button"
                onClick={onLoadOneDayPreset}
                className="rounded-full bg-[#C99D4E] text-[#12100D] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] hover:bg-[#E3BA70]"
              >
                Load One-Day Lucknow Walk
              </button>
            </div>
          ) : (
            <ul className="space-y-3">
              {stops.map((stop, idx) => (
                <li
                  key={stop.id}
                  className="rounded-xl border border-[#F3ECE0]/12 bg-[#1D1814] p-4 flex items-start justify-between gap-3"
                >
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.2em] text-[#C99D4E]">
                      0{idx + 1} · {stop.timeSlot} · {stop.quarter}
                    </p>
                    <p className="font-editorial text-xl font-medium mt-1">{stop.name}</p>
                    <p className="text-xs text-[#F3ECE0]/65 mt-1">{stop.distanceNote}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onRemoveStop(stop.id)}
                    aria-label={`Remove ${stop.name} from walk`}
                    className="text-[#F3ECE0]/45 hover:text-[#E06D53] p-1.5 transition-colors"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {stops.length > 0 && (
          <div className="pt-6 mt-6 border-t border-[#F3ECE0]/14 space-y-3">
            <button
              type="button"
              onClick={handleCopy}
              className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#C99D4E] text-[#12100D] px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] hover:bg-[#E3BA70]"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4" aria-hidden="true" />
                  <span>Copied Walk Itinerary</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" aria-hidden="true" />
                  <span>Copy Walk Itinerary</span>
                </>
              )}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
