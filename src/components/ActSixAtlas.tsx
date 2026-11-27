import { useMemo, useState } from 'react';
import { Bookmark, Check, MapPin, Navigation } from 'lucide-react';
import { ATLAS_STOPS, AtlasStop } from '../data/lucknowData';

type TrailFilter = 'all' | 'heritage' | 'food' | 'oneday';

interface ActSixAtlasProps {
  savedStopIds: string[];
  onToggleSaveStop: (id: string) => void;
}

const TRAIL_META: Record<
  TrailFilter,
  { label: string; subtitle: string; orderIds?: string[] }
> = {
  all: {
    label: 'All Quarters',
    subtitle: 'Ten anchors from Cis-Gomti Husainabad to Constantia',
  },
  heritage: {
    label: 'Heritage Spine',
    subtitle: 'Imambaras, Rumi gate, Residency & Claude Martin’s Constantia',
    orderIds: [
      'chota-imambara',
      'clock-tower-map',
      'rumi-bara',
      'residency-map',
      'qaiserbagh-tomb-map',
      'hazratganj-map',
      'la-martiniere-map',
    ],
  },
  food: {
    label: 'Food Trail',
    subtitle: 'Lalbagh dawn chai → Akbari Gate → Hazratganj → Aminabad night',
    orderIds: ['sharma-lalbagh-map', 'hazratganj-map', 'aminabad-map', 'chowk-akbari'],
  },
  oneday: {
    label: 'One Day in Lucknow',
    subtitle: '07:30 AM to 10:00 PM · Dawn kulhad to Aminabad kulfi',
    orderIds: [
      'sharma-lalbagh-map',
      'chota-imambara',
      'clock-tower-map',
      'rumi-bara',
      'chowk-akbari',
      'qaiserbagh-tomb-map',
      'hazratganj-map',
      'aminabad-map',
    ],
  },
};

