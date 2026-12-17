// English mirror of reserveren.ts.
export const reserverenContentEn = {
  meta: {
    title: "Reservations | Restaurant de Klandermuelen",
    description:
      "Book a table online at Restaurant de Klandermuelen in Dordrecht, or contact us by phone or WhatsApp.",
  },
  title: "Reservations",
  online: {
    title: "Book online",
    intro: "Book a table directly through our online reservation system.",
    steps: [
      { title: "Number of guests", text: "Choose how many guests are coming." },
      { title: "Date", text: "Select the day you prefer." },
      { title: "Time", text: "Choose an available time." },
      { title: "Details", text: "Enter your details and confirm." },
    ],
    buttonLabel: "Book online",
  },
  personal: {
    title: "Prefer to book in person?",
    text: "Call us or send a WhatsApp message with your preferred date, time and number of guests. You will find the buttons below the map.",
  },
  location: {
    title: "Location",
  },
  callLabel: "Call",
  whatsappLabel: "WhatsApp",
} as const;
