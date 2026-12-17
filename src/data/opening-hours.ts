// Times are data; day names and connecting words are the only parts to translate.
export interface OpeningDay {
  day: string;
  opens?: string;
  closes?: string;
}

export const openingHours = {
  title: "Openingstijden",
  until: "tot",
  closed: "Gesloten",
  days: [
    { day: "Maandag", opens: "11:00", closes: "18:00" },
    { day: "Dinsdag", opens: "10:00", closes: "22:00" },
    { day: "Woensdag", opens: "10:00", closes: "22:00" },
    { day: "Donderdag", opens: "10:00", closes: "00:00" },
    { day: "Vrijdag", opens: "10:00", closes: "00:00" },
    { day: "Zaterdag", opens: "10:00", closes: "00:00" },
    { day: "Zondag", opens: "11:00", closes: "22:00" },
  ] as OpeningDay[],
};

/** "Maandag: 11:00 tot 18:00", or "Maandag: Gesloten" for a day without times. */
export function formatOpeningDay(entry: OpeningDay, words: { until: string; closed: string } = openingHours): string {
  const hours = entry.opens && entry.closes ? `${entry.opens} ${words.until} ${entry.closes}` : words.closed;
  return `${entry.day}: ${hours}`;
}
