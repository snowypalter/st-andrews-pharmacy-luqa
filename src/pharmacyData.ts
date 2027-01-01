export interface DutyDate {
  id: string;
  isoDate: string; // YYYY-MM-DD
  dayName: string;
  formattedDate: string;
  shortDate: string;
  dutyType: 'Sunday Duty' | 'Christmas Duty';
  hoursLabel: string;
  utcStart: string; // YYYYMMDDTHHMMSSZ
  utcEnd: string;   // YYYYMMDDTHHMMSSZ
}

export const PHARMACY_INFO = {
  name: "St. Andrew's Pharmacy",
  locality: 'Ħal Luqa, Malta',
  address: '25 Triq Dun Pawl, Ħal Luqa, LQA 1724, Malta',
  streetShort: '25 Triq Dun Pawl',
  phoneDisplay: '+356 2182 0795',
  phoneHref: 'tel:+35621820795',
  email: 'standrewpharmacyluqa@gmail.com',
  emailHref: 'mailto:standrewpharmacyluqa@gmail.com',
  googleMapsUrl:
    'https://www.google.com/maps/place//data=!4m2!3m1!1s0x130e5b62bbacecd9:0xa9ea35562ab455ba?entry=gemini&utm_source=gemini&utm_campaign=gem-default',
  facebookUrl: 'https://www.facebook.com/standrewpharmacyluqa/',
  facebookLabel: 'facebook.com/standrewpharmacyluqa',
  ratingText: '4.4 / 5 · 20 Google reviews',
  regularHoursSummary: 'Mon–Sat 08:00–13:00 & 16:00–19:00',
  dutyHoursSummary: '09:00–12:00 & 16:00–19:00',
};

export const DUTY_DATES_2027: DutyDate[] = [
  {
    id: '2027-03-07',
    isoDate: '2027-03-07',
    dayName: 'Sunday',
    formattedDate: 'Sunday, 7 March 2027',
    shortDate: '7 March 2027',
    dutyType: 'Sunday Duty',
    hoursLabel: '09:00–12:00 & 16:00–19:00',
    utcStart: '20270307T080000Z', // CET (UTC+1)
    utcEnd: '20270307T180000Z',
  },
  {
    id: '2027-05-09',
    isoDate: '2027-05-09',
    dayName: 'Sunday',
    formattedDate: 'Sunday, 9 May 2027',
    shortDate: '9 May 2027',
    dutyType: 'Sunday Duty',
    hoursLabel: '09:00–12:00 & 16:00–19:00',
    utcStart: '20270509T070000Z', // CEST (UTC+2)
    utcEnd: '20270509T170000Z',
  },
  {
    id: '2027-07-25',
    isoDate: '2027-07-25',
    dayName: 'Sunday',
    formattedDate: 'Sunday, 25 July 2027',
    shortDate: '25 July 2027',
    dutyType: 'Sunday Duty',
    hoursLabel: '09:00–12:00 & 16:00–19:00',
    utcStart: '20270725T070000Z', // CEST (UTC+2)
    utcEnd: '20270725T170000Z',
  },
  {
    id: '2027-10-10',
    isoDate: '2027-10-10',
    dayName: 'Sunday',
    formattedDate: 'Sunday, 10 October 2027',
    shortDate: '10 October 2027',
    dutyType: 'Sunday Duty',
    hoursLabel: '09:00–12:00 & 16:00–19:00',
    utcStart: '20271010T070000Z', // CEST (UTC+2)
    utcEnd: '20271010T170000Z',
  },
  {
    id: '2027-12-25',
    isoDate: '2027-12-25',
    dayName: 'Saturday',
    formattedDate: 'Saturday, 25 December 2027',
    shortDate: '25 December 2027',
    dutyType: 'Christmas Duty',
    hoursLabel: '09:00–12:00 & 16:00–19:00',
    utcStart: '20271225T080000Z', // CET (UTC+1)
    utcEnd: '20271225T180000Z',
  },
];

