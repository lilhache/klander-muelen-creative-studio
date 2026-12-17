// English mirror of contact.ts.
export const contactContentEn = {
  meta: {
    title: "Contact | Restaurant de Klandermuelen",
    description: "Contact details, opening hours and location of restaurant De Klander Muelen in Dordrecht.",
  },
  hero: {
    secondary: "Contact",
    primary: "us",
  },
  details: {
    title: "CONTACT DETAILS",
    phoneLabel: "Tel",
    emailLabel: "Email",
    followTitle: "follow us",
  },
  form: {
    title: "CONTACT FORM",
    // The intro sentence wraps a link to the reservations page: text before, link label, text after.
    introBeforeLink:
      "Do you have a question? Would you like to make an appointment? Need more information about the menu? Or is there something else entirely you would like to know? Let us know, we are happy to help! Your message reaches us directly. Reservations can be made through our ",
    introLinkLabel: "online reservation system",
    introAfterLink: ". Fields marked with * are required.",
    fields: {
      name: "Name",
      phone: "Phone number",
      email: "Email",
      subject: "Subject",
      message: "Message",
      website: "Website",
    },
    submitLabel: "Send",
    // {email} and {phone} are filled in from src/lib/contact-links.ts.
    notConnected: "The contact form is not connected yet. Please contact us at {email} or {phone}.",
  },
} as const;
