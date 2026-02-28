"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useMemo, useState } from "react";
import { Calendar, MapPin, Flag, CalendarPlus } from "lucide-react";

interface Festival {
  id: number;
  dates: string;
  name: string;
  location: string;
  country: string;
  countryCode: string;
  type?: "festival" | "workshop" | "congress";
  startDate: string;
  endDate?: string;
}

const festivals: Festival[] = [
  {
    id: 1,
    dates: "24–27 Apr",
    name: "Sensual Movement Festival",
    location: "Paris",
    country: "France",
    countryCode: "FR",
    type: "festival",
    startDate: "2026-04-24",
    endDate: "2026-04-27",
  },
  {
    id: 2,
    dates: "8–11 May",
    name: "Carriban Festival",
    location: "Barcelona",
    country: "España",
    countryCode: "ES",
    type: "festival",
    startDate: "2026-05-08",
    endDate: "2026-05-11",
  },
  {
    id: 3,
    dates: "14–18 May",
    name: "Tenerife Festival",
    location: "Tenerife",
    country: "España",
    countryCode: "ES",
    type: "workshop",
    startDate: "2026-05-14",
    endDate: "2026-05-18",
  },
  {
    id: 4,
    dates: "22–24 May",
    name: "DJ Got Us Fallin in Love",
    location: "Stuttgart",
    country: "Deutschland",
    countryCode: "DE",
    type: "workshop",
    startDate: "2026-05-22",
    endDate: "2026-05-24",
  },
  {
    id: 5,
    dates: "5–7 Jun",
    name: "Nordic Festival",
    location: "Oslo",
    country: "Norge",
    countryCode: "NO",
    type: "festival",
    startDate: "2026-06-05",
    endDate: "2026-06-07",
  },
  {
    id: 6,
    dates: "18–21 Jun",
    name: "Bachazouk Congress",
    location: "TBD",
    country: "Europe",
    countryCode: "NL",
    type: "congress",
    startDate: "2026-06-18",
    endDate: "2026-06-21",
  },
  {
    id: 7,
    dates: "24–27 Jul",
    name: "BCN Hot Weekend",
    location: "Barcelona",
    country: "España",
    countryCode: "ES",
    type: "festival",
    startDate: "2026-07-24",
    endDate: "2026-07-27",
  },
  {
    id: 8,
    dates: "7–8 Aug",
    name: "Teaching with Sara",
    location: "Basel",
    country: "Schweiz",
    countryCode: "CH",
    type: "workshop",
    startDate: "2026-08-07",
    endDate: "2026-08-08",
  },
  {
    id: 9,
    dates: "14–18 Aug",
    name: "Bachaturo",
    location: "Katowice",
    country: "Polska",
    countryCode: "PL",
    type: "festival",
    startDate: "2026-08-14",
    endDate: "2026-08-18",
  },
  {
    id: 10,
    dates: "24–28 Sep",
    name: "Tunisia Bachata Festival",
    location: "Tunisia",
    country: "Tunisia",
    countryCode: "TN",
    type: "festival",
    startDate: "2026-09-24",
    endDate: "2026-09-28",
  },
  {
    id: 11,
    dates: "8–12 Oct",
    name: "Geneva Festival",
    location: "Geneva",
    country: "Schweiz",
    countryCode: "CH",
    type: "festival",
    startDate: "2026-10-08",
    endDate: "2026-10-12",
  },
  {
    id: 12,
    dates: "16–19 Oct",
    name: "Esencia Madrid Festival",
    location: "Madrid",
    country: "España",
    countryCode: "ES",
    type: "festival",
    startDate: "2026-10-16",
    endDate: "2026-10-19",
  },
  {
    id: 13,
    dates: "23–26 Oct",
    name: "Latin Notion Barcelona",
    location: "Barcelona",
    country: "España",
    countryCode: "ES",
    type: "workshop",
    startDate: "2026-10-23",
    endDate: "2026-10-26",
  },
];

type FilterType = "all" | "festival" | "workshop" | "congress";

