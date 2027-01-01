import { useEffect, useMemo, useState } from 'react';
import {
  Calendar,
  CalendarPlus,
  Check,
  Clock,
  Copy,
  ExternalLink,
  Facebook,
  HeartPulse,
  Mail,
  MapPin,
  Menu,
  Navigation,
  Phone,
  Pill,
  Quote,
  Sparkles,
  Star,
  Stethoscope,
  X,
} from 'lucide-react';
import { PharmacyCross } from './components/PharmacyCross';
import { LuqaMapCard } from './components/LuqaMapCard';
import {
  DUTY_DATES_2027,
  DutyDate,
  PHARMACY_INFO,
  WEEKLY_SCHEDULE,
  downloadDutyIcs,
  getMaltaStatus,
} from './pharmacyData';

const SERVICES = [
  {
    id: 'prescriptions',
    title: 'Prescriptions & OTC',
    description:
      'Dispensing of NHS and private prescriptions alongside everyday over-the-counter remedies and pharmacist guidance.',
    detail: 'Personalised dosage advice & medication checks',
    icon: Pill,
  },
  {
    id: 'clinic',
    title: 'On-Site Clinic',
    description:
      "Paired directly with St. Andrew's Pharmacy Clinic at 25 Triq Dun Pawl for convenient community medical consultations.",
    detail: "St. Andrew's Pharmacy Clinic · Same address",
    icon: Stethoscope,
  },
  {
    id: 'skincare',
    title: 'Skincare & Beauty',
    description:
      'A curated range of dermo-cosmetic face care, sun protection, and everyday makeup essentials trusted by local customers.',
    detail: 'Face products, skincare & makeup selection',
    icon: Sparkles,
  },
  {
    id: 'health',
    title: 'General Health Needs',
    description:
      'First-aid supplies, vitamins, family wellness essentials, and attentive guidance from friendly community pharmacists.',
    detail: 'Everyday family & preventive care',
    icon: HeartPulse,
  },
] as const;

