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

export const RideProgressIndicator: React.FC<RideProgressIndicatorProps> = ({
  visible,
  journeyProgress,
  activeStopId,
  onSelectStop,
}) => {
  return (
    <aside
      aria-label="مؤشر مراحل الرحلة"
      className={`fixed right-4 sm:right-7 top-1/2 -translate-y-1/2 z-40 hidden md:flex flex-col items-center transition-all duration-500 ${
        visible
          ? 'opacity-100 translate-x-0 pointer-events-auto'
          : 'opacity-0 translate-x-8 pointer-events-none'
      }`}
    >
      {/* Ride Ticket Header Badge */}
      <div className="aura-glass rounded-2xl px-3 py-4 flex flex-col items-center gap-3 border border-[#B79CFF]/30">
        <span
          dir="ltr"
          className="font-en text-[10px] font-bold tracking-[0.22em] text-[#D17BFF] uppercase"
        >
          PASS
        </span>

        <div className="relative flex flex-col items-center gap-3.5 py-1">
          {/* Glowing vertical track line */}
          <div className="absolute top-2 bottom-2 w-0.5 bg-[#4B2A8F]/70 rounded-full overflow-hidden">
            <div
              className="w-full bg-gradient-to-b from-[#D17BFF] via-[#7C4DFF] to-[#B79CFF] transition-all duration-150"
              style={{
                height: `${Math.min(100, Math.max(0, journeyProgress * 100))}%`,
                boxShadow: '0 0 10px #D17BFF',
              }}
            />
          </div>

          {JOURNEY_STOPS.map((stop) => {
            const isActive = activeStopId === stop.id;
            return (
              <button
                key={stop.id}
                type="button"
                onClick={() => onSelectStop(stop.scrollFraction)}
                aria-label={`${stop.number} - ${stop.label}`}
                className="group relative z-10 flex items-center justify-center cursor-pointer"
              >
                <span
                  dir="ltr"
                  className={`font-en text-[11px] tabular-nums w-7 h-7 rounded-full flex items-center justify-center transition-all duration-200 ${
                    isActive
                      ? 'bg-[#7C4DFF] text-[#F3EEFF] font-bold border border-[#D17BFF] shadow-[0_0_14px_#D17BFF] scale-110'
                      : 'bg-[#1A1033]/90 text-[#DCCEFF]/75 border border-[#B79CFF]/30 hover:border-[#D17BFF] hover:text-[#F3EEFF]'
                  }`}
                >
                  {stop.number}
                </span>

                {/* Mirrored RTL tooltip appearing to the left of the right-docked ticket */}
                <span className="pointer-events-none absolute right-9 opacity-0 group-hover:opacity-100 transition-opacity duration-200 px-3 py-1 rounded-lg aura-glass-strong text-xs text-[#F3EEFF] whitespace-nowrap">
                  {stop.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </aside>
  );
};
