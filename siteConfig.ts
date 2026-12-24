export interface ReviewItem {
  id: string;
  author: string;
  date: string;
  rating: number;
  comment: string;
}

export interface StatItem {
  id: string;
  value: string;
  label: string;
  labelEn: string;
}

export interface BeforeAfterItem {
  id: string;
  title: string;
  category: string;
  beforeImage: string;
  afterImage: string;
  note: string;
}

export interface FaqItem {
  id: string;
  question: string;
  questionEn: string;
  answer: string;
  answerEn: string;
}

export const siteConfig = {
  doctorName: 'Dr Reda Bousfiha',
  brandShort: 'RB',
  specialtyLine: 'Médecine générale · Médecine esthétique & lasers · Addictologie',
  specialtyLineEn: 'General Medicine · Aesthetic Medicine & Lasers · Addictology',

  contact: {
    phoneDisplay: '06 75 35 40 48',
    phoneHref: 'tel:+212675354048',
    phone2Display: '05 35 68 12 74',
    phone2Href: 'tel:+212535681274',
    whatsappNumber: '212675354048',
    whatsappDefaultMessage: 'Bonjour Dr Bousfiha, je souhaite prendre rendez-vous.',
    whatsappHref:
      'https://wa.me/212675354048?text=Bonjour%20Dr%20Bousfiha%2C%20je%20souhaite%20prendre%20rendez-vous.',
    email: 'drbousfihareda@gmail.com',
    city: 'Fès, Maroc',
    address: 'Bureaux Bensouda, Route Ras Al Maa, Bureau n°11, 3e étage',
    accessNote: 'En face de l’Arrondissement de Bensouda. Consultations sur rendez-vous.',
    hours: [
      { day: 'Consultations', dayEn: 'Appointments', time: 'Sur rendez-vous' },
      
      
    ],
    googleMapsLink: 'https://maps.app.goo.gl/yBr9ZVetHrGRFqdm9',
    googleMapsEmbedUrl: 'https://maps.google.com/maps?q=Cabinet+Dr+Reda+Bousfiha+F%C3%A8s&hl=fr&z=16&output=embed',
    directionsLink: 'https://www.google.com/maps/dir/?api=1&destination=34.0177669,-5.0549151',
    servedAreas: 'Fès',
    // Optionnel : si renseignée, une carte « Réserver en ligne » apparaît dans la section Contact
    bookingUrl: '',
  },

  doctor: {
    orderNumber: '',
    experiencePlaceholder: '',
    quote:
      '« Prendre le temps d’écouter chaque patient est le point de départ de tout soin juste, mesuré et respectueux. »',
    quoteEn:
      '“Taking the time to listen to each patient is the starting point of thoughtful, measured, and respectful medical care.”',
    bioShort:
      'Médecin généraliste, le Dr Reda Bousfiha vous accueille au cabinet pour votre suivi médical quotidien ainsi que dans ses domaines de pratique : la médecine esthétique, les lasers médicaux et l’addictologie.',
    bioShortEn:
      'A general practitioner, Dr. Reda Bousfiha welcomes patients for primary family care as well as his areas of clinical practice: aesthetic medicine, medical lasers, and addictology.',
    bioExtended: [
      'Le Dr Reda Bousfiha exerce la médecine générale avec une attention particulière portée à l’écoute, à la prévention et à la continuité du suivi médical pour toute la famille.',
      'Sa pratique réunit également des compétences complémentaires en médecine esthétique, en lasers médicaux et en addictologie, permettant une prise en charge globale dans un cadre médical rigoureux et confidentiel.',
      'Chaque consultation débute par un échange approfondi afin de comprendre vos attentes, d’évaluer votre état de santé et de vous proposer une orientation adaptée, sans précipitation.',
    ],
    formations: [],
    languages: ['Français', 'Arabe', 'Anglais'],
    languagesEn: ['French', 'Arabic', 'English'],
  },

  socials: {
    instagram: 'https://www.instagram.com/drbousfihareda/',
    facebook: 'https://www.facebook.com/drbousfihareda',
    youtube: 'https://www.youtube.com/@drbousfihareda',
    tiktok: 'https://www.tiktok.com/@drbousfihareda',
    linkedin: '',
  },

  features: {
    // Passer à true et remplir `reviews` ci-dessous pour afficher le carrousel d'avis Google
    showReviews: true,
    // Passer à true et remplir `beforeAfterItems` pour activer la page /avant-apres et la section d'accueil
    showBeforeAfter: true,
    // Passer à true et renseigner de vraies valeurs dans `stats` pour afficher le bandeau de chiffres
    showStats: false,
  },

  // Laisser vide tant que de vrais avis ne sont pas ajoutés
  reviewsSummary: { rating: '4,7', count: 58 },
  reviews: [
    {
      id: 'avis-fatiha-bellile',
      author: 'Fatiha Bellile',
      date: 'Septembre 2026',
      rating: 5,
      comment:
        'بكل صراحة تجربة ممتازة مع الدكتور، من أول زيارة حسّيت بالاهتمام والاحترافية. نصحني وشرح ليا كلشي بكل وضوح، والحمد لله كان فعلاً فالمستوى والتعامل ديالو راقي ومريح. شكراً بزاف دكتور على النصيحة والاهتمام، ونتمنى ليك مزيد من النجاح والتوفيق. أكيد غادي ننصح بيك أي واحد محتاج طبيب مزيان ومحترف ❤️',
    },
    {
      id: 'avis-meryam-ma',
      author: 'Meryam Ma',
      date: 'Novembre 2026',
      rating: 5,
      comment:
        'دكتور في المستوى إنسان محترم والخبرة فالمجال لكن عندي ملاحظة لبنت لي في الإستقبال لا علاقة بالإحترام والتعامل ماشي لمرا لكبيرة بنت صغيرة متعجرفة عكس الدكتور انسان طيب ومتواضع',
    },
    {
      id: 'avis-rabia-jaouad',
      author: 'Rabia Jaouad',
      date: 'Octobre 2026',
      rating: 5,
      comment: 'طبيب في الاستماع و تشخيص في المستوى . الله يجزيك كل خير',
    },
  ] as ReviewItem[],

  // Section masquée tant que les valeurs restent des placeholders ou que features.showStats est false
  stats: [
    { id: 'exp', value: '[À COMPLÉTER]', label: 'Années d’exercice', labelEn: 'Years of practice' },
    { id: 'areas', value: '[À COMPLÉTER]', label: 'Domaines de prise en charge', labelEn: 'Areas of care' },
    { id: 'consult', value: '[À COMPLÉTER]', label: 'Sur rendez-vous', labelEn: 'By appointment' },
  ] as StatItem[],

  beforeAfterItems: [
    {
      id: 'projection-menton',
      title: 'Projection du menton',
      category: 'Médecine esthétique · Acide hyaluronique',
      beforeImage: '/ba-menton-avant.jpg',
      afterImage: '/ba-menton-apres.jpg',
      note: 'Résultat variable selon chaque patient.',
    },
    {
      id: 'retrait-excroissance-cutanee',
      title: 'Retrait d’une excroissance cutanée',
      category: 'Médecine esthétique · Peau',
      beforeImage: '/ba-excroissance-avant.jpg',
      afterImage: '/ba-excroissance-apres.jpg',
      note: 'Résultat variable selon chaque patient.',
    },
    {
      id: 'epilation-laser-4-seances',
      title: 'Épilation laser · 4 séances',
      category: 'Lasers médicaux · Épilation',
      beforeImage: '/ba-epilation-avant.jpg',
      afterImage: '/ba-epilation-apres.jpg',
      note: 'Résultat variable selon chaque patient.',
    },
    {
      id: 'cicatrice-laser',
      title: 'Traitement des cicatrices par laser',
      category: 'Lasers médicaux · Cicatrices',
      beforeImage: '/ba-cicatrice-avant.jpg',
      afterImage: '/ba-cicatrice-apres.jpg',
      note: 'Résultat obtenu après plusieurs séances.',
    },
    {
      id: 'taches-pigmentaires',
      title: 'Taches pigmentaires',
      category: 'Lasers médicaux · Pigmentation',
      beforeImage: '/ba-taches-avant.jpg',
      afterImage: '/ba-taches-apres.jpg',
      note: 'Les taches pigmentaires demandent un diagnostic précis.',
    },
  ] as BeforeAfterItem[],

  faq: [
    {
      id: 'rdv',
      question: 'Comment prendre rendez-vous au cabinet ?',
      questionEn: 'How can I book an appointment?',
      answer:
        'Vous pouvez demander un rendez-vous directement par WhatsApp, par téléphone au 06 75 35 40 48, ou via le formulaire de prise de contact en bas de page qui prépare votre message WhatsApp.',
      answerEn:
        'You can request an appointment directly via WhatsApp, by calling +212 675 35 40 48, or using the contact form at the bottom of the page which prepares your WhatsApp message.',
    },
    {
      id: 'premiere-consultation',
      question: 'Comment se déroule la première consultation ?',
      questionEn: 'What happens during the first consultation?',
      answer:
        'La première consultation est un temps d’échange et d’évaluation médicale. Le Dr Reda Bousfiha recueille vos antécédents, examine votre demande et répond à vos questions avant d’envisager tout soin ou suivi.',
      answerEn:
        'The first visit is dedicated to discussion and medical assessment. Dr. Reda Bousfiha reviews your medical history, listens to your needs, and answers your questions before planning any care.',
    },
    {
      id: 'confidentialite',
      question: 'La confidentialité et le secret médical sont-ils garantis ?',
      questionEn: 'Are privacy and medical confidentiality upheld?',
      answer:
        'Oui. L’ensemble des consultations — qu’il s’agisse de médecine générale, d’esthétique, de laser ou d’addictologie — est strictement couvert par le secret médical. Aucun détail médical ne doit d’ailleurs être transmis via le formulaire en ligne.',
      answerEn:
        'Yes. Every consultation—across general medicine, aesthetics, laser care, or addictology—is strictly protected by medical confidentiality. Please do not share sensitive medical details in online messages.',
    },
    {
      id: 'douleur-anesthesie',
      question: 'Les actes de médecine esthétique ou de laser sont-ils douloureux ?',
      questionEn: 'Are aesthetic or laser procedures painful?',
      answer:
        'La sensibilité varie selon les personnes et la zone concernée. Lorsque cela est indiqué, des mesures de confort ou une anesthésie locale (crème ou technique adaptée) peuvent être proposées après évaluation en consultation.',
      answerEn:
        'Sensitivity varies depending on the person and area treated. When appropriate, comfort measures or local topical anesthesia can be discussed during your medical evaluation.',
    },
    {
      id: 'nombre-seances',
      question: 'Combien de séances sont nécessaires ?',
      questionEn: 'How many sessions are needed?',
      answer:
        'Le rythme et le nombre de séances sont variables selon chaque patient, son type de peau, son motif de consultation et sa réponse individuelle. Un protocole indicatif est précisé lors de la consultation.',
      answerEn:
        'The schedule and number of sessions vary for each patient depending on skin type, clinical indication, and individual response. A tailored plan is outlined during your consultation.',
    },
    {
      id: 'suites',
      question: 'Quelles sont les suites habituelles après un soin esthétique ou laser ?',
      questionEn: 'What should I expect after an aesthetic or laser procedure?',
      answer:
        'Les suites possibles (rougeurs passagères, sensibilité locale, précautions solaires) dépendent du soin réalisé. Des consignes écrites et adaptées vous sont remises à l’issue de la séance.',
      answerEn:
        'Expected after-effects (such as temporary redness, mild sensitivity, or sun precautions) depend on the specific care performed. Tailored post-care instructions are provided at the clinic.',
    },
    {
      id: 'urgences',
      question: 'Que faire en cas d’urgence médicale ?',
      questionEn: 'What should I do in case of a medical emergency?',
      answer:
        'Le cabinet reçoit sur rendez-vous et n’assure pas la prise en charge des urgences vitales. En cas d’urgence médicale, contactez immédiatement les secours (15 / SAMU ou services d’urgence les plus proches).',
      answerEn:
        'The clinic operates by appointment and is not an emergency facility. In case of an acute medical emergency, please contact emergency services (15) immediately.',
    },
    {
      id: 'remboursement',
      question: 'Les consultations et soins sont-ils pris en charge ou remboursés ?',
      questionEn: 'Are consultations and treatments covered by insurance?',
      answer:
        'Les conditions de prise en charge dépendent de la nature de la consultation (médecine générale, suivi médical ou acte à visée esthétique) et de votre couverture. Ces informations vous sont précisées au cabinet avant toute décision.',
      answerEn:
        'Coverage depends on the nature of the visit (general medical care versus aesthetic procedures) and your individual insurance plan. Full clarity is provided during your consultation.',
    },
  ] as FaqItem[],

  legal: {
    editorName: 'Dr Reda Bousfiha',
    professionalTitle: 'Médecin',
    orderRegistration: '',
    address: 'Bureaux Bensouda, Route Ras Al Maa, Bureau n°11, 3e étage, Fès, Maroc',
    phone: '06 75 35 40 48',
    email: 'drbousfihareda@gmail.com',
    hostName: 'Cloudflare Pages (Cloudflare, Inc.)',
    hostDetails: '101 Townsend St, San Francisco, CA 94107, États-Unis — https://www.cloudflare.com',
    dataPolicy:
      'Ce site vitrine est purement informatif. Aucun dossier médical ni aucune donnée de santé n’est collecté ou stocké sur ce site. Le formulaire de demande de rendez-vous prépare uniquement un message WhatsApp sur votre appareil afin de faciliter la prise de contact.',
  },
} as const;
