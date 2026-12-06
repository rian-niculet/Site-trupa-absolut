export function getVenueMapsUrl(venueName: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    venueName
  )}`;
}
