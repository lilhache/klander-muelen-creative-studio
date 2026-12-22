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
    intro: "Book a table directly through our online booking system.",
    steps: [
      { title: "Number of guests", text: "Select the number of people in your party." },
      { title: "Date", text: "Select your preferred date." },
      { title: "Time", text: "Select an available time slot." },
      { title: "Details", text: "Enter your details to confirm your reservation." },
    ],
    buttonLabel: "Book online",
  },
  personal: {
    title: "Would you prefer to speak to us directly?",
    text: "Call us or send a WhatsApp message with your preferred date, time and number of guests. You will find the buttons below the map.",
  },
  location: {
    title: "Location",
  },
  callLabel: "Call",
  whatsappLabel: "WhatsApp",
} as const;