function getCountryFlag(countryCode: string): string {
  const flags: Record<string, string> = {
    ES: "🇪🇸", IT: "🇮🇹", US: "🇺🇸", FR: "🇫🇷", UK: "🇬🇧", DE: "🇩🇪",
    PT: "🇵🇹", NL: "🇳🇱", BE: "🇧🇪", CH: "🇨🇭", AT: "🇦🇹", PL: "🇵🇱",
    CZ: "🇨🇿", SE: "🇸🇪", NO: "🇳🇴", DK: "🇩🇰", FI: "🇫🇮", IE: "🇮🇪",
    GR: "🇬🇷", TR: "🇹🇷", MX: "🇲🇽", CO: "🇨🇴", AR: "🇦🇷", BR: "🇧🇷",
    PE: "🇵🇪", CL: "🇨🇱", TN: "🇹🇳",
  };
  return flags[countryCode] || "🌍";
}

function getGoogleCalendarUrl(festival: Festival): string {
  const start = festival.startDate.replace(/-/g, "") + "T090000Z";
  const end = (festival.endDate || festival.startDate).replace(/-/g, "") + "T220000Z";
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: festival.name,
    dates: `${start}/${end}`,
    details: `${festival.name} – ${festival.location}, ${festival.country}`,
    location: festival.location !== "TBD" ? `${festival.location}, ${festival.country}` : festival.country,
  });
  return `https://www.google.com/calendar/render?${params.toString()}`;
}

const easeSmooth = [0.22, 1, 0.36, 1];

