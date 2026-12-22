// Reads src/data/events.json for the Dates page: checks each confirmed entry, drops past ones and sorts by time.
import data from './data/events.json';
import labsData from './data/labs.json';

interface RawEvent { lab: string; date: string; start: string; end: string; city: string; venue: string; address?: string; confirmed?: boolean }
export interface LabEvent extends RawEvent { labName: string; signup: string; startsAt: Date; endsAt: Date }

/** The moment a Berlin wall-clock time stands for, in summer and winter time. */
function berlin(date: string, time: string): Date {
  const utc = new Date(`${date}T${time}:00Z`);
  const wall = new Date(`${utc.toLocaleString('sv-SE', { timeZone: 'Europe/Berlin' }).replace(' ', 'T')}Z`);
  return new Date(utc.getTime() * 2 - wall.getTime());
}

function read(e: RawEvent): LabEvent {
  const fail = (why: string): never => { throw new Error(`src/data/events.json: ${why} in ${JSON.stringify(e)}`); };
  const day = new Date(`${e.date}T00:00:00Z`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(e.date) || Number.isNaN(day.getTime()) || day.toISOString().slice(0, 10) !== e.date) fail('date must be a real day, written YYYY-MM-DD,');
  for (const time of [e.start, e.end]) if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(time)) fail('start and end must be written HH:MM');
  if (e.end <= e.start) fail('end must be after start');
  if (!e.city || !e.venue) fail('city or venue is missing');
  const lab = labsData.labs.find((l) => l.id === e.lab) ?? fail('unknown lab');
  const signup = new URL(lab.signupUrl ?? lab.url);
  // The Sprach Café form opens on the chosen day when the address carries ?date=.
  if (lab.signupUrl) signup.searchParams.set('date', e.date);
  return { ...e, labName: lab.name, signup: signup.href, startsAt: berlin(e.date, e.start), endsAt: berlin(e.date, e.end) };
}

export const upcoming = (now = new Date()): LabEvent[] =>
  (data.events as RawEvent[])
    .filter((e) => e.confirmed === true)
    .map(read)
    .filter((e) => e.endsAt > now)
    .sort((a, b) => a.startsAt.getTime() - b.startsAt.getTime());
