export const BLOG_TIME_ZONE = 'America/Toronto';
const localFormatter = new Intl.DateTimeFormat('en-CA', {
  timeZone: BLOG_TIME_ZONE, year: 'numeric', month: '2-digit', day: '2-digit',
  hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
});

// datetime-local inputs are wall-clock values, independent of the admin's browser time zone.
export function scheduleLocalValue(value) {
  if (!value) return '';
  const parts = Object.fromEntries(localFormatter.formatToParts(new Date(value)).map(({type,value})=>[type,value]));
  return `${parts.year}-${parts.month}-${parts.day}T${parts.hour}:${parts.minute}`;
}

export function parseScheduleLocal(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(value)) {
    throw new Error('Choose a valid publication date and time.');
  }
  const wall = Date.parse(value + ':00Z');
  if (!Number.isFinite(wall) || new Date(wall).toISOString().slice(0,16) !== value) {
    throw new Error('Choose a valid publication date and time.');
  }
  // Sample both sides of the date to account for daylight-saving transitions.
  const offsets = new Set([-86400000,0,86400000].map(delta => {
    const sample = wall + delta;
    return Date.parse(scheduleLocalValue(sample) + ':00Z') - sample;
  }));
  const matches = [...offsets].map(offset => wall - offset).filter(time => scheduleLocalValue(time) === value);
  if (matches.length !== 1) throw new Error('Choose a different time: this Toronto time is skipped or repeated during daylight saving.');
  return matches[0];
}

export function formatSchedule(value) {
  return value ? new Intl.DateTimeFormat('en-CA', {
    timeZone: BLOG_TIME_ZONE, dateStyle:'medium', timeStyle:'short',
  }).format(new Date(value)) + ' ET' : '';
}