export const WEEKLY_SCHEDULE = [
  { weekdayIndex: 1, day: 'Monday', morning: '08:00–13:00', evening: '16:00–19:00', isClosed: false },
  { weekdayIndex: 2, day: 'Tuesday', morning: '08:00–13:00', evening: '16:00–19:00', isClosed: false },
  { weekdayIndex: 3, day: 'Wednesday', morning: '08:00–13:00', evening: '16:00–19:00', isClosed: false },
  { weekdayIndex: 4, day: 'Thursday', morning: '08:00–13:00', evening: '16:00–19:00', isClosed: false },
  { weekdayIndex: 5, day: 'Friday', morning: '08:00–13:00', evening: '16:00–19:00', isClosed: false },
  { weekdayIndex: 6, day: 'Saturday', morning: '08:00–13:00', evening: '16:00–19:00', isClosed: false },
  { weekdayIndex: 0, day: 'Sunday', morning: 'Closed', evening: 'See 2027 duty dates', isClosed: true },
];

export interface MaltaLiveStatus {
  isOpen: boolean;
  isMiddayBreak: boolean;
  isDutyDay: boolean;
  statusLabel: 'Open Now' | 'Midday Break' | 'Closed';
  statusDetail: string;
  maltaTimeString: string;
  maltaDateString: string;
  maltaTzAbbr: string;
  weekdayIndex: number; // 0 = Sun, 1 = Mon, ..., 6 = Sat
  isoDate: string;
  nextDutyDate: DutyDate | null;
}

const WEEKDAY_MAP: Record<string, number> = {
  Sun: 0,
  Mon: 1,
  Tue: 2,
  Wed: 3,
  Thu: 4,
  Fri: 5,
  Sat: 6,
};

const FULL_DAY_NAMES = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
];

function addDaysToIso(isoDate: string, daysToAdd: number): string {
  const [y, m, d] = isoDate.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + daysToAdd));
  const yy = dt.getUTCFullYear();
  const mm = String(dt.getUTCMonth() + 1).padStart(2, '0');
  const dd = String(dt.getUTCDate()).padStart(2, '0');
  return `${yy}-${mm}-${dd}`;
}

function findNextOpenDayLabel(todayIso: string, todayWeekday: number): { label: string; opensAt: string } {
  for (let offset = 1; offset <= 7; offset++) {
    const candidateIso = addDaysToIso(todayIso, offset);
    const candidateWeekday = (todayWeekday + offset) % 7;
    const duty = DUTY_DATES_2027.find((d) => d.isoDate === candidateIso);
    if (duty) {
      return {
        label: offset === 1 ? 'tomorrow' : FULL_DAY_NAMES[candidateWeekday],
        opensAt: '09:00 (Duty)',
      };
    }
    if (candidateWeekday !== 0) {
      return {
        label: offset === 1 ? 'tomorrow' : FULL_DAY_NAMES[candidateWeekday],
        opensAt: '08:00',
      };
    }
  }
  return { label: 'Monday', opensAt: '08:00' };
}

