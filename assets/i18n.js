// Elena's commission expiration date. THIS IS THE ONE PLACE TO CHANGE IT: both languages are
// formatted from it. (index.html and about.html also carry a plain-text English fallback that is
// only seen if JavaScript is off; search for "Commission expires" there if you want to match it.)
const COMMISSION_EXPIRES = "2029-06-30"; // YYYY-MM-DD, per the commission certificate

const formatCommissionDate = (locale) => {
  const [year, month, day] = COMMISSION_EXPIRES.split("-").map(Number);
  return new Intl.DateTimeFormat(locale, { dateStyle: "long", timeZone: "UTC" }).format(
    new Date(Date.UTC(year, month - 1, day))
  );
};

const translations = {
  en: {
    common: {
      nav: {
        services: "Services",
        about: "About",
        faq: "FAQ",
        contact: "Contact"
      },
      bookAppointment: "Book Appointment",
      call: "Call (757) 715-9262",
      text: "Text (757) 715-9262",
      linkedin: "Connect on LinkedIn",
      footerDisclaimer: "I am not an attorney and cannot give legal or immigration advice.",
      navToggleLabel: "Toggle navigation",
      independent: "Independent business. Not affiliated with any court or government agency.",
      askQuestion: "Ask a Question",
      navAriaLabel: "Primary",
      footerLine: "Heritage Notary VA • Williamsburg, VA",
      phoneLabel: "Phone:",
      emailLabel: "Email:",
      languageToggleLabel: "Language selection",
      languageToggleEnglish: "Switch to English",
      languageToggleSpanish: "Switch to Spanish"
    },
    meta: {
      title: {
        home: "Heritage Notary VA | Williamsburg, VA",
        services: "Services | Heritage Notary VA",
        about: "About | Heritage Notary VA",
        faq: "FAQ | Heritage Notary VA",
        contact: "Contact | Heritage Notary VA"
      },
      description: {
        home: "Heritage Notary VA offers mobile Notary Public services and Spanish-English language support in Williamsburg and James City County, VA. By appointment only.",
        services: "Notary Public services, Spanish-English language support, and help organizing documents (not legal advice) in Williamsburg, VA. By appointment only.",
        about: "Meet Elena Garcia, a commissioned Virginia Notary Public who speaks Spanish and English, serving Williamsburg and James City County, VA.",
        faq: "Answers to common questions about appointments with Heritage Notary VA in Williamsburg, VA: what to bring and how to book.",
        contact: "Call, text, or email Heritage Notary VA at (757) 715-9262 to book a Notary Public appointment in Williamsburg, VA. Weekday evenings and Saturdays."
      }
    },
    home: {
      heroLabel: "Williamsburg, VA",
      heroTitle: "Trusted support for notary and language needs.",
      heroSubtitle: "Heritage Notary VA delivers steady, respectful guidance for everyday documents, communication, and appointments.",
      heroAside: "Expect a calm, organized experience with clear next steps. We focus on preparation, timing, and details so you can move forward confidently.",
      servicesLabel: "Services",
      servicesTitle: "Services built for clarity and confidence.",
      servicesIntro: "Dependable support for notarization, language help, and document guidance.",
      cardNotaryTitle: "Notary Services",
      cardNotaryBody: "Prompt, professional notary support for everyday documents, signatures, and official forms.",
      cardLanguageTitle: "Language Support",
      cardLanguageBody: "Clear communication help for multilingual households, appointments, and document review.",
      cardDocumentTitle: "Document Guidance",
      cardDocumentBody: "Non-attorney assistance with organizing documents and understanding next steps.",
      approachLabel: "Heritage Approach",
      approachTitle: "Local, discreet, and client-focused.",
      approachBody: "Serving Williamsburg and surrounding communities, we prioritize respectful communication, flexible scheduling, and a calm experience that puts your needs first."
    },
    // About Elena (home + about pages). Bio is a DRAFT for Elena to review.
    // hoursValue / feesValue are arrays: app.js renders one <li> per entry. Keep "es" below in sync.
    elena: {
      label: "About Elena",
      title: "Meet Elena Garcia",
      photoAlt: "Elena Garcia",
      credential: "Commissioned Notary Public, Commonwealth of Virginia",
      bio: "Hi, I'm Elena Garcia, a commissioned Virginia Notary Public based in Williamsburg. Spanish is my first language. I learned English as an adult here in the United States, so I know how stressful paperwork can be in a second language. I've worked as a Spanish-English court interpreter and spent years caring for children and older adults, and I bring that same patience and care to every appointment.",
      locationLabel: "Where we meet",
      locationValue: "By appointment. Mobile appointments available in Williamsburg and nearby areas.", // TODO: confirm
      expirationLabel: "Commission expires",
      expirationValue: formatCommissionDate("en-US"), // from COMMISSION_EXPIRES at the top of this file
      hoursLabel: "Hours",
      hoursNote: "By appointment only.",
      hoursValue: [
        "Weekdays, 6:00–8:00 PM",
        "Saturday, 10:00 AM–4:00 PM",
        "Sunday, closed"
      ],
      feesLabel: "Fees",
      feesValue: [
        "Notarization: $10 per notarial act, per signer (Virginia maximum)",
        "Mobile travel fee, agreed before the appointment: Williamsburg & James City County $25; Yorktown, York County & Newport News $40; farther locations quoted in advance",
        "Spanish–English interpreting at your notary appointment: free",
        "Spanish–English document translation: from $25 per page"
      ],
      feesNote: "The notarization fee is set by Virginia law; travel fees are agreed before the appointment."
    },
    services: {
      heroLabel: "Services",
      heroTitle: "Clear, organized support for essential documents.",
      heroSubtitle: "Flexible options for notary appointments, language assistance, and document preparation support.",
      heroAside: "Share your timeline and the type of documents you need help with. We will outline what to bring and confirm availability before your visit.",
      offeringsLabel: "Offerings",
      offeringsTitle: "Service offerings",
      offeringsIntro: "Flexible options to help you complete documents smoothly and communicate clearly.",
      cardNotaryTitle: "Notary Appointments",
      cardNotaryBody: "In-person notary services for general documents, affidavits, and acknowledgments.",
      listNotary1: "Scheduled appointments",
      listNotary2: "Mobile-friendly coordination",
      listNotary3: "Detail-oriented review",
      cardLanguageTitle: "Language Assistance",
      cardLanguageBody: "Support with understanding forms, instructions, and day-to-day communication needs.",
      listLanguage1: "Document walkthroughs",
      listLanguage2: "Clear explanations",
      listLanguage3: "Respectful, patient guidance",
      cardDocumentTitle: "Document Guidance",
      cardDocumentBody: "Non-attorney help organizing paperwork and knowing what information is needed.",
      listDocument1: "Checklist creation",
      listDocument2: "Form preparation support",
      listDocument3: "Next-step planning",
      processLabel: "Process",
      processTitle: "How to get started",
      processBody: "Reach out with the type of service you need, preferred time, and any key details. We will confirm your appointment and outline the required documents ahead of your visit."
    },
    about: {
      heroLabel: "About",
      heroTitle: "Rooted in Williamsburg, VA.",
      heroSubtitle: "Our mission is to make essential services feel approachable, organized, and respectful.",
      heroAside: "We combine local knowledge with careful coordination, so you always know what to expect before your appointment.",
      valuesLabel: "Values",
      valuesTitle: "Service grounded in trust and clarity.",
      valuesIntro: "Every interaction is designed to keep your documents and questions organized.",
      cardClientTitle: "Client-first approach",
      cardClientBody: "We prioritize clear communication and thoughtful support for every appointment.",
      cardCommunityTitle: "Community focused",
      cardCommunityBody: "Local knowledge helps us guide you through documents and logistical details.",
      cardReliableTitle: "Reliable coordination",
      cardReliableBody: "Scheduling and follow-up are handled with care so your process stays on track.",
      expectLabel: "What to Expect",
      expectTitle: "Appointments that respect your time.",
      expectItem1: "Clear guidance on which documents to bring.",
      expectItem2: "Friendly support for language and document questions.",
      expectItem3: "Appointments that respect your time and privacy."
    },
    faq: {
      heroLabel: "FAQ",
      heroTitle: "Answers to common questions.",
      heroSubtitle: "Helpful guidance to make your appointment smooth and straightforward.",
      heroAside: "If you do not see your question here, reach out and we will provide the next steps and timing.",
      quickLabel: "Quick answers",
      quickTitle: "Frequently asked questions",
      quickIntro: "Clear, concise information about notary services and language support.",
      q1Title: "What should I bring to a notary appointment?",
      q1Body: "Bring the documents to be notarized and a valid, government-issued photo ID.",
      q2Title: "Can you help me understand a form?",
      q2Body: "Yes. We provide non-attorney document guidance and language support to help you feel prepared.",
      q3Title: "How do I schedule?",
      q3Body: "Use the contact page to request an appointment time and provide basic details.",
      q4Title: "Do you offer mobile appointments?",
      q4Body: "We can discuss availability for on-site appointments in Williamsburg and nearby areas.",
      q5Title: "What languages do you support?",
      q5Body: "Share your preferred language and we will confirm the best way to support you.",
      q6Title: "Is this legal advice?",
      q6Body: "No. We provide non-attorney assistance and can help explain steps without offering legal advice."
    },
    contact: {
      heroLabel: "Contact",
      heroTitle: "Book an appointment with confidence.",
      heroSubtitle: "Call, text, or email and we will respond with the next available options in Williamsburg, VA.",
      heroAside: "Share the type of service you need and any time preferences. We will confirm details and let you know what to bring.",
      hubLabel: "Booking Hub",
      hubTitle: "Choose the way you want to connect.",
      hubIntro: "Each channel is monitored regularly to keep scheduling simple.",
      callTitle: "Call",
      callBody: "Speak with us directly to confirm availability and details.",
      callAction: "Call Now",
      callAria: "Call (757) 715-9262",
      textTitle: "Text",
      textBody: "Send a quick message with your preferred time and service.",
      textAction: "Send a Text",
      textAria: "Text (757) 715-9262",
      emailTitle: "Email",
      emailBody: "Share your request and we will follow up with next steps.",
      emailAction: "Email Us",
      emailAria: "Email elena@heritagenotaryva.com",
      disclaimer: "Not legal advice. Non-attorney document assistance."
    }
  },
  es: {
    common: {
      nav: {
        services: "Servicios",
        about: "Acerca de",
        faq: "Preguntas frecuentes",
        contact: "Contacto"
      },
      bookAppointment: "Reservar cita",
      call: "Llamar al (757) 715-9262",
      text: "Enviar mensaje al (757) 715-9262",
      linkedin: "Conéctese en LinkedIn",
      footerDisclaimer: "No soy abogada y no puedo dar asesoría legal ni de inmigración.",
      navToggleLabel: "Abrir o cerrar el menú",
      independent: "Negocio independiente. Sin afiliación con ningún tribunal ni agencia gubernamental.",
      askQuestion: "Hacer una pregunta",
      navAriaLabel: "Principal",
      footerLine: "Heritage Notary VA • Williamsburg, VA",
      phoneLabel: "Teléfono:",
      emailLabel: "Correo:",
      languageToggleLabel: "Selección de idioma",
      languageToggleEnglish: "Cambiar a inglés",
      languageToggleSpanish: "Cambiar a español"
    },
    meta: {
      title: {
        home: "Heritage Notary VA | Williamsburg, VA",
        services: "Servicios | Heritage Notary VA",
        about: "Acerca de | Heritage Notary VA",
        faq: "Preguntas frecuentes | Heritage Notary VA",
        contact: "Contacto | Heritage Notary VA"
      },
      description: {
        home: "Heritage Notary VA ofrece servicios de Notary Public a domicilio y apoyo lingüístico en español e inglés en Williamsburg y James City County, VA. Solo con cita previa.",
        services: "Servicios de Notary Public, apoyo lingüístico en español e inglés y ayuda para organizar documentos (no es asesoría legal) en Williamsburg, VA. Solo con cita previa.",
        about: "Conozca a Elena Garcia, Notary Public comisionada en Virginia y bilingüe en español e inglés, que atiende en Williamsburg y James City County, VA.",
        faq: "Respuestas a preguntas comunes sobre las citas con Heritage Notary VA en Williamsburg, VA: qué traer y cómo reservar.",
        contact: "Llame, envíe un mensaje o escriba a Heritage Notary VA al (757) 715-9262 para reservar una cita de Notary Public en Williamsburg, VA. Tardes entre semana y sábados."
      }
    },
    home: {
      heroLabel: "Williamsburg, VA",
      heroTitle: "Apoyo confiable con servicios de Notary Public e idioma.",
      heroSubtitle: "Heritage Notary VA ofrece orientación constante y respetuosa para documentos cotidianos, comunicación y citas.",
      heroAside: "Espere una experiencia tranquila y organizada con próximos pasos claros. Nos enfocamos en la preparación, el tiempo y los detalles para que avance con confianza.",
      servicesLabel: "Servicios",
      servicesTitle: "Servicios diseñados para brindar claridad y confianza.",
      servicesIntro: "Apoyo confiable con servicios de Notary Public, ayuda lingüística y orientación sobre documentos.",
      cardNotaryTitle: "Servicios de Notary Public (Virginia)",
      cardNotaryBody: "Servicio de Notary Public rápido y profesional para documentos cotidianos, firmas y formularios oficiales.",
      cardLanguageTitle: "Apoyo lingüístico",
      cardLanguageBody: "Ayuda de comunicación clara para hogares multilingües, citas y revisión de documentos.",
      cardDocumentTitle: "Orientación de documentos",
      cardDocumentBody: "Ayuda para organizar documentos y comprender los próximos pasos. No soy abogada y no puedo dar asesoría legal ni de inmigración.",
      approachLabel: "Enfoque Heritage",
      approachTitle: "Local, discreto y centrado en el cliente.",
      approachBody: "Al servicio de Williamsburg y comunidades cercanas, priorizamos la comunicación respetuosa, la programación flexible y una experiencia tranquila que pone sus necesidades primero."
    },
    // Sobre Elena. BORRADOR para que Elena lo revise. "Notary Public" is deliberately left in English:
    // Va. Code 47.1-15.1 bars non-attorney notaries from advertising as "notario"/"notario publico".
    elena: {
      label: "Sobre Elena",
      title: "Conozca a Elena Garcia",
      photoAlt: "Fotografía de Elena Garcia",
      credential: "Notary Public comisionada por la Mancomunidad de Virginia",
      bio: "Hola, soy Elena Garcia, Notary Public comisionada en Virginia, y atiendo en Williamsburg. El español es mi lengua materna. Aprendí inglés ya de adulta, aquí en Estados Unidos, así que sé muy bien lo estresante que puede ser el papeleo en un segundo idioma. He trabajado como intérprete judicial de español e inglés y dediqué muchos años al cuidado de niños y adultos mayores. Esa misma paciencia y ese mismo cariño los llevo a cada cita.",
      locationLabel: "Dónde nos reunimos",
      locationValue: "Solo con cita previa. También puedo ir a donde usted esté, en Williamsburg y sus alrededores.", // TODO: confirm
      expirationLabel: "Vencimiento de la comisión",
      expirationValue: formatCommissionDate("es-US"), // from COMMISSION_EXPIRES at the top of this file
      hoursLabel: "Horario",
      hoursNote: "Solo con cita previa.",
      hoursValue: [
        "Lunes a viernes, 6:00–8:00 p. m.",
        "Sábado, 10:00 a. m.–4:00 p. m.",
        "Domingo, cerrado"
      ],
      feesLabel: "Tarifas",
      feesValue: [
        "Notarización: $10 por acto notarial, por firmante (máximo permitido en Virginia)",
        "Cargo por traslado, acordado antes de la cita: Williamsburg y James City County $25; Yorktown, York County y Newport News $40; otras zonas, cotización previa",
        "Interpretación español-inglés durante su cita: gratis",
        "Traducción de documentos español-inglés: desde $25 por página"
      ],
      feesNote: "La tarifa de notarización sigue la ley de Virginia; el cargo por traslado se acuerda antes de la cita."
    },
    services: {
      heroLabel: "Servicios",
      heroTitle: "Apoyo claro y organizado para documentos esenciales.",
      heroSubtitle: "Opciones flexibles para citas con Notary Public, asistencia lingüística y apoyo en la preparación de documentos.",
      heroAside: "Comparta su cronograma y el tipo de documentos con los que necesita ayuda. Explicaremos qué traer y confirmaremos la disponibilidad antes de su visita.",
      offeringsLabel: "Servicios",
      offeringsTitle: "Servicios disponibles",
      offeringsIntro: "Opciones flexibles para ayudarle a completar documentos sin complicaciones y comunicarse con claridad.",
      cardNotaryTitle: "Citas con Notary Public",
      cardNotaryBody: "Servicios de Notary Public en persona para documentos generales, declaraciones juradas y reconocimientos.",
      listNotary1: "Citas programadas",
      listNotary2: "Citas a domicilio",
      listNotary3: "Revisión orientada al detalle",
      cardLanguageTitle: "Asistencia lingüística",
      cardLanguageBody: "Apoyo para comprender formularios, instrucciones y necesidades de comunicación diaria.",
      listLanguage1: "Revisión de documentos antes de la cita",
      listLanguage2: "Explicaciones claras",
      listLanguage3: "Orientación respetuosa y paciente",
      cardDocumentTitle: "Orientación de documentos",
      cardDocumentBody: "Ayuda para organizar papeleo y saber qué información se necesita. No soy abogada y no puedo dar asesoría legal ni de inmigración.",
      listDocument1: "Creación de listas de verificación",
      listDocument2: "Apoyo en la preparación de formularios",
      listDocument3: "Planificación de próximos pasos",
      processLabel: "Proceso",
      processTitle: "Cómo empezar",
      processBody: "Comuníquese con el tipo de servicio que necesita, la hora preferida y cualquier detalle clave. Confirmaremos su cita y explicaremos los documentos requeridos antes de su visita."
    },
    about: {
      heroLabel: "Acerca de",
      heroTitle: "Con raíces en Williamsburg, VA.",
      heroSubtitle: "Nuestra misión es hacer que los servicios esenciales se sientan accesibles, organizados y respetuosos.",
      heroAside: "Combinamos conocimiento local con coordinación cuidadosa, para que siempre sepa qué esperar antes de su cita.",
      valuesLabel: "Valores",
      valuesTitle: "Servicio basado en la confianza y la claridad.",
      valuesIntro: "Cada interacción está diseñada para mantener sus documentos y preguntas organizados.",
      cardClientTitle: "Enfoque centrado en el cliente",
      cardClientBody: "Priorizamos una comunicación clara y un apoyo considerado en cada cita.",
      cardCommunityTitle: "Enfoque comunitario",
      cardCommunityBody: "El conocimiento local nos ayuda a guiarle a través de documentos y detalles logísticos.",
      cardReliableTitle: "Coordinación confiable",
      cardReliableBody: "La programación y el seguimiento se manejan con cuidado para que su proceso siga en marcha.",
      expectLabel: "Qué esperar",
      expectTitle: "Citas que respetan su tiempo.",
      expectItem1: "Orientación clara sobre qué documentos traer.",
      expectItem2: "Apoyo amable para preguntas de idioma y documentos.",
      expectItem3: "Citas que respetan su tiempo y privacidad."
    },
    faq: {
      heroLabel: "Preguntas frecuentes",
      heroTitle: "Respuestas a preguntas comunes.",
      heroSubtitle: "Orientación útil para que su cita sea fluida y sencilla.",
      heroAside: "Si no ve su pregunta aquí, comuníquese con nosotros y le proporcionaremos los próximos pasos y tiempos.",
      quickLabel: "Respuestas rápidas",
      quickTitle: "Preguntas frecuentes",
      quickIntro: "Información clara y concisa sobre servicios de Notary Public y apoyo lingüístico.",
      q1Title: "¿Qué debo llevar a una cita con Notary Public?",
      q1Body: "Traiga los documentos que se van a notarizar y una identificación válida con foto emitida por el gobierno.",
      q2Title: "¿Pueden ayudarme a entender un formulario?",
      q2Body: "Sí. Brindamos orientación sobre documentos por personal no abogado y apoyo lingüístico para ayudarle a sentirse preparado.",
      q3Title: "¿Cómo programo una cita?",
      q3Body: "Use la página de contacto para solicitar una hora de cita y proporcionar detalles básicos.",
      q4Title: "¿Ofrecen citas móviles?",
      q4Body: "Podemos conversar sobre la disponibilidad para citas en sitio en Williamsburg y áreas cercanas.",
      q5Title: "¿Qué idiomas apoyan?",
      q5Body: "Comparta su idioma preferido y confirmaremos la mejor forma de apoyarle.",
      q6Title: "¿Es asesoramiento legal?",
      q6Body: "No. Brindamos asistencia por personal no abogado y podemos ayudar a explicar los pasos sin ofrecer asesoramiento legal."
    },
    contact: {
      heroLabel: "Contacto",
      heroTitle: "Reserve una cita con confianza.",
      heroSubtitle: "Llame, envíe un SMS o escriba un correo y responderemos con las próximas opciones disponibles en Williamsburg, VA.",
      heroAside: "Comparta el tipo de servicio que necesita y cualquier preferencia de horario. Confirmaremos los detalles y le diremos qué traer.",
      hubLabel: "Centro de reservas",
      hubTitle: "Elija la forma en que desea comunicarse.",
      hubIntro: "Cada canal se supervisa regularmente para mantener la programación sencilla.",
      callTitle: "Llamar",
      callBody: "Hable con nosotros directamente para confirmar disponibilidad y detalles.",
      callAction: "Llamar ahora",
      callAria: "Llamar al (757) 715-9262",
      textTitle: "Enviar SMS",
      textBody: "Envíe un mensaje rápido con su hora preferida y el servicio.",
      textAction: "Enviar un SMS",
      textAria: "Enviar un mensaje al (757) 715-9262",
      emailTitle: "Correo",
      emailBody: "Comparta su solicitud y le daremos seguimiento con los próximos pasos.",
      emailAction: "Envíenos un correo",
      emailAria: "Enviar un correo a elena@heritagenotaryva.com",
      disclaimer: "No es asesoramiento legal. Asistencia con documentos por personal no abogado."
    }
  }
};