export const Festivals: React.FC = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [filter, setFilter] = useState<FilterType>("all");

  const filtered = useMemo(() => {
    if (filter === "all") return festivals;
    return festivals.filter((f) => f.type === filter);
  }, [filter]);

  const nextEvent = useMemo(() => {
    const today = new Date().toISOString().slice(0, 10);
    const upcoming = festivals
      .filter((f) => f.startDate >= today)
      .sort((a, b) => a.startDate.localeCompare(b.startDate));
    return upcoming[0] ?? null;
  }, []);

  const sortedFiltered = useMemo(
    () => [...filtered].sort((a, b) => a.startDate.localeCompare(b.startDate)),
    [filtered]
  );

  return (
    <section
      id="festivals"
      ref={ref}
      className="relative py-24 sm:py-28 md:py-36 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      {/* 2026 background: subtle grid */}
      <div
        className="absolute inset-0 opacity-[0.02] pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,.6) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,.6) 1px, transparent 1px)
          `,
          backgroundSize: "min(72px, 10vw) min(72px, 10vw)",
        }}
      />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section header - 2026 editorial */}
        <motion.header
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: easeSmooth }}
          className="text-center mb-10 sm:mb-14"
        >
          <span className="text-xs sm:text-sm font-medium tracking-[0.2em] uppercase text-jade-400 mb-4 sm:mb-5 block">
            2026 Tour
          </span>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight">
            <span className="bg-gradient-to-r from-jade-400 to-persimmon-400 bg-clip-text text-transparent">
              Where I&apos;ll Be
            </span>
          </h2>
          <p className="mt-5 sm:mt-6 text-plum-noir-200 text-base sm:text-lg max-w-xl mx-auto font-light">
            Festivals & teaching. Join me around the world.
          </p>

          {/* Filter - 2026 pills */}
          <nav
            className="flex flex-wrap justify-center gap-2 mt-8"
            aria-label="Filter events by type"
          >
            {(["all", "festival", "workshop", "congress"] as const).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setFilter(key)}
                className={`
                  px-4 py-2 rounded-full text-xs font-medium transition-all duration-300 min-h-[40px]
                  ${filter === key
                    ? "bg-white/10 border border-white/20 text-plum-noir-50"
                    : "border border-white/10 text-plum-noir-400 hover:border-white/20 hover:text-plum-noir-200"
                  }
                `}
              >
                {key === "all" ? "All" : key.charAt(0).toUpperCase() + key.slice(1)}
              </button>
            ))}
          </nav>
        </motion.header>

        {/* Next up - 2026 minimal bar */}
        {nextEvent && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.08, ease: easeSmooth }}
            className="mb-8 sm:mb-10"
          >
            <p className="text-[10px] sm:text-xs font-medium tracking-widest uppercase text-jade-400/90 mb-3">
              Next up
            </p>
            <a
              href={getGoogleCalendarUrl(nextEvent)}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-wrap items-center gap-3 sm:gap-4 rounded-2xl border border-white/15 bg-white/[0.03] px-5 py-4 sm:px-6 sm:py-5 transition-colors duration-300 hover:border-jade-500/40 hover:bg-white/[0.06]"
            >
              <span className="text-sm font-semibold text-jade-400 tabular-nums">{nextEvent.dates}</span>
              <span className="text-plum-noir-600" aria-hidden>·</span>
              <span className="font-display text-lg sm:text-xl font-bold text-plum-noir-50 group-hover:text-jade-300/90 transition-colors">
                {nextEvent.name}
              </span>
              <span className="text-plum-noir-400 text-sm flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 shrink-0" strokeWidth={1.5} />
                {nextEvent.location} {getCountryFlag(nextEvent.countryCode)}
              </span>
              {nextEvent.type && (
                <span className="ml-auto px-3 py-1 rounded-full text-[10px] font-medium uppercase tracking-wider border border-jade-500/30 text-jade-400/90">
                  {nextEvent.type}
                </span>
              )}
              <CalendarPlus className="w-4 h-4 text-plum-noir-500 group-hover:text-jade-400 shrink-0 ml-auto sm:ml-0" strokeWidth={1.5} />
            </a>
          </motion.div>
        )}

        {/* Event grid - 2026 minimal cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {sortedFiltered
            .filter((f) => nextEvent?.id !== f.id)
            .map((festival, index) => (
              <motion.a
                key={festival.id}
                href={getGoogleCalendarUrl(festival)}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 16 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: index * 0.04, ease: easeSmooth }}
                className="group flex flex-col rounded-2xl border border-white/10 bg-white/[0.02] p-4 sm:p-5 transition-all duration-300 hover:border-white/20 hover:bg-white/[0.04] hover:-translate-y-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-jade-400 focus-visible:ring-offset-2 focus-visible:ring-offset-plum-noir-950"
              >
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className="text-xs font-semibold text-jade-400/90 tabular-nums">{festival.dates}</span>
                  {festival.type && (
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-medium uppercase tracking-wider border border-jade-500/25 text-jade-400/80">
                      {festival.type}
                    </span>
                  )}
                </div>
                <h3 className="font-display text-base sm:text-lg font-bold text-plum-noir-50 group-hover:text-jade-300/90 transition-colors line-clamp-2 mb-2">
                  {festival.name}
                </h3>
                <p className="text-xs text-plum-noir-400 flex items-center gap-1.5 mt-auto">
                  <MapPin className="w-3 h-3 shrink-0" strokeWidth={1.5} />
                  {festival.location} {getCountryFlag(festival.countryCode)}
                </p>
              </motion.a>
            ))}
        </div>

        {sortedFiltered.filter((f) => nextEvent?.id !== f.id).length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="rounded-2xl border border-white/10 bg-white/[0.02] py-14 px-6 text-center"
          >
            <Calendar className="w-10 h-10 text-plum-noir-500 mx-auto mb-3" strokeWidth={1.5} />
            <p className="text-plum-noir-400 text-sm">No events in this category. More dates coming soon.</p>
          </motion.div>
        )}

        {/* Past events - 2026 minimal */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.15, ease: easeSmooth }}
          className="mt-12 sm:mt-14 rounded-2xl border border-white/10 bg-white/[0.02] p-6 sm:p-8"
        >
          <h3 className="font-display text-sm font-bold text-plum-noir-400 uppercase tracking-wider mb-4">
            Past events
          </h3>
          <div className="flex flex-wrap gap-3">
            <div className="flex items-center gap-2.5 px-3 py-2 rounded-xl border border-white/10 text-plum-noir-300 text-sm">
              <Flag className="w-3.5 h-3.5 text-jade-400/80 shrink-0" strokeWidth={1.5} />
              Latin Notion · Barcelona
            </div>
            <div className="flex items-center gap-2.5 px-3 py-2 rounded-xl border border-white/10 text-plum-noir-300 text-sm">
              <Flag className="w-3.5 h-3.5 text-jade-400/80 shrink-0" strokeWidth={1.5} />
              Alma Festival · Barcelona
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
