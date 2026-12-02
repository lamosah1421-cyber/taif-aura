import React from 'react';

export interface JourneyStop {
  id: string;
  number: string;
  label: string;
  scrollFraction: number;
}

export const JOURNEY_STOPS: JourneyStop[] = [
  { id: 'about', number: '01', label: 'عن الطائف أورا', scrollFraction: 0.14 },
  { id: 'vision', number: '02', label: 'رؤيتنا', scrollFraction: 0.27 },
  { id: 'districts', number: '03', label: 'المناطق ١–٤', scrollFraction: 0.41 },
  { id: 'districts-2', number: '04', label: 'المناطق ٥–٨', scrollFraction: 0.54 },
  { id: 'districts-3', number: '05', label: 'المناطق ٩–١١', scrollFraction: 0.67 },
  { id: 'wristband', number: '06', label: 'السوار الذكي', scrollFraction: 0.79 },
  { id: 'faq', number: '07', label: 'الأسئلة الشائعة', scrollFraction: 0.89 },
  { id: 'contact', number: '08', label: 'تواصل معنا', scrollFraction: 0.97 },
];

interface RideProgressIndicatorProps {
  visible: boolean;
  journeyProgress: number;
  activeStopId: string;
  onSelectStop: (scrollFraction: number) => void;
}

/**
 * Journey line: a thin neon track on the right edge. Each chapter is a point
 * placed where it sits in the ride, a glowing traveler marks where you are,
 * and only the current stop shows its number and name — no boxes.
 */
export const RideProgressIndicator: React.FC<RideProgressIndicatorProps> = ({
  visible,
  journeyProgress,
  activeStopId,
  onSelectStop,
}) => {
  const progress = Math.min(1, Math.max(0, journeyProgress));

  return (
    <aside
      aria-label="مؤشر مراحل الرحلة"
      className={`fixed right-6 sm:right-9 top-1/2 -translate-y-1/2 z-40 hidden md:block h-[62vh] w-6 transition-all duration-500 ${
        visible
          ? 'opacity-100 translate-x-0 pointer-events-auto'
          : 'opacity-0 translate-x-8 pointer-events-none'
      }`}
    >
      {/* Track */}
      <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-px bg-[#B79CFF]/25" />
      {/* Travelled part */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-px bg-gradient-to-b from-[#B79CFF] via-[#7C4DFF] to-[#D17BFF]"
        style={{ height: `${(progress * 100).toFixed(2)}%`, boxShadow: '0 0 10px #D17BFF' }}
      />
      {/* Traveler */}
      <div
        aria-hidden="true"
        className="absolute left-1/2 w-2.5 h-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#F3EEFF]"
        style={{
          top: `${(progress * 100).toFixed(2)}%`,
          boxShadow: '0 0 10px #F3EEFF, 0 0 22px #D17BFF, 0 0 40px #7C4DFF',
        }}
      />

      {JOURNEY_STOPS.map((stop) => {
        const isActive = activeStopId === stop.id;
        const passed = progress >= stop.scrollFraction - 0.005;
        return (
          <button
            key={stop.id}
            type="button"
            onClick={() => onSelectStop(stop.scrollFraction)}
            aria-label={`${stop.number} - ${stop.label}`}
            aria-current={isActive ? 'step' : undefined}
            className="group absolute left-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-6 flex items-center justify-center cursor-pointer"
            style={{ top: `${(stop.scrollFraction * 100).toFixed(2)}%` }}
          >
            <span
              className={`block rounded-full transition-all duration-300 ${
                isActive
                  ? 'w-0 h-0'
                  : passed
                    ? 'w-1.5 h-1.5 bg-[#D17BFF] shadow-[0_0_8px_#D17BFF]'
                    : 'w-1.5 h-1.5 bg-[#B79CFF]/50 group-hover:bg-[#F3EEFF]'
              }`}
            />

            {/* Stop label sits to the left of the line (toward the page), as plain glowing text */}
            <span
              className={`pointer-events-none absolute right-8 flex items-baseline gap-2 whitespace-nowrap transition-all duration-300 editorial-text ${
                isActive
                  ? 'opacity-100 translate-x-0'
                  : 'opacity-0 translate-x-1 group-hover:opacity-80 group-hover:translate-x-0'
              }`}
            >
              <span
                dir="ltr"
                className="font-en text-[11px] font-bold tracking-[0.2em] text-[#D17BFF] tabular-nums"
              >
                {stop.number}
              </span>
              <span className="text-xs text-[#F3EEFF]">{stop.label}</span>
            </span>
          </button>
        );
      })}
    </aside>
  );
};
