import { openingHours } from "./opening-hours";

// English mirror of opening-hours.ts: only the words are translated, the times come from the Dutch file.
const dayNames = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

export const openingHoursEn: typeof openingHours = {
  title: "Opening hours",
  until: "to",
  closed: "Closed",
  days: openingHours.days.map((entry, index) => ({ ...entry, day: dayNames[index] ?? entry.day })),
};
