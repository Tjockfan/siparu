/**
 * Until when watching from ashore is free for everyone.
 *
 * Nothing here opens or shuts anything: who may watch is decided ashore, by the service and
 * its own clock. This is the day for the screens to speak by, kept in one place so that the
 * helm and the pages ashore name the same one and stop naming it at the same moment.
 *
 * The instant is noon UTC on the day after the one printed, which is when the printed day is
 * over everywhere on earth.
 */
export const SHORE_FREE_DAY = "1\u00a0June\u00a02027"; // no-break spaces: a date is one word
export const SHORE_FREE_UNTIL = Date.UTC(2027, 5, 2, 12);

export function shoreIsFree(now: number = Date.now()): boolean {
  return now < SHORE_FREE_UNTIL;
}
