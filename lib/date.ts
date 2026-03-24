const pad = (value: number) => value.toString().padStart(2, '0');

export function toDateKey(date: Date) {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

export function fromDateKey(dateKey: string) {
  const [year, month, day] = dateKey.split('-').map(Number);
  return new Date(year, month - 1, day);
}

export function addDays(date: Date, amount: number) {
  const nextDate = new Date(date);
  nextDate.setDate(nextDate.getDate() + amount);
  return nextDate;
}

export function startOfWeek(date: Date, weekStartsOn = 0) {
  const nextDate = new Date(date);
  const currentDay = nextDate.getDay();
  const distance = (currentDay - weekStartsOn + 7) % 7;
  nextDate.setDate(nextDate.getDate() - distance);
  nextDate.setHours(0, 0, 0, 0);
  return nextDate;
}

export function endOfWeek(date: Date, weekStartsOn = 0) {
  return addDays(startOfWeek(date, weekStartsOn), 6);
}

export function getTodayDateKey() {
  return toDateKey(new Date());
}

export function getLocalTimestamp(date = new Date()) {
  return `${toDateKey(date)}T${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;
}

export function buildDateRange(startDateKey: string, endDateKey: string) {
  const dates: string[] = [];
  let cursor = fromDateKey(startDateKey);
  const end = fromDateKey(endDateKey);

  while (cursor <= end) {
    dates.push(toDateKey(cursor));
    cursor = addDays(cursor, 1);
  }

  return dates;
}

export function getShortWeekday(dateKey: string) {
  return new Intl.DateTimeFormat('en-US', { weekday: 'short' }).format(fromDateKey(dateKey));
}

export function getDayNumber(dateKey: string) {
  return new Intl.DateTimeFormat('en-US', { day: 'numeric' }).format(fromDateKey(dateKey));
}

export function formatMonthYear(dateKey: string) {
  return new Intl.DateTimeFormat('en-US', {
    month: 'long',
    year: 'numeric',
  }).format(fromDateKey(dateKey));
}

export function formatShortMonthDay(dateKey: string) {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
  }).format(fromDateKey(dateKey));
}

export function formatLongDate(dateKey: string) {
  return new Intl.DateTimeFormat('en-US', {
    month: 'long',
    day: 'numeric',
  }).format(fromDateKey(dateKey));
}

export function formatMonthLabel(dateKey: string) {
  return new Intl.DateTimeFormat('en-US', { month: 'short' }).format(fromDateKey(dateKey));
}

export function getWeekDates(dateKey: string, weekStartsOn = 0) {
  const weekStart = startOfWeek(fromDateKey(dateKey), weekStartsOn);
  return Array.from({ length: 7 }, (_, index) => toDateKey(addDays(weekStart, index)));
}

export function getWeeksForMonth(dateKey: string, weekStartsOn = 0) {
  const date = fromDateKey(dateKey);
  const firstDayOfMonth = new Date(date.getFullYear(), date.getMonth(), 1);
  const lastDayOfMonth = new Date(date.getFullYear(), date.getMonth() + 1, 0);
  const firstWeekStart = startOfWeek(firstDayOfMonth, weekStartsOn);
  const lastWeekEnd = endOfWeek(lastDayOfMonth, weekStartsOn);
  const weeks: { startDateKey: string; endDateKey: string }[] = [];

  for (
    let cursor = firstWeekStart;
    cursor <= lastWeekEnd;
    cursor = addDays(cursor, 7)
  ) {
    weeks.push({
      startDateKey: toDateKey(cursor),
      endDateKey: toDateKey(addDays(cursor, 6)),
    });
  }

  return weeks;
}
