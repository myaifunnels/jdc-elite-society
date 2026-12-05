export const MANILA_TZ = "Asia/Manila";
export const DEFAULT_COMMISSION_RATE = 0.2;

export type PayCycle = {
  periodStart: string;
  periodEnd: string;
  scheduledPayDate: string;
  label: string;
};

function pad(value: number) {
  return String(value).padStart(2, "0");
}

export function manilaYmd(date = new Date()) {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: MANILA_TZ,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date);
}

export function parseYmd(ymd: string) {
  const [year, month, day] = ymd.split("-").map(Number);
  return { year, month, day };
}

export function lastDayOfMonth(year: number, month: number) {
  return new Date(Date.UTC(year, month, 0)).getUTCDate();
}

export function secondCyclePayDay(year: number, month: number) {
  return Math.min(30, lastDayOfMonth(year, month));
}

export function formatYmd(year: number, month: number, day: number) {
  return `${year}-${pad(month)}-${pad(day)}`;
}

// Weekly Friday payouts (owner rule): a cycle runs Friday 12:00 AM to Thursday 11:59 PM
// Asia/Manila, and its commissions are released on the Friday right after it ends.
const FRIDAY = 5;

function ymdToUtc(ymd: string) {
  const { year, month, day } = parseYmd(ymd);
  return new Date(Date.UTC(year, month - 1, day));
}

function utcToYmd(date: Date) {
  return formatYmd(date.getUTCFullYear(), date.getUTCMonth() + 1, date.getUTCDate());
}

export function addDays(ymd: string, days: number) {
  const date = ymdToUtc(ymd);
  date.setUTCDate(date.getUTCDate() + days);
  return utcToYmd(date);
}

export function cycleForYmd(ymd: string): PayCycle {
  const weekday = ymdToUtc(ymd).getUTCDay();
  const periodStart = addDays(ymd, -((weekday - FRIDAY + 7) % 7));
  const periodEnd = addDays(periodStart, 6);
  const scheduledPayDate = addDays(periodStart, 7);
  return {
    periodStart,
    periodEnd,
    scheduledPayDate,
    label: `${formatManilaDate(periodStart)} – ${formatManilaDate(periodEnd)}`,
  };
}

/** The next payout Friday: today if today is a Friday, otherwise the coming Friday. */
export function nextPayDate(ymd = manilaYmd()) {
  const weekday = ymdToUtc(ymd).getUTCDay();
  return addDays(ymd, (FRIDAY - weekday + 7) % 7);
}

export function followingPayDate(ymd = manilaYmd()) {
  return addDays(nextPayDate(ymd), 7);
}

export function cycleForPayDate(scheduledPayDate: string): PayCycle {
  return cycleForYmd(addDays(scheduledPayDate, -7));
}

export function formatManilaDate(ymd: string) {
  const { year, month, day } = parseYmd(ymd);
  return new Intl.DateTimeFormat("en-PH", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(year, month - 1, day)));
}

export function formatPhp(amount: number) {
  return new Intl.NumberFormat("en-PH", {
    style: "currency",
    currency: "PHP",
    maximumFractionDigits: 2,
  }).format(amount);
}

export const PAYOUT_COPY =
  "You earn commission on every approved sale. Payouts are released every Friday to your primary payout account, covering sales from the Friday before up to Thursday 11:59 PM (Manila time).";
