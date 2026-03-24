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

export function formatLongDate(dateKey: string) {
  return new Intl.DateTimeFormat('en-US', {
    month: 'long',
    day: 'numeric',
  }).format(fromDateKey(dateKey));
}

export function formatMonthLabel(dateKey: string) {
  return new Intl.DateTimeFormat('en-US', { month: 'short' }).format(fromDateKey(dateKey));
}