export function getMaltaStatus(now: Date = new Date()): MaltaLiveStatus {
  const partsFormatter = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Malta',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
    timeZoneName: 'short',
  });

  const parts = partsFormatter.formatToParts(now);
  const getPart = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((p) => p.type === type)?.value ?? '';

  const year = getPart('year');
  const month = getPart('month');
  const day = getPart('day');
  const weekdayShort = getPart('weekday');
  let hour = Number(getPart('hour'));
  if (hour === 24) hour = 0;
  const minute = Number(getPart('minute'));
  const second = Number(getPart('second'));
  const tzName = getPart('timeZoneName') || 'CET';

  const isoDate = `${year}-${month}-${day}`;
  const weekdayIndex = WEEKDAY_MAP[weekdayShort] ?? 1;
  const minutesSinceMidnight = hour * 60 + minute;

  const maltaTimeString = `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}:${String(second).padStart(2, '0')}`;

  const dateDisplayFormatter = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Malta',
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
  const maltaDateString = dateDisplayFormatter.format(now);

  const todayDuty = DUTY_DATES_2027.find((d) => d.isoDate === isoDate);
  const nextDutyDate = DUTY_DATES_2027.find((d) => d.isoDate >= isoDate) ?? null;

  let isOpen = false;
  let isMiddayBreak = false;
  let statusLabel: MaltaLiveStatus['statusLabel'] = 'Closed';
  let statusDetail = '';

  if (todayDuty) {
    // Duty day schedule: 09:00–12:00 & 16:00–19:00
    if (minutesSinceMidnight >= 540 && minutesSinceMidnight < 720) {
      isOpen = true;
      statusLabel = 'Open Now';
      statusDetail = `${todayDuty.dutyType} · Closes at 12:00`;
    } else if (minutesSinceMidnight >= 720 && minutesSinceMidnight < 960) {
      isMiddayBreak = true;
      statusLabel = 'Midday Break';
      statusDetail = `${todayDuty.dutyType} · Reopens at 16:00`;
    } else if (minutesSinceMidnight >= 960 && minutesSinceMidnight < 1140) {
      isOpen = true;
      statusLabel = 'Open Now';
      statusDetail = `${todayDuty.dutyType} · Closes at 19:00`;
    } else if (minutesSinceMidnight < 540) {
      statusLabel = 'Closed';
      statusDetail = `${todayDuty.dutyType} · Opens today at 09:00`;
    } else {
      const nextOpen = findNextOpenDayLabel(isoDate, weekdayIndex);
      statusLabel = 'Closed';
      statusDetail = `Opens ${nextOpen.label} at ${nextOpen.opensAt}`;
    }
  } else if (weekdayIndex === 0) {
    // Regular Sunday (non-duty)
    statusLabel = 'Closed';
    statusDetail = 'Sunday · Opens Monday at 08:00';
  } else {
    // Regular Monday–Saturday: 08:00–13:00 & 16:00–19:00
    if (minutesSinceMidnight >= 480 && minutesSinceMidnight < 780) {
      isOpen = true;
      statusLabel = 'Open Now';
      statusDetail = 'Closes at 13:00 for midday break';
    } else if (minutesSinceMidnight >= 780 && minutesSinceMidnight < 960) {
      isMiddayBreak = true;
      statusLabel = 'Midday Break';
      statusDetail = 'Reopens at 16:00 until 19:00';
    } else if (minutesSinceMidnight >= 960 && minutesSinceMidnight < 1140) {
      isOpen = true;
      statusLabel = 'Open Now';
      statusDetail = 'Open until 19:00';
    } else if (minutesSinceMidnight < 480) {
      statusLabel = 'Closed';
      statusDetail = 'Opens today at 08:00';
    } else {
      const nextOpen = findNextOpenDayLabel(isoDate, weekdayIndex);
      statusLabel = 'Closed';
      statusDetail = `Opens ${nextOpen.label} at ${nextOpen.opensAt}`;
    }
  }

  return {
    isOpen,
    isMiddayBreak,
    isDutyDay: Boolean(todayDuty),
    statusLabel,
    statusDetail,
    maltaTimeString,
    maltaDateString,
    maltaTzAbbr: tzName,
    weekdayIndex,
    isoDate,
    nextDutyDate,
  };
}

export function downloadDutyIcs(duty: DutyDate): void {
  const uid = `standrews-duty-${duty.isoDate}@standrewspharmacy.mt`;
  const nowStamp = new Date().toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';

  const icsLines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//St. Andrews Pharmacy Hal Luqa//2027 Duty Roster//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${uid}`,
    `DTSTAMP:${nowStamp}`,
    `DTSTART:${duty.utcStart}`,
    `DTEND:${duty.utcEnd}`,
    `SUMMARY:St. Andrew's Pharmacy — ${duty.dutyType} (09:00–12:00 & 16:00–19:00)`,
    `DESCRIPTION:St. Andrew's Pharmacy in Hal Luqa is open on ${duty.dutyType} from 09:00 to 12:00 and 16:00 to 19:00 (Malta time). Phone: +356 2182 0795.`,
    'LOCATION:25 Triq Dun Pawl\\, Hal Luqa\\, LQA 1724\\, Malta',
    'STATUS:CONFIRMED',
    'END:VEVENT',
    'END:VCALENDAR',
  ];

  const blob = new Blob([icsLines.join('\r\n')], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `st-andrews-pharmacy-duty-${duty.isoDate}.ics`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