export function ActSixAtlas({ savedStopIds, onToggleSaveStop }: ActSixAtlasProps) {
  const [trail, setTrail] = useState<TrailFilter>('oneday');
  const [selectedStopId, setSelectedStopId] = useState<string>('rumi-bara');

  const visibleStops = useMemo(() => {
    if (trail === 'all') return ATLAS_STOPS;
    return ATLAS_STOPS.filter((s) => s.trails.includes(trail));
  }, [trail]);

  const orderedRoutePoints = useMemo(() => {
    const order = TRAIL_META[trail].orderIds;
    if (!order) return [];
    return order
      .map((id) => ATLAS_STOPS.find((s) => s.id === id))
      .filter((s): s is AtlasStop => Boolean(s));
  }, [trail]);

  const polylinePoints = orderedRoutePoints.map((s) => `${s.x},${s.y}`).join(' ');

  const activeStop =
    ATLAS_STOPS.find((s) => s.id === selectedStopId) ?? visibleStops[0] ?? ATLAS_STOPS[0];

  const isSaved = savedStopIds.includes(activeStop.id);

  const handleTrailChange = (nextTrail: TrailFilter) => {
    setTrail(nextTrail);
    const matching =
      nextTrail === 'all'
        ? ATLAS_STOPS
        : ATLAS_STOPS.filter((s) => s.trails.includes(nextTrail));
    if (matching.length > 0 && !matching.some((s) => s.id === selectedStopId)) {
      setSelectedStopId(matching[0].id);
    }
  };

  return (
    <section
      id="act-6"
      aria-label="Act VI: Get Lost in the City"
      className="relative bg-[#F3ECE0] text-[#181410] py-28 md:py-40 px-5 sm:px-10 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl">
        {/* Chapter Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#181410]/15 pb-5 mb-12">
          <div className="flex items-center gap-3 text-xs uppercase tracking-[0.26em] text-[#A74936] font-semibold">
            <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Act VI · Get Lost in the City</span>
          </div>
          <span className="text-xs uppercase tracking-[0.18em] text-[#675B4E]">
            Cis-Gomti Historic Core · Illustrated Cartography
          </span>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div className="max-w-3xl">
            <h2 className="font-editorial text-[clamp(2.4rem,5vw,4.5rem)] leading-[0.98] font-medium">
              Five old quarters along one <span className="italic text-[#A74936]">bending river.</span>
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#4A3F34] max-w-xl leading-relaxed">
              Every distance fits inside a single unhurried walk — 2 km from Aminabad to Qaiserbagh, 6 km from Hazratganj to Husainabad.
            </p>
          </div>

          {/* Trail Filter Tabs */}
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Curated city trails">
            {(Object.keys(TRAIL_META) as TrailFilter[]).map((key) => {
              const active = trail === key;
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleTrailChange(key)}
                  className={`rounded-full border px-4 py-2 text-xs uppercase tracking-[0.14em] transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A74936] ${
                    active
                      ? 'border-[#181410] bg-[#181410] text-[#F3ECE0] font-semibold'
                      : 'border-[#181410]/20 text-[#181410] hover:border-[#A74936]'
                  }`}
                >
                  {TRAIL_META[key].label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Golden-Hour Hazratganj Promenade Panorama (2 copy.png feathered into dark espresso) */}
        <div className="relative mb-12 rounded-3xl overflow-hidden bg-[#17120E] text-[#F3ECE0] border border-[#181410]/15 min-h-[290px] sm:min-h-[340px] flex items-center">
          <div className="absolute inset-y-0 left-0 w-full lg:w-[82%] pointer-events-none">
            <img
              src="./assets/2-hazratganj-ganjing.png"
              width={1280}
              height={720}
              alt="Golden-hour stroll along Hazratganj colonnades with chikankari shops and street cafes"
              className="w-full h-full object-cover object-left mask-fade-right-wide select-none opacity-85 lg:opacity-95"
              loading="eager"
              decoding="async"
            />
          </div>
          <div
            aria-hidden="true"
            className="lg:hidden absolute inset-0 bg-gradient-to-t from-[#17120E] via-[#17120E]/75 to-[#17120E]/30"
          />
          <div className="relative z-10 w-full grid grid-cols-1 lg:grid-cols-12 p-7 sm:p-10">
            <div className="lg:col-start-8 lg:col-span-5 space-y-3">
              <p className="text-[11px] uppercase tracking-[0.24em] text-[#E3BA70]">
                Ganjing · Golden Hour on MG Marg
              </p>
              <h3 className="font-editorial text-3xl sm:text-4xl italic font-medium leading-tight">
                To stroll without an errand is a Lucknow verb.
              </h3>
              <p className="text-sm text-[#F3ECE0]/80 leading-relaxed">
                Dusk beneath Hazratganj’s white colonnades — bookshops, chikankari houses, and unhurried evening air.
              </p>
            </div>
          </div>
        </div>

        {/* Interactive Cartography Stage + Field Note Dossier */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Illustrated SVG Map */}
          <div className="lg:col-span-7 relative rounded-3xl border border-[#181410]/15 bg-[#EAE0CE] p-4 sm:p-6 shadow-[0_24px_60px_rgba(24,18,12,0.08)] flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.18em] text-[#675B4E] mb-3 px-1">
              <span>{TRAIL_META[trail].subtitle}</span>
              <span className="hidden sm:inline">N ↑ · Cis-Gomti</span>
            </div>

            <div className="relative w-full overflow-hidden rounded-2xl bg-[#F6F0E6] border border-[#181410]/10">
              <svg
                viewBox="0 0 1000 600"
                className="w-full h-auto block select-none"
                role="img"
                aria-label="Illustrated map of historic Lucknow showing the Gomti River and five heritage quarters"
              >
                {/* Cartographic grid lines */}
                <defs>
                  <pattern id="atlasGrid" width="80" height="80" patternUnits="userSpaceOnUse">
                    <path
                      d="M 80 0 L 0 0 0 80"
                      fill="none"
                      stroke="#181410"
                      strokeOpacity="0.05"
                      strokeWidth="1"
                    />
                  </pattern>
                </defs>
                <rect width="1000" height="600" fill="url(#atlasGrid)" />

                {/* Gomti River meandering along north and east edge */}
                <path
                  d="M -20 96 C 140 72, 260 135, 395 112 C 520 90, 585 162, 685 190 C 785 218, 880 285, 1020 390"
                  fill="none"
                  stroke="#92B2AC"
                  strokeWidth="36"
                  strokeLinecap="round"
                  opacity="0.45"
                />
                <path
                  d="M -20 96 C 140 72, 260 135, 395 112 C 520 90, 585 162, 685 190 C 785 218, 880 285, 1020 390"
                  fill="none"
                  stroke="#5F8680"
                  strokeWidth="2.5"
                  strokeDasharray="10 8"
                  opacity="0.7"
                />
                <text
                  x="480"
                  y="98"
                  fill="#446963"
                  fontSize="13"
                  letterSpacing="6"
                  fontFamily="Syne, sans-serif"
                  fontWeight="700"
                >
                  GOMTI RIVER · گومتی
                </text>

                {/* Neighborhood Region Labels */}
                <text x="90" y="138" fill="#181410" opacity="0.22" fontSize="16" fontFamily="Syne" fontWeight="700" letterSpacing="3">
                  HUSAINABAD
                </text>
                <text x="155" y="408" fill="#181410" opacity="0.22" fontSize="16" fontFamily="Syne" fontWeight="700" letterSpacing="3">
                  CHOWK
                </text>
                <text x="458" y="218" fill="#181410" opacity="0.22" fontSize="15" fontFamily="Syne" fontWeight="700" letterSpacing="3">
                  QAISERBAGH
                </text>
                <text x="385" y="510" fill="#181410" opacity="0.22" fontSize="15" fontFamily="Syne" fontWeight="700" letterSpacing="3">
                  AMINABAD
                </text>
                <text x="678" y="325" fill="#181410" opacity="0.22" fontSize="15" fontFamily="Syne" fontWeight="700" letterSpacing="3">
                  HAZRATGANJ
                </text>

                {/* Historic street arteries (subtle) */}
                <path
                  d="M 112 184 L 205 256 L 332 188 L 472 254 L 560 325 L 734 365 L 878 470"
                  fill="none"
                  stroke="#181410"
                  strokeOpacity="0.12"
                  strokeWidth="2"
                />
                <path
                  d="M 332 188 L 256 344 L 438 446 L 642 392 L 734 365"
                  fill="none"
                  stroke="#181410"
                  strokeOpacity="0.12"
                  strokeWidth="2"
                />

                {/* Active Route Polyline */}
                {orderedRoutePoints.length > 1 && (
                  <polyline
                    points={polylinePoints}
                    fill="none"
                    stroke="#A74936"
                    strokeWidth="3"
                    strokeDasharray="7 6"
                    strokeLinejoin="round"
                    strokeLinecap="round"
                  />
                )}

                {/* Landmark Interactive Nodes */}
                {ATLAS_STOPS.map((stop) => {
                  const inFilter = visibleStops.some((s) => s.id === stop.id);
                  const isActive = activeStop.id === stop.id;
                  const stopOrderIndex = orderedRoutePoints.findIndex((s) => s.id === stop.id);

                  return (
                    <g
                      key={stop.id}
                      transform={`translate(${stop.x}, ${stop.y})`}
                      onClick={() => setSelectedStopId(stop.id)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setSelectedStopId(stop.id);
                        }
                      }}
                      tabIndex={0}
                      role="button"
                      aria-label={`Select ${stop.name}`}
                      aria-pressed={isActive}
                      className="cursor-pointer focus:outline-none"
                      opacity={inFilter ? 1 : 0.25}
                    >
                      {isActive && (
                        <circle r="24" fill="#A74936" opacity="0.18" />
                      )}
                      <circle
                        r={isActive ? 13 : 9}
                        fill={isActive ? '#A74936' : inFilter ? '#181410' : '#8C7E6E'}
                        stroke="#F6F0E6"
                        strokeWidth="2.5"
                      />
                      {stopOrderIndex >= 0 && (
                        <text
                          y="4"
                          textAnchor="middle"
                          fill="#F3ECE0"
                          fontSize="10"
                          fontWeight="700"
                          fontFamily="Plus Jakarta Sans, sans-serif"
                        >
                          {stopOrderIndex + 1}
                        </text>
                      )}
                      <text
                        y={stop.id === 'clock-tower-map' ? 28 : stop.y < 230 ? -18 : 25}
                        textAnchor="middle"
                        fill="#181410"
                        fontSize="12"
                        fontWeight={isActive ? '700' : '600'}
                        fontFamily="Plus Jakarta Sans, sans-serif"
                      >
                        {stop.id === 'chota-imambara'
                          ? 'Chota Imambara'
                          : stop.id === 'clock-tower-map'
                          ? 'Clock Tower'
                          : stop.id === 'rumi-bara'
                          ? 'Rumi & Bara Imambara'
                          : stop.id === 'qaiserbagh-tomb-map'
                          ? 'Qaiserbagh'
                          : stop.id === 'aminabad-map'
                          ? 'Aminabad · Kulfi'
                          : stop.id === 'sharma-lalbagh-map'
                          ? 'Sharma Ji Chai'
                          : stop.id === 'hazratganj-map'
                          ? 'Hazratganj · Royal Cafe'
                          : stop.id === 'la-martiniere-map'
                          ? 'Constantia'
                          : stop.name.split('·')[0].split('(')[0].trim()}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Quick Tap Pills below map for effortless mobile / keyboard selection */}
            <div className="mt-4 flex flex-wrap gap-1.5">
              {visibleStops.map((stop) => {
                const selected = stop.id === activeStop.id;
                return (
                  <button
                    key={stop.id}
                    type="button"
                    onClick={() => setSelectedStopId(stop.id)}
                    className={`rounded-full px-3 py-1 text-[11px] font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A74936] ${
                      selected
                        ? 'bg-[#A74936] text-[#F3ECE0]'
                        : 'bg-[#F6F0E6]/75 text-[#181410]/80 hover:bg-[#181410] hover:text-[#F3ECE0]'
                    }`}
                  >
                    {stop.name.split('·')[0].trim()}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Active Landmark Field Card */}
          <div className="lg:col-span-5 rounded-3xl border border-[#181410]/15 bg-[#181410] text-[#F3ECE0] p-7 sm:p-9 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between text-xs uppercase tracking-[0.2em] text-[#C99D4E] mb-4">
                <span className="flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  {activeStop.quarter}
                </span>
                <span>{activeStop.timeSlot}</span>
              </div>

              <span className="font-urdu text-2xl text-[#C99D4E] block mb-1">
                {activeStop.urdu}
              </span>

              <h3 className="font-editorial text-3xl sm:text-4xl font-semibold leading-tight mb-2">
                {activeStop.name}
              </h3>

              <p className="text-xs uppercase tracking-[0.18em] text-[#F3ECE0]/55 mb-5">
                {activeStop.distanceNote}
              </p>

              {activeStop.image && (
                <div className="my-5 rounded-2xl bg-[#231E19] border border-[#F3ECE0]/10 p-4 flex items-center justify-center overflow-hidden max-h-[210px]">
                  <img
                    src={activeStop.image}
                    alt={activeStop.name}
                    className="max-h-[175px] w-auto object-contain mask-fade-sides-bottom cutout-shadow-deep"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              )}

              <p className="text-sm sm:text-base text-[#F3ECE0]/82 leading-relaxed mb-5">
                {activeStop.summary}
              </p>

              <div className="rounded-xl border border-[#C99D4E]/25 bg-[#231D18] p-4 text-xs text-[#F3ECE0]/85">
                <span className="uppercase tracking-[0.18em] text-[#C99D4E] block mb-1">
                  Field Detail
                </span>
                {activeStop.fact}
              </div>
            </div>

            <div className="mt-7 pt-5 border-t border-[#F3ECE0]/12 flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => onToggleSaveStop(activeStop.id)}
                className={`w-full inline-flex items-center justify-center gap-2.5 rounded-full px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C99D4E] ${
                  isSaved
                    ? 'bg-[#8DAE8B] text-[#10221B]'
                    : 'bg-[#C99D4E] text-[#12100D] hover:bg-[#E3BA70]'
                }`}
              >
                {isSaved ? (
                  <>
                    <Check className="h-4 w-4" aria-hidden="true" />
                    <span>Saved to My Walk</span>
                  </>
                ) : (
                  <>
                    <Bookmark className="h-4 w-4" aria-hidden="true" />
                    <span>Add Stop to My Walk</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
