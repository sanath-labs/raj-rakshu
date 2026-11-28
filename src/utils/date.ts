/** Always shows the wedding's own time zone, so guests abroad see the right day and time. */
export const formatWeddingDate = (iso: string, timeZone: string): string =>
  new Intl.DateTimeFormat('en-IN', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone,
  }).format(new Date(iso))

export const formatWeddingTime = (iso: string, timeZone: string): string =>
  new Intl.DateTimeFormat('en-IN', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
    timeZone,
  }).format(new Date(iso))
