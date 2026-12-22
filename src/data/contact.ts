export const contactContent = {
  meta: {
    title: "Contact | Restaurant de Klandermuelen",
    description: "Contactgegevens, openingstijden en locatie van restaurant De Klander Muelen in Dordrecht.",
  },
  hero: {
    secondary: "Neem contact",
    primary: "met ons op",
  },
  details: {
    title: "CONTACTGEGEVENS",
    phoneLabel: "Tel",
    emailLabel: "E-mail",
    followTitle: "volg ons",
  },
  form: {
    title: "CONTACTFORMULIER",
    // The intro sentence wraps a link to /reserveren: text before, link label, text after.
    introBeforeLink:
      "Heeft u een vraag? Wilt u reserveren? Meer informatie over de menukaart? Of wilt u iets totaal anders weten? Laat het ons weten, we helpen u graag! Uw bericht komt direct bij ons terecht. Reserveren kan via ons ",
    introLinkLabel: "online reserveringssysteem",
    introAfterLink: ". Velden met een * zijn verplicht.",
    fields: {
      name: "Naam",
      phone: "Telefoonnummer",
      email: "E-mail",
      subject: "Onderwerp",
      message: "Bericht",
      website: "Website",
    },
    submitLabel: "Verzend",
    // {email} and {phone} are filled in from src/lib/contact-links.ts.
    notConnected: "Het contactformulier is nog niet verbonden. Neem contact op via {email} of {phone}.",
  },
} as const;
