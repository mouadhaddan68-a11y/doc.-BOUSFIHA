export type Language = 'fr' | 'en';

export const translations = {
  fr: {
    nav: {
      care: 'Soins',
      allCare: 'Voir tous les soins',
      clinic: 'Le Cabinet',
      doctor: 'Dr Bousfiha',
      beforeAfter: 'Avant / Après',
      contact: 'Contact',
      book: 'Prendre rendez-vous',
      menuOpen: 'Ouvrir le menu',
      menuClose: 'Fermer le menu',
    },
    mobileBar: {
      call: 'Appeler',
      whatsapp: 'WhatsApp',
      book: 'RDV',
    },
    floatingWhatsapp: 'Une question ? Écrivez-nous',
    home: {
      heroKicker: 'Cabinet médical · Sur rendez-vous',
      heroTitlePrefix: 'Votre santé et votre bien\u2011être, entre de',
      heroTitleAccent: 'bonnes mains',
      heroSubtitle:
        'Médecine générale de proximité, médecine esthétique mesurée, lasers médicaux et accompagnement confidentiel en addictologie — réunis dans un cadre apaisant.',
      heroPrimaryCta: 'Prendre rendez-vous',
      heroSecondaryCta: 'Écrire sur WhatsApp',
      heroTrustLine: 'Sur rendez-vous · Accueil bienveillant · Confidentialité',
      advantages: [
        {
          title: 'Écoute & confidentialité',
          text: 'Chaque consultation se déroule dans le respect strict du secret médical, sans précipitation ni jugement.',
        },
        {
          title: 'Hygiène & sécurité',
          text: 'Protocoles rigoureux d’asepsie et évaluation clinique systématique avant tout soin médical ou laser.',
        },
        {
          title: 'Approche naturelle et mesurée',
          text: 'En esthétique, l’objectif reste l’harmonie et le respect de vos traits, sans excès ni standardisation.',
        },
        {
          title: 'Santé, esthétique et accompagnement réunis',
          text: 'Une prise en charge globale alliant médecine générale, soins cutanés et addictologie.',
        },
      ],
      reviewsKicker: 'Témoignages vérifiés',
      reviewsTitlePrefix: 'La parole à nos',
      reviewsTitleAccent: 'patients',
      doctorKicker: 'Votre médecin',
      doctorTitlePrefix: 'Dr Reda',
      doctorTitleAccent: 'Bousfiha',
      doctorRole: 'Médecin généraliste · Médecine esthétique & lasers · Addictologie',
      doctorLink: 'Découvrir le parcours du Dr Bousfiha',
      careKicker: 'Domaines de prise en charge',
      careTitlePrefix: 'Des soins pensés pour votre',
      careTitleAccent: 'équilibre',
      careSubtitle:
        'Quatre pôles complémentaires au sein d’un même cabinet médical, chacun fondé sur l’examen clinique préalable.',
      careAllBtn: 'Voir tous les soins',
      laserKicker: 'Sécurité clinique',
      laserTitlePrefix: 'Le laser médical en toute',
      laserTitleAccent: 'sécurité',
      laserSubtitle:
        'Chaque prise en charge par laser médical suit un protocole structuré et adapté à votre peau. Les résultats et le nombre de séances sont toujours variables selon chaque patient.',
      laserSteps: [
        {
          number: '01',
          title: 'Consultation et choix de la technique',
          text: 'Entretien médical, vérification des antécédents et explication claire de l’indication retenue.',
        },
        {
          number: '02',
          title: 'Évaluation de votre peau (phototype)',
          text: 'Analyse de votre phototype, de la zone concernée et recherche d’éventuelles contre-indications.',
        },
        {
          number: '03',
          title: 'Séances et suivi',
          text: 'Réglages médicaux personnalisés, consignes de protection solaire et suivi attentif de l’évolution.',
        },
      ],
      beforeAfterKicker: 'Documentation clinique',
      beforeAfterTitlePrefix: 'Avant &',
      beforeAfterTitleAccent: 'Après',
      beforeAfterNote: 'Chaque résultat dépend de la situation de départ.',
      journeyKicker: 'Votre accueil au cabinet',
      journeyTitlePrefix: 'Votre parcours en',
      journeyTitleAccent: '4 étapes',
      journeySteps: [
        {
          number: '01',
          title: 'Prise de contact',
          text: 'Par téléphone ou WhatsApp pour convenir d’un créneau sur rendez-vous.',
        },
        {
          number: '02',
          title: 'Consultation & évaluation',
          text: 'Temps d’écoute, examen clinique et réponse à l’ensemble de vos questions.',
        },
        {
          number: '03',
          title: 'Plan de soins personnalisé',
          text: 'Proposition médicale claire, adaptée à vos besoins et sans engagement précipité.',
        },
        {
          number: '04',
          title: 'Soins & suivi',
          text: 'Réalisation au cabinet et accompagnement attentif dans la durée.',
        },
      ],
      cabinetKicker: 'Un lieu pensé pour vous rassurer',
      cabinetTitlePrefix: 'Le',
      cabinetTitleAccent: 'Cabinet',
      cabinetSubtitle:
        'Des espaces lumineux, calmes et organisés pour préserver votre intimité dès votre arrivée.',
      cabinetLink: 'Visiter la page Le Cabinet',
      faqKicker: 'Questions fréquentes',
      faqTitlePrefix: 'Réponses à vos',
      faqTitleAccent: 'questions',
      faqHelpTitle: 'Vous ne trouvez pas votre réponse ?',
      faqHelpText:
        'Notre accueil répond volontiers à vos questions pratiques et d’organisation de rendez-vous.',
      contactKicker: 'Rendez-vous & localisation',
      contactTitlePrefix: 'Prendre',
      contactTitleAccent: 'contact',
    },
    contact: {
      addressLabel: 'Adresse du cabinet',
      directionsBtn: 'Itinéraire',
      phoneLabel: 'Téléphone & WhatsApp',
      hoursLabel: 'Horaires d’ouverture',
      mapTitle: 'Localisation du cabinet',
      mapLoadBtn: 'Afficher la carte Google Maps',
      mapUnavailable:
        'Le lien Google Maps du cabinet sera affiché ici dès qu’il aura été renseigné dans la configuration.',
      onlineBookingTitle: 'Réserver en ligne',
      onlineBookingText:
        'Vous pouvez également consulter les créneaux disponibles directement sur la plateforme de réservation.',
      onlineBookingBtn: 'Accéder à la réservation',
      formTitle: 'Demande de rendez-vous',
      formSubtitle:
        'Ce formulaire prépare votre message sur WhatsApp sans enregistrer de données sur le site.',
      fieldName: 'Nom complet *',
      fieldNamePlaceholder: 'Votre nom et prénom',
      fieldPhone: 'Téléphone *',
      fieldPhonePlaceholder: 'Ex. 06 00 00 00 00',
      fieldService: 'Motif / soin souhaité',
      fieldServiceDefault: 'Sélectionner un motif (optionnel)',
      fieldDate: 'Date ou période souhaitée',
      fieldMessage: 'Message',
      fieldMessagePlaceholder: 'Précisez simplement vos disponibilités...',
      submitBtn: 'Envoyer la demande via WhatsApp',
      submittedNote:
        'Votre message WhatsApp est prêt. Si l’application ne s’est pas ouverte automatiquement, utilisez le lien ci-dessous :',
      openWhatsappDirect: 'Ouvrir WhatsApp avec mon message',
      privacyNotice:
        'Vos informations servent uniquement à vous recontacter. Ne communiquez pas de détails médicaux par message.',
    },
    footer: {
      navigationTitle: 'Navigation',
      careTitle: 'Nos soins',
      contactTitle: 'Contact & Horaires',
      servedAreasLabel: 'Zones desservies',
      legalLink: 'Mentions légales',
      medicalWarning:
        'Les informations de ce site sont générales et ne remplacent pas une consultation médicale. En cas d’urgence, appelez les secours (15).',
    },
    carePageNoticeEn:
      'Care descriptions are currently provided in French. For any inquiry in English, feel free to contact the clinic directly.',
  },
  en: {
    nav: {
      care: 'Care',
      allCare: 'View all treatments',
      clinic: 'The Clinic',
      doctor: 'Dr. Bousfiha',
      beforeAfter: 'Before / After',
      contact: 'Contact',
      book: 'Book Appointment',
      menuOpen: 'Open menu',
      menuClose: 'Close menu',
    },
    mobileBar: {
      call: 'Call',
      whatsapp: 'WhatsApp',
      book: 'Book',
    },
    floatingWhatsapp: 'Have a question? Message us',
    home: {
      heroKicker: 'Medical Clinic · By appointment',
      heroTitlePrefix: 'Your health and well-being, in',
      heroTitleAccent: 'caring hands',
      heroSubtitle:
        'Family general medicine, measured aesthetic medicine, medical lasers, and confidential addictology support—brought together in a calm, welcoming clinical setting.',
      heroPrimaryCta: 'Book Appointment',
      heroSecondaryCta: 'Message on WhatsApp',
      heroTrustLine: 'By appointment · Compassionate care · Confidentiality',
      advantages: [
        {
          title: 'Listening & Confidentiality',
          text: 'Every consultation takes place under strict medical secrecy, without rush or judgment.',
        },
        {
          title: 'Hygiene & Clinical Safety',
          text: 'Rigorous asepsis protocols and a systematic medical evaluation prior to any treatment or laser session.',
        },
        {
          title: 'Natural, Measured Approach',
          text: 'In aesthetic medicine, our priority is harmony and respect for your natural features.',
        },
        {
          title: 'Health, Aesthetics & Support Together',
          text: 'Comprehensive care uniting general medicine, skin treatments, and addictology.',
        },
      ],
      reviewsKicker: 'Verified Feedback',
      reviewsTitlePrefix: 'Words from our',
      reviewsTitleAccent: 'patients',
      doctorKicker: 'Your Physician',
      doctorTitlePrefix: 'Dr. Reda',
      doctorTitleAccent: 'Bousfiha',
      doctorRole: 'General Practitioner · Aesthetic Medicine & Lasers · Addictology',
      doctorLink: 'Learn more about Dr. Bousfiha',
      careKicker: 'Areas of Practice',
      careTitlePrefix: 'Care designed around your',
      careTitleAccent: 'balance',
      careSubtitle:
        'Four complementary areas of care within one medical practice, each grounded in an individual clinical assessment.',
      careAllBtn: 'View all treatments',
      laserKicker: 'Clinical Safety',
      laserTitlePrefix: 'Medical lasers in complete',
      laserTitleAccent: 'safety',
      laserSubtitle:
        'Every medical laser procedure follows a structured protocol tailored to your skin. Results and number of sessions vary from patient to patient.',
      laserSteps: [
        {
          number: '01',
          title: 'Consultation & Technique Selection',
          text: 'Medical interview, review of history, and clear explanation of the chosen indication.',
        },
        {
          number: '02',
          title: 'Skin Assessment (Phototype)',
          text: 'Evaluation of your skin phototype, target area, and screening for contraindications.',
        },
        {
          number: '03',
          title: 'Sessions & Follow-Up',
          text: 'Personalized clinical parameters, sun protection guidance, and attentive follow-up.',
        },
      ],
      beforeAfterKicker: 'Clinical Documentation',
      beforeAfterTitlePrefix: 'Before &',
      beforeAfterTitleAccent: 'After',
      beforeAfterNote: 'Each outcome depends on the individual starting point.',
      journeyKicker: 'Your Visit',
      journeyTitlePrefix: 'Your care journey in',
      journeyTitleAccent: '4 steps',
      journeySteps: [
        {
          number: '01',
          title: 'First Contact',
          text: 'Reach out by phone or WhatsApp to schedule your appointment.',
        },
        {
          number: '02',
          title: 'Consultation & Evaluation',
          text: 'Dedicated listening, clinical exam, and answers to all your questions.',
        },
        {
          number: '03',
          title: 'Personalized Care Plan',
          text: 'Clear medical guidance tailored to your needs, without pressure.',
        },
        {
          number: '04',
          title: 'Care & Ongoing Follow-Up',
          text: 'Treatment at the clinic with attentive follow-up over time.',
        },
      ],
      cabinetKicker: 'A calm clinical space',
      cabinetTitlePrefix: 'The',
      cabinetTitleAccent: 'Clinic',
      cabinetSubtitle:
        'Bright, quiet rooms designed to preserve your comfort and privacy from the moment you arrive.',
      cabinetLink: 'Explore The Clinic page',
      faqKicker: 'Frequently Asked Questions',
      faqTitlePrefix: 'Answers to your',
      faqTitleAccent: 'questions',
      faqHelpTitle: 'Cannot find your answer?',
      faqHelpText:
        'Our clinic is happy to assist with practical questions and appointment scheduling.',
      contactKicker: 'Appointments & Location',
      contactTitlePrefix: 'Get in',
      contactTitleAccent: 'touch',
    },
    contact: {
      addressLabel: 'Clinic Address',
      directionsBtn: 'Directions',
      phoneLabel: 'Phone & WhatsApp',
      hoursLabel: 'Opening Hours',
      mapTitle: 'Clinic Location',
      mapLoadBtn: 'Load Google Maps',
      mapUnavailable:
        'The clinic Google Maps embed link will appear here once configured in siteConfig.ts.',
      onlineBookingTitle: 'Book Online',
      onlineBookingText:
        'You can also view available slots directly on our online booking platform.',
      onlineBookingBtn: 'Open Online Booking',
      formTitle: 'Request an Appointment',
      formSubtitle:
        'This form prepares your WhatsApp message without storing any personal data on the website.',
      fieldName: 'Full Name *',
      fieldNamePlaceholder: 'Your full name',
      fieldPhone: 'Phone Number *',
      fieldPhonePlaceholder: 'e.g. +212 6 00 00 00 00',
      fieldService: 'Requested Care / Reason',
      fieldServiceDefault: 'Select a reason (optional)',
      fieldDate: 'Preferred Date',
      fieldMessage: 'Message',
      fieldMessagePlaceholder: 'Share your preferred time window...',
      submitBtn: 'Send Request via WhatsApp',
      submittedNote:
        'Your WhatsApp message is ready. If it did not open automatically, click below:',
      openWhatsappDirect: 'Open WhatsApp with my message',
      privacyNotice:
        'Your details are used solely to contact you back. Please do not share sensitive medical details by message.',
    },
    footer: {
      navigationTitle: 'Navigation',
      careTitle: 'Our Care',
      contactTitle: 'Contact & Hours',
      servedAreasLabel: 'Areas Served',
      legalLink: 'Legal Notice',
      medicalWarning:
        'Information on this website is general and does not replace a medical consultation. In case of an emergency, call emergency services (15).',
    },
    carePageNoticeEn:
      'Detailed treatment pages are currently written in French. Please contact Dr. Bousfiha by phone or WhatsApp for full guidance in English.',
  },
} as const;
