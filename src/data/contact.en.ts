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
      "Do you have a question? Would you like to make a reservation or find out more about our menu? Perhaps there is something else you would like to know. Whatever your question, please get in touch. We will be happy to help! Your message will be sent directly to our team. To make a reservation, please use our ",
    introLinkLabel: "online booking system",
    introAfterLink: ". Fields marked with * are required.",
    fields: {
      name: "Name",
      phone: "Phone number",
      email: "Email",
      subject: "Subject",
      message: "Message",
      website: "Website",
    },
    submitLabel: "Submit",
    // {email} and {phone} are filled in from src/lib/contact-links.ts.
    notConnected: "The contact form is not yet available. Please contact us at {email} or {phone}.",
  },
} as const;