export default function App() {
  const [now, setNow] = useState<Date>(() => new Date());
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dutyFilter, setDutyFilter] = useState<'all' | 'upcoming'>('all');
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setNow(new Date());
    }, 1000);
    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => {
      setToastMessage(null);
    }, 2800);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  useEffect(() => {
    if (!copiedField) return;
    const timer = window.setTimeout(() => {
      setCopiedField(null);
    }, 2000);
    return () => window.clearTimeout(timer);
  }, [copiedField]);

  const maltaStatus = useMemo(() => getMaltaStatus(now), [now]);

  const upcomingDutyDates = useMemo(
    () => DUTY_DATES_2027.filter((d) => d.isoDate >= maltaStatus.isoDate),
    [maltaStatus.isoDate]
  );

  const visibleDutyDates = useMemo(
    () => (dutyFilter === 'all' ? DUTY_DATES_2027 : upcomingDutyDates),
    [dutyFilter, upcomingDutyDates]
  );

  const nextSundayDuty = useMemo(() => {
    return (
      DUTY_DATES_2027.find(
        (d) => d.isoDate >= maltaStatus.isoDate && d.dayName === 'Sunday'
      ) ?? DUTY_DATES_2027[0]
    );
  }, [maltaStatus.isoDate]);

  async function handleCopy(value: string, label: string, fieldKey: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(fieldKey);
      setToastMessage(`${label} copied to clipboard`);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = value;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'absolute';
      textarea.style.left = '-9999px';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopiedField(fieldKey);
      setToastMessage(`${label} copied to clipboard`);
    }
  }

  function handleSaveIcs(duty: DutyDate) {
    downloadDutyIcs(duty);
    setToastMessage(`Calendar file saved for ${duty.shortDate}`);
  }

  return (
    <div className="min-h-screen bg-white text-[#072E25] overflow-x-hidden">
      {/* 1. Top Announcement Bar (non-sticky so mobile sticky chrome remains compact) */}
      <div className="bg-[#072E25] text-white border-b border-[#0F6E57]/30">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-3 gap-y-1 px-4 py-2.5 text-center text-xs sm:px-6 sm:text-sm">
          <span className="inline-flex items-center rounded bg-[#0F6E57] px-2 py-0.5 text-[11px] font-semibold tracking-wider text-[#ECFDF7] uppercase">
            UPDATE
          </span>
          <span className="font-semibold text-white">
            Extended Opening Hours Coming Soon
          </span>
          <span className="hidden sm:inline text-[#8FC5B6]" aria-hidden="true">
            ·
          </span>
          <span className="text-[#CDE7DF] tabular-nums">
            Current hours: {PHARMACY_INFO.regularHoursSummary}
          </span>
        </div>
      </div>

      {/* 2. Sticky Navigation Bar */}
      <header className="sticky top-0 z-40 border-b border-[#E3ECE9] bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:gap-8">
          <a
            href="#top"
            className="flex items-center gap-3 shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F6E57] rounded-lg"
          >
            <PharmacyCross className="h-9 w-9 shrink-0" />
            <div className="leading-tight">
              <span className="block text-base font-bold tracking-tight text-[#072E25] whitespace-nowrap">
                {PHARMACY_INFO.name}
              </span>
              <span className="block text-xs font-medium text-[#4E6E65] whitespace-nowrap">
                {PHARMACY_INFO.locality}
              </span>
            </div>
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-[#2A4D44]"
          >
            <a
              href="#opening-hours"
              className="whitespace-nowrap shrink-0 py-1 hover:text-[#0F6E57] transition-colors"
            >
              Opening Hours
            </a>
            <a
              href="#duty-dates"
              className="whitespace-nowrap shrink-0 py-1 hover:text-[#0F6E57] transition-colors"
            >
              2027 Duty Dates
            </a>
            <a
              href="#services"
              className="whitespace-nowrap shrink-0 py-1 hover:text-[#0F6E57] transition-colors"
            >
              Services
            </a>
            <a
              href="#location"
              className="whitespace-nowrap shrink-0 py-1 hover:text-[#0F6E57] transition-colors"
            >
              Location
            </a>
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href={PHARMACY_INFO.phoneHref}
              className="hidden sm:inline-flex items-center gap-2 rounded-xl bg-[#0F6E57] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#072E25] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F6E57] whitespace-nowrap shrink-0 tabular-nums"
            >
              <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Call {PHARMACY_INFO.phoneDisplay}</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#D8E7E2] bg-white text-[#072E25] transition-colors hover:bg-[#F7FAF9] md:hidden"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div
            id="mobile-nav-drawer"
            className="border-t border-[#E3ECE9] bg-white px-4 py-4 md:hidden"
          >
            <nav
              aria-label="Mobile navigation"
              className="flex flex-col gap-1 text-base font-medium text-[#072E25]"
            >
              <a
                href="#opening-hours"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-xl px-3 py-3 hover:bg-[#F7FAF9]"
              >
                Opening Hours
              </a>
              <a
                href="#duty-dates"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-xl px-3 py-3 hover:bg-[#F7FAF9]"
              >
                2027 Duty Dates
              </a>
              <a
                href="#services"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-xl px-3 py-3 hover:bg-[#F7FAF9]"
              >
                Services
              </a>
              <a
                href="#location"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-xl px-3 py-3 hover:bg-[#F7FAF9]"
              >
                Location
              </a>
              <a
                href={PHARMACY_INFO.phoneHref}
                onClick={() => setMobileMenuOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F6E57] px-4 py-3 text-sm font-semibold text-white hover:bg-[#072E25] tabular-nums"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Call {PHARMACY_INFO.phoneDisplay}</span>
              </a>
            </nav>
          </div>
        )}
      </header>

      <main id="top">
        {/* 3. Hero Section */}
        <section className="relative bg-gradient-to-b from-[#F7FAF9] to-white pt-10 pb-14 sm:pt-14 sm:pb-20 border-b border-[#E7F0ED]">
          <div className="mx-auto grid max-w-6xl items-start gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12">
            {/* Left Hero Column */}
            <div className="lg:col-span-7">
              {/* Status + Google Rating Row */}
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mb-6">
                <div
                  className={`inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-sm font-medium ${
                    maltaStatus.isOpen
                      ? 'border-[#B6E4D4] bg-[#ECFDF7] text-[#0F6E57]'
                      : maltaStatus.isMiddayBreak
                      ? 'border-amber-200 bg-amber-50 text-amber-900'
                      : 'border-[#D8E7E2] bg-white text-[#2A4D44]'
                  }`}
                >
                  <Clock className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span className="font-semibold">{maltaStatus.statusLabel}</span>
                  <span aria-hidden="true" className="opacity-50">
                    ·
                  </span>
                  <span className="tabular-nums">{maltaStatus.statusDetail}</span>
                </div>

                <div className="inline-flex items-center gap-1.5 text-sm font-medium text-[#2A4D44]">
                  <Star
                    className="h-4 w-4 fill-amber-400 text-amber-500 shrink-0"
                    aria-hidden="true"
                  />
                  <span className="tabular-nums">{PHARMACY_INFO.ratingText}</span>
                </div>
              </div>

              <h1
                className="text-3xl font-bold tracking-tight text-[#072E25] sm:text-4xl lg:text-[46px] lg:leading-[1.12] max-w-2xl"
                style={{ textWrap: 'balance' }}
              >
                Your trusted community pharmacy in Ħal Luqa.
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#385850] sm:text-lg">
                Personalised pharmacy care, health essentials, skincare &amp; beauty, and
                on-site clinic support right on 25 Triq Dun Pawl.
              </p>

              {/* Hero Actions */}
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href={PHARMACY_INFO.phoneHref}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F6E57] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#072E25] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F6E57] whitespace-nowrap tabular-nums"
                >
                  <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Call {PHARMACY_INFO.phoneDisplay}</span>
                </a>

                <a
                  href={PHARMACY_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#C5DDD5] bg-white px-5 py-3 text-sm font-semibold text-[#072E25] transition-colors hover:border-[#0F6E57] hover:bg-[#ECFDF7]/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F6E57] whitespace-nowrap"
                >
                  <Navigation className="h-4 w-4 text-[#0F6E57] shrink-0" aria-hidden="true" />
                  <span>Get Directions</span>
                </a>

                <a
                  href={PHARMACY_INFO.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#D8E7E2] bg-[#F7FAF9] px-4 py-3 text-sm font-medium text-[#2A4D44] transition-colors hover:border-[#0F6E57] hover:text-[#072E25] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F6E57] whitespace-nowrap"
                >
                  <Facebook className="h-4 w-4 text-[#0F6E57] shrink-0" aria-hidden="true" />
                  <span>Facebook Page</span>
                </a>
              </div>

              {/* Malta Live Time Strip */}
              <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#4E6E65]">
                <span className="font-medium text-[#072E25]">
                  Live Malta Time ({maltaStatus.maltaTzAbbr}):
                </span>
                <span className="font-semibold text-[#0F6E57] tabular-nums">
                  {maltaStatus.maltaTimeString}
                </span>
                <span aria-hidden="true">·</span>
                <span>{maltaStatus.maltaDateString}</span>
              </div>
            </div>

            {/* Right Quick Details Card */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-[#D8E7E2] bg-white p-6 shadow-sm">
                <div className="flex items-center justify-between border-b border-[#EBF2EF] pb-4">
                  <div>
                    <h2 className="text-base font-semibold text-[#072E25]">
                      Quick Details
                    </h2>
                    <p className="text-xs text-[#4E6E65]">
                      Verified pharmacy information
                    </p>
                  </div>
                  <PharmacyCross className="h-8 w-8 shrink-0" />
                </div>

                <dl className="mt-5 space-y-4 text-sm">
                  {/* Address with Copy button */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3">
                      <MapPin
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#0F6E57]"
                        aria-hidden="true"
                      />
                      <div>
                        <dt className="text-xs font-medium text-[#4E6E65]">
                          Address
                        </dt>
                        <dd className="mt-0.5 font-medium text-[#072E25]">
                          {PHARMACY_INFO.address}
                        </dd>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        handleCopy(PHARMACY_INFO.address, 'Address', 'hero-address')
                      }
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#D8E7E2] bg-[#F7FAF9] px-2.5 py-1.5 text-xs font-medium text-[#072E25] transition-colors hover:border-[#0F6E57] hover:bg-[#ECFDF7] shrink-0"
                    >
                      {copiedField === 'hero-address' ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#0F6E57]" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5 text-[#4E6E65]" aria-hidden="true" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* Opening Hours */}
                  <div className="flex items-start gap-3 pt-2 border-t border-[#F0F5F3]">
                    <Clock
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#0F6E57]"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="text-xs font-medium text-[#4E6E65]">
                        Opening Hours
                      </dt>
                      <dd className="mt-0.5 font-medium text-[#072E25] tabular-nums">
                        Mon–Sat: 08:00–13:00 &amp; 16:00–19:00
                      </dd>
                      <dd className="text-xs text-[#4E6E65]">
                        Sunday: Closed (open on scheduled 2027 duty dates)
                      </dd>
                    </div>
                  </div>

                  {/* Next Sunday Duty */}
                  <div className="flex items-start gap-3 pt-2 border-t border-[#F0F5F3]">
                    <Calendar
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#0F6E57]"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="text-xs font-medium text-[#4E6E65]">
                        Next Sunday Duty
                      </dt>
                      <dd className="mt-0.5 font-medium text-[#072E25]">
                        {nextSundayDuty.formattedDate}
                      </dd>
                      <dd className="text-xs text-[#4E6E65] tabular-nums">
                        Duty hours: {nextSundayDuty.hoursLabel}
                      </dd>
                    </div>
                  </div>

                  {/* Direct Email */}
                  <div className="flex items-start gap-3 pt-2 border-t border-[#F0F5F3]">
                    <Mail
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#0F6E57]"
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <dt className="text-xs font-medium text-[#4E6E65]">
                        Direct Email
                      </dt>
                      <dd className="mt-0.5 truncate">
                        <a
                          href={PHARMACY_INFO.emailHref}
                          className="font-medium text-[#0F6E57] hover:underline break-all"
                        >
                          {PHARMACY_INFO.email}
                        </a>
                      </dd>
                    </div>
                  </div>
                </dl>

                {/* Soft amber highlight box */}
                <div className="mt-5 rounded-xl border border-amber-200 bg-amber-50/90 p-3.5 text-amber-950">
                  <p className="text-xs font-semibold tracking-wide text-amber-900">
                    Extended Hours Coming Soon
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-amber-800">
                    We are preparing expanded opening times for the Ħal Luqa community.
                    Follow our Facebook page for the launch announcement.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Opening Hours Section */}
        <section id="opening-hours" className="bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <h2 className="text-2xl font-bold tracking-tight text-[#072E25] sm:text-3xl">
                  Opening Hours
                </h2>
                <p className="mt-2 max-w-2xl text-sm text-[#4E6E65] sm:text-base">
                  Regular community hours at 25 Triq Dun Pawl. Today&apos;s day is
                  highlighted automatically in Malta time.
                </p>
              </div>

              <div className="inline-flex items-center gap-2.5 rounded-xl border border-[#D8E7E2] bg-[#F7FAF9] px-4 py-2.5 text-sm shrink-0">
                <Clock className="h-4 w-4 text-[#0F6E57] shrink-0" aria-hidden="true" />
                <span className="text-[#4E6E65]">Malta ({maltaStatus.maltaTzAbbr}):</span>
                <span className="font-semibold text-[#072E25] tabular-nums">
                  {maltaStatus.maltaTimeString}
                </span>
              </div>
            </div>

            <div className="mt-8 grid gap-8 lg:grid-cols-12 items-stretch">
              {/* Weekly Schedule Table */}
              <div className="lg:col-span-8 overflow-hidden rounded-2xl border border-[#D8E7E2] bg-white">
                <div className="divide-y divide-[#EDF3F1]">
                  {WEEKLY_SCHEDULE.map((row) => {
                    const isToday = row.weekdayIndex === maltaStatus.weekdayIndex;
                    return (
                      <div
                        key={row.day}
                        className={`flex flex-col gap-2 px-5 py-4 sm:flex-row sm:items-center sm:justify-between ${
                          isToday ? 'bg-[#ECFDF7]/75' : 'bg-white'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <span
                            className={`text-sm font-semibold ${
                              isToday ? 'text-[#0F6E57]' : 'text-[#072E25]'
                            }`}
                          >
                            {row.day}
                          </span>
                          {isToday && (
                            <span className="inline-flex items-center rounded-md bg-[#0F6E57] px-2 py-0.5 text-xs font-semibold text-white">
                              Today
                            </span>
                          )}
                          {isToday && maltaStatus.isDutyDay && (
                            <span className="text-xs font-medium text-[#0F6E57]">
                              Duty Hours Active Today
                            </span>
                          )}
                        </div>

                        {row.isClosed ? (
                          <div className="flex flex-wrap items-center gap-2 text-sm tabular-nums">
                            <span className="font-medium text-[#4E6E65]">Closed</span>
                            <span className="text-[#8FA8A0]" aria-hidden="true">
                              ·
                            </span>
                            <a
                              href="#duty-dates"
                              className="font-medium text-[#0F6E57] hover:underline"
                            >
                              See 2027 duty dates
                            </a>
                          </div>
                        ) : (
                          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm font-medium text-[#072E25] tabular-nums">
                            <span>{row.morning}</span>
                            <span className="text-[#9DB5AE]" aria-hidden="true">
                              &amp;
                            </span>
                            <span>{row.evening}</span>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Side Card: More flexible hours ahead */}
              <div className="lg:col-span-4 flex flex-col justify-between rounded-2xl border border-[#D8E7E2] bg-[#F7FAF9] p-6">
                <div>
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#ECFDF7] text-[#0F6E57] border border-[#C6E8DC]">
                    <Clock className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 text-lg font-semibold text-[#072E25]">
                    More flexible hours ahead
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#385850]">
                    Extended opening hours are coming soon to give Ħal Luqa residents
                    even easier access to prescriptions, consultations, and everyday care.
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#385850]">
                    Until then, we remain open Monday to Saturday from 08:00–13:00 and
                    16:00–19:00, plus our scheduled 2027 Sunday &amp; Public Holiday duty dates.
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-[#DFECE8]">
                  <a
                    href={PHARMACY_INFO.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white border border-[#C5DDD5] px-4 py-3 text-sm font-semibold text-[#0F6E57] transition-colors hover:border-[#0F6E57] hover:bg-[#ECFDF7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F6E57]"
                  >
                    <Facebook className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Follow updates on Facebook</span>
                    <ExternalLink className="h-3.5 w-3.5 opacity-75 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 5. 2027 Sunday & Public Holiday Duty Dates Section */}
        <section
          id="duty-dates"
          className="bg-[#F7FAF9] py-16 sm:py-20 border-y border-[#E7F0ED]"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
              <div>
                <h2 className="text-2xl font-bold tracking-tight text-[#072E25] sm:text-3xl">
                  2027 Sunday &amp; Public Holiday Duty Dates
                </h2>
                <p className="mt-2 max-w-2xl text-sm text-[#4E6E65] sm:text-base tabular-nums">
                  On all scheduled duty dates, St. Andrew&apos;s Pharmacy is open from{' '}
                  <span className="font-semibold text-[#072E25]">
                    09:00–12:00 &amp; 16:00–19:00
                  </span>
                  .
                </p>
              </div>

              {/* Filter Tabs */}
              <div
                role="tablist"
                aria-label="Filter 2027 duty dates"
                className="inline-flex items-center gap-1 rounded-xl border border-[#D8E7E2] bg-white p-1 self-start sm:self-auto"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={dutyFilter === 'all'}
                  onClick={() => setDutyFilter('all')}
                  className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    dutyFilter === 'all'
                      ? 'bg-[#0F6E57] text-white'
                      : 'text-[#385850] hover:text-[#072E25] hover:bg-[#F7FAF9]'
                  }`}
                >
                  All ({DUTY_DATES_2027.length})
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={dutyFilter === 'upcoming'}
                  onClick={() => setDutyFilter('upcoming')}
                  className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    dutyFilter === 'upcoming'
                      ? 'bg-[#0F6E57] text-white'
                      : 'text-[#385850] hover:text-[#072E25] hover:bg-[#F7FAF9]'
                  }`}
                >
                  Upcoming ({upcomingDutyDates.length})
                </button>
              </div>
            </div>

            {visibleDutyDates.length === 0 ? (
              <div className="mt-8 rounded-2xl border border-[#D8E7E2] bg-white p-8 text-center">
                <p className="text-sm font-medium text-[#072E25]">
                  All 2027 scheduled duty dates have passed.
                </p>
                <button
                  type="button"
                  onClick={() => setDutyFilter('all')}
                  className="mt-3 text-sm font-semibold text-[#0F6E57] hover:underline"
                >
                  Show all 2027 dates
                </button>
              </div>
            ) : (
              <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {visibleDutyDates.map((duty) => {
                  const isNext = upcomingDutyDates[0]?.id === duty.id;
                  const isPast = duty.isoDate < maltaStatus.isoDate;

                  return (
                    <article
                      key={duty.id}
                      className={`flex flex-col justify-between rounded-2xl border bg-white p-5 transition-colors ${
                        isNext && !isPast
                          ? 'border-[#0F6E57]/45'
                          : 'border-[#D8E7E2]'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 text-xs text-[#4E6E65]">
                          <span className="font-semibold text-[#0F6E57]">
                            {duty.dutyType}
                          </span>
                          <span className="tabular-nums font-medium">
                            {isPast ? 'Completed' : isNext ? 'Next Duty' : '2027 Roster'}
                          </span>
                        </div>

                        <h3 className="mt-2.5 text-lg font-semibold text-[#072E25]">
                          {duty.formattedDate}
                        </h3>

                        <div className="mt-3 flex items-center gap-2 text-sm text-[#385850] tabular-nums">
                          <Clock
                            className="h-4 w-4 text-[#0F6E57] shrink-0"
                            aria-hidden="true"
                          />
                          <span>{duty.hoursLabel}</span>
                        </div>
                      </div>

                      <div className="mt-5 pt-4 border-t border-[#EFF5F2]">
                        <button
                          type="button"
                          onClick={() => handleSaveIcs(duty)}
                          className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#C5DDD5] bg-[#F7FAF9] px-4 py-2.5 text-sm font-semibold text-[#072E25] transition-colors hover:border-[#0F6E57] hover:bg-[#ECFDF7] hover:text-[#0F6E57] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F6E57] whitespace-nowrap"
                        >
                          <CalendarPlus className="h-4 w-4 text-[#0F6E57] shrink-0" aria-hidden="true" />
                          <span>Save to Calendar</span>
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </section>

        {/* 6. Pharmacy & Clinic Care Section */}
        <section id="services" className="bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="max-w-2xl">
              <h2 className="text-2xl font-bold tracking-tight text-[#072E25] sm:text-3xl">
                Pharmacy &amp; Clinic Care
              </h2>
              <p className="mt-2 text-sm text-[#4E6E65] sm:text-base">
                Trusted pharmaceutical guidance, daily wellness essentials, and
                adjacent clinic care under one roof in central Ħal Luqa.
              </p>
            </div>

            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {SERVICES.map((service) => {
                const Icon = service.icon;
                return (
                  <article
                    key={service.id}
                    className="flex flex-col justify-between rounded-2xl border border-[#D8E7E2] bg-white p-6"
                  >
                    <div>
                      <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#ECFDF7] text-[#0F6E57]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <h3 className="mt-5 text-lg font-semibold text-[#072E25]">
                        {service.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#385850]">
                        {service.description}
                      </p>
                    </div>
                    <p className="mt-5 pt-4 border-t border-[#EFF5F2] text-xs font-medium text-[#4E6E65]">
                      {service.detail}
                    </p>
                  </article>
                );
              })}
            </div>

            {/* Verified Review Highlight */}
            <div className="mt-10 rounded-2xl border border-[#D8E7E2] bg-[#F7FAF9] p-6 sm:p-8">
              <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                <div className="flex items-start gap-4 max-w-3xl">
                  <div className="hidden sm:flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#ECFDF7] text-[#0F6E57]">
                    <Quote className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <blockquote className="text-base font-medium leading-relaxed text-[#072E25] sm:text-lg">
                      &ldquo;The pharmacy is centrally located. Apart from friendly
                      pharmacists, you can find a good range of makeup and a great
                      selection of face products.&rdquo;
                    </blockquote>
                    <p className="mt-3 text-sm text-[#4E6E65]">
                      Customer review on Yellow Malta
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 border-t border-[#DFECE8] pt-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8 shrink-0">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white border border-[#D8E7E2]">
                    <Star
                      className="h-5 w-5 fill-amber-400 text-amber-500"
                      aria-hidden="true"
                    />
                  </div>
                  <div>
                    <p className="text-base font-bold text-[#072E25] tabular-nums">
                      4.4 / 5
                    </p>
                    <p className="text-xs text-[#4E6E65] tabular-nums">
                      Across 20 Google reviews
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 7. Location & Contact Section */}
        <section
          id="location"
          className="bg-[#F7FAF9] py-16 sm:py-20 border-t border-[#E7F0ED]"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="max-w-2xl">
              <h2 className="text-2xl font-bold tracking-tight text-[#072E25] sm:text-3xl">
                Location &amp; Contact
              </h2>
              <p className="mt-2 text-sm text-[#4E6E65] sm:text-base">
                Visit us in central Ħal Luqa or reach our pharmacy team directly by
                phone, email, or Facebook.
              </p>
            </div>

            <div className="mt-8 grid gap-8 lg:grid-cols-12 items-stretch">
              {/* Contact Cards Column */}
              <div className="lg:col-span-5 flex flex-col justify-between gap-4">
                {/* Address Card */}
                <div className="rounded-2xl border border-[#D8E7E2] bg-white p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#ECFDF7] text-[#0F6E57]">
                        <MapPin className="h-4 w-4" aria-hidden="true" />
                      </div>
                      <div>
                        <p className="text-xs font-medium text-[#4E6E65]">Address</p>
                        <p className="mt-0.5 text-sm font-semibold text-[#072E25]">
                          {PHARMACY_INFO.address}
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        handleCopy(PHARMACY_INFO.address, 'Address', 'loc-address')
                      }
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#D8E7E2] bg-[#F7FAF9] px-3 py-1.5 text-xs font-medium text-[#072E25] transition-colors hover:border-[#0F6E57] hover:bg-[#ECFDF7] shrink-0"
                    >
                      {copiedField === 'loc-address' ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#0F6E57]" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5 text-[#4E6E65]" aria-hidden="true" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Phone Card */}
                <div className="rounded-2xl border border-[#D8E7E2] bg-white p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#ECFDF7] text-[#0F6E57]">
                        <Phone className="h-4 w-4" aria-hidden="true" />
                      </div>
                      <div>
                        <p className="text-xs font-medium text-[#4E6E65]">Phone</p>
                        <a
                          href={PHARMACY_INFO.phoneHref}
                          className="mt-0.5 block text-sm font-semibold text-[#072E25] hover:text-[#0F6E57] tabular-nums"
                        >
                          {PHARMACY_INFO.phoneDisplay}
                        </a>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        handleCopy(PHARMACY_INFO.phoneDisplay, 'Phone number', 'loc-phone')
                      }
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#D8E7E2] bg-[#F7FAF9] px-3 py-1.5 text-xs font-medium text-[#072E25] transition-colors hover:border-[#0F6E57] hover:bg-[#ECFDF7] shrink-0"
                    >
                      {copiedField === 'loc-phone' ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#0F6E57]" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5 text-[#4E6E65]" aria-hidden="true" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Email Card */}
                <div className="rounded-2xl border border-[#D8E7E2] bg-white p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3 min-w-0">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#ECFDF7] text-[#0F6E57]">
                        <Mail className="h-4 w-4" aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-medium text-[#4E6E65]">Email</p>
                        <a
                          href={PHARMACY_INFO.emailHref}
                          className="mt-0.5 block text-sm font-semibold text-[#072E25] hover:text-[#0F6E57] break-all"
                        >
                          {PHARMACY_INFO.email}
                        </a>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        handleCopy(PHARMACY_INFO.email, 'Email address', 'loc-email')
                      }
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#D8E7E2] bg-[#F7FAF9] px-3 py-1.5 text-xs font-medium text-[#072E25] transition-colors hover:border-[#0F6E57] hover:bg-[#ECFDF7] shrink-0"
                    >
                      {copiedField === 'loc-email' ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#0F6E57]" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5 text-[#4E6E65]" aria-hidden="true" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <a
                    href={PHARMACY_INFO.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 min-w-[180px] items-center justify-center gap-2 rounded-xl bg-[#0F6E57] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#072E25] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F6E57] whitespace-nowrap"
                  >
                    <Navigation className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Open in Google Maps</span>
                  </a>

                  <a
                    href={PHARMACY_INFO.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 min-w-[220px] items-center justify-center gap-2 rounded-xl border border-[#C5DDD5] bg-white px-4 py-3 text-sm font-semibold text-[#072E25] transition-colors hover:border-[#0F6E57] hover:bg-[#ECFDF7]/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F6E57] whitespace-nowrap"
                  >
                    <Facebook className="h-4 w-4 text-[#0F6E57] shrink-0" aria-hidden="true" />
                    <span>facebook.com/standrewpharmacyluqa</span>
                  </a>
                </div>
              </div>

              {/* Map Card Column */}
              <div className="lg:col-span-7">
                <LuqaMapCard />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 8. Footer */}
      <footer className="border-t border-[#D8E7E2] bg-white py-8">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 sm:px-6 md:flex-row md:items-center md:justify-between">
          <div className="space-y-1 text-sm">
            <p className="font-semibold text-[#072E25]">
              St. Andrew&apos;s Pharmacy · Ħal Luqa, Malta
            </p>
            <p className="text-xs text-[#4E6E65] tabular-nums">
              25 Triq Dun Pawl · +356 2182 0795 · Official hours confirmed Jan 2027
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#4E6E65]">
            <a
              href="https://snowypalter.github.io/BREATODOX-STUDIO-2.0/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-[#072E25] hover:text-[#0F6E57] hover:underline"
            >
              Free preview layout crafted by Breatodox Studio
            </a>
            <span aria-hidden="true">·</span>
            <a
              href="https://www.instagram.com/breatodox_/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-[#0F6E57] hover:underline"
            >
              Instagram
            </a>
          </div>
        </div>
      </footer>

      {/* Toast Notification */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 rounded-xl bg-[#072E25] px-4 py-3 text-sm font-medium text-white shadow-lg"
        >
          <Check className="h-4 w-4 text-[#6EE7B7] shrink-0" aria-hidden="true" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
