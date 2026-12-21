import type { ImageAssetKey } from './images';

export type CategoryId =
  | 'medecine-generale'
  | 'medecine-esthetique'
  | 'lasers-medicaux'
  | 'addictologie';

export interface ServiceCategory {
  id: CategoryId;
  title: string;
  titleEn: string;
  tagline: string;
  taglineEn: string;
  description: string;
  descriptionEn: string;
  imageKey: ImageAssetKey;
}

export interface ServiceFaqItem {
  question: string;
  answer: string;
}

export interface MedicalService {
  slug: string;
  categoryId: CategoryId;
  title: string;
  shortTitle: string;
  shortPhrase: string;
  summary: string;
  imageKey: ImageAssetKey;
  whatIsIt: string[];
  forWho: string[];
  steps: { title: string; detail: string }[];
  precautions: string[];
  faq: ServiceFaqItem[];
  relatedSlugs: string[];
  video?: { src: string; poster: string; title: string; caption: string };
}

export const SERVICE_DISCLAIMER =
  'Ces informations sont générales et ne remplacent pas un avis médical personnalisé.';

export const serviceCategories: ServiceCategory[] = [
  {
    id: 'medecine-generale',
    title: 'Médecine générale',
    titleEn: 'General Medicine',
    tagline: 'Un médecin de proximité, à l’écoute de toute la famille.',
    taglineEn: 'A dedicated family physician attentive to every stage of life.',
    description:
      'Consultations médicales du quotidien, suivi des pathologies chroniques, prévention, bilans de santé et vaccinations dans un cadre attentif.',
    descriptionEn:
      'Day-to-day consultations, chronic condition follow-up, preventive check-ups, and vaccinations in an attentive setting.',
    imageKey: 'categoryGeneralMedicine',
  },
  {
    id: 'medecine-esthetique',
    title: 'Médecine esthétique',
    titleEn: 'Aesthetic Medicine',
    tagline: 'Des résultats naturels, dans le respect de votre visage.',
    taglineEn: 'Measured, natural-looking care tailored to your facial harmony.',
    description:
      'Actes médicaux visant à préserver l’harmonie du visage et la qualité de la peau, toujours précédés d’une évaluation médicale individualisée.',
    descriptionEn:
      'Medical procedures designed to support skin quality and natural facial balance, always preceded by an individual medical assessment.',
    imageKey: 'categoryAestheticMedicine',
  },
  {
    id: 'lasers-medicaux',
    title: 'Lasers médicaux',
    titleEn: 'Medical Lasers',
    tagline: 'Précision et sécurité, adaptées à chaque type de peau.',
    taglineEn: 'Clinical precision and safety adapted to each skin phototype.',
    description:
      'Prise en charge par dispositifs médicaux paramétrés selon votre phototype et votre indication, après examen clinique préalable.',
    descriptionEn:
      'Medical laser care calibrated to your skin phototype and clinical indication after an initial medical examination.',
    imageKey: 'categoryMedicalLasers',
  },
  {
    id: 'addictologie',
    title: 'Addictologie',
    titleEn: 'Addictology',
    tagline: 'Un accompagnement confidentiel, sans jugement.',
    taglineEn: 'Confidential, compassionate, non-judgmental medical support.',
    description:
      'Un espace d’écoute protégé par le secret médical pour faire le point sur une consommation ou un comportement, à votre rythme.',
    descriptionEn:
      'A confidential space protected by medical secrecy to address substance use or behavioral habits at your own pace.',
    imageKey: 'categoryAddictology',
  },
];

export const services: MedicalService[] = [
  // =========================================================================
  // 1. MÉDECINE GÉNÉRALE
  // =========================================================================
  {
    slug: 'consultation-medecine-generale',
    categoryId: 'medecine-generale',
    title: 'Consultation de médecine générale',
    shortTitle: 'Consultation générale',
    shortPhrase: 'Prise en charge des affections courantes pour adultes et enfants.',
    summary:
      'Écoute, examen clinique complet et orientation thérapeutique adaptée pour les motifs médicaux du quotidien.',
    imageKey: 'categoryGeneralMedicine',
    whatIsIt: [
      'La consultation de médecine générale constitue le premier recours pour évaluer un symptôme aigu, une douleur, une infection courante, une fatigue persistante ou une question de santé globale.',
      'Le Dr Reda Bousfiha prend le temps d’analyser votre motif de consultation dans son ensemble afin de poser un diagnostic clinique rigoureux et de prescrire, si nécessaire, des examens complémentaires ou un traitement adapté.',
    ],
    forWho: [
      'Adultes, adolescents, enfants et seniors souhaitant un avis médical de proximité.',
      'Patients présentant des symptômes aigus (fièvre, troubles ORL, douleurs articulaires ou digestives, affections cutanées courantes).',
      'Personnes recherchant un suivi médical régulier et coordonné.',
    ],
    steps: [
      {
        title: 'Recueil des antécédents et échange',
        detail: 'Écoute de vos symptômes, de votre mode de vie et de vos traitements en cours.',
      },
      {
        title: 'Examen clinique attentif',
        detail: 'Auscultation et prise des constantes adaptées à votre situation.',
      },
      {
        title: 'Explications et conduite à tenir',
        detail: 'Remise d’une ordonnance si indiquée, demande d’examens ou orientation vers un confrère si nécessaire.',
      },
    ],
    precautions: [
      'Le cabinet reçoit sur rendez-vous et ne remplace pas un service d’urgences hospitalières.',
      'En cas de détresse vitale, douleur thoracique aiguë ou malaise grave, appelez immédiatement les secours (15).',
      'Apportez vos ordonnances récentes et derniers résultats d’analyses lors de votre venue.',
    ],
    faq: [
      {
        question: 'Les enfants sont-ils reçus en consultation ?',
        answer:
          'Oui, la médecine générale s’adresse à toute la famille, des nourrissons et enfants aux personnes âgées, sur rendez-vous.',
      },
      {
        question: 'Dois-je apporter mon dossier médical ?',
        answer:
          'Oui, vos anciens bilans biologiques, comptes rendus d’imagerie et traitements habituels facilitent l’évaluation clinique.',
      },
    ],
    relatedSlugs: [
      'suivi-maladies-chroniques',
      'bilan-sante-prevention',
      'certificats-medicaux-vaccinations',
    ],
  },
  {
    slug: 'suivi-maladies-chroniques',
    categoryId: 'medecine-generale',
    title: 'Suivi des maladies chroniques',
    shortTitle: 'Maladies chroniques',
    shortPhrase: 'Accompagnement régulier : diabète, hypertension, cholestérol, asthme…',
    summary:
      'Surveillance clinique, biologique et thérapeutique au long cours pour préserver votre équilibre et prévenir les complications.',
    imageKey: 'categoryGeneralMedicine',
    whatIsIt: [
      'Le suivi des pathologies chroniques (diabète, hypertension artérielle, dyslipidémies, asthme, troubles thyroïdiens ou bronchopneumopathie) nécessite une vigilance régulière et un ajustement progressif des mesures hygiéno-diététiques et médicamenteuses.',
      'L’objectif est de stabiliser vos paramètres de santé dans la durée tout en préservant votre qualité de vie quotidienne.',
    ],
    forWho: [
      'Patients vivant avec un diabète de type 2, une hypertension artérielle, un excès de cholestérol ou de l’asthme.',
      'Personnes nécessitant un renouvellement et une réévaluation régulière de leur traitement de fond.',
    ],
    steps: [
      {
        title: 'Point sur l’évolution clinique',
        detail: 'Évaluation de la tolérance du traitement, de la tension artérielle ou du contrôle respiratoire et métabolique.',
      },
      {
        title: 'Lecture des bilans de suivi',
        detail: 'Analyse de vos prises de sang (HbA1c, bilan lipidique, fonction rénale) et examens complémentaires.',
      },
      {
        title: 'Adaptation personnalisée',
        detail: 'Ajustement du traitement et conseils pratiques d’alimentation, d’activité physique et de prévention.',
      },
    ],
    precautions: [
      'N’interrompez jamais un traitement chronique sans avis médical préalable.',
      'La fréquence des visites de contrôle est variable selon chaque patient et précisée lors de la consultation.',
    ],
    faq: [
      {
        question: 'À quelle fréquence faut-il consulter pour une maladie chronique ?',
        answer:
          'La périodicité est variable selon chaque patient et l’équilibre de la pathologie ; elle est définie avec vous lors de la consultation.',
      },
      {
        question: 'Le suivi inclut-il la coordination avec d’autres médecins ?',
        answer:
          'Oui, un courrier médical et des échanges coordonnés peuvent être réalisés avec les autres professionnels impliqués dans votre parcours.',
      },
    ],
    relatedSlugs: [
      'consultation-medecine-generale',
      'bilan-sante-prevention',
      'sevrage-tabagique',
    ],
  },
  {
    slug: 'bilan-sante-prevention',
    categoryId: 'medecine-generale',
    title: 'Bilan de santé & prévention',
    shortTitle: 'Bilan & prévention',
    shortPhrase: 'Évaluation globale, dépistages et conseils personnalisés.',
    summary:
      'Un rendez-vous dédié à la prévention pour faire le point sur vos facteurs de risque, vos bilans biologiques et votre hygiène de vie.',
    imageKey: 'categoryGeneralMedicine',
    whatIsIt: [
      'Le bilan de santé préventif permet d’évaluer votre état de santé général en dehors de toute urgence ou symptôme aigu.',
      'Il vise à repérer précocement d’éventuels déséquilibres (cardiovasculaires, métaboliques, nutritionnels ou liés à l’âge) et à mettre en place des actions de prévention adaptées.',
    ],
    forWho: [
      'Adultes souhaitant effectuer un point annuel complet sur leur santé.',
      'Personnes ayant des antécédents familiaux nécessitant une surveillance préventive ciblée.',
    ],
    steps: [
      {
        title: 'Entretien préventif complet',
        detail: 'Revue des antécédents personnels et familiaux, sommeil, stress, alimentation et activité physique.',
      },
      {
        title: 'Examen physique et mesures',
        detail: 'Contrôle de la pression artérielle, examen cardiovasculaire, respiratoire et cutané.',
      },
      {
        title: 'Prescription de bilan ciblé',
        detail: 'Analyses biologiques et dépistages recommandés selon votre âge et votre profil.',
      },
    ],
    precautions: [
      'Certains bilans sanguins demandent d’être à jeun ; le Dr Bousfiha vous l’indiquera lors de la prescription.',
      'Les recommandations de dépistage sont adaptées à chaque patient selon les référentiels médicaux.',
    ],
    faq: [
      {
        question: 'Faut-il déjà avoir des analyses avant le bilan ?',
        answer:
          'Ce n’est pas indispensable. Si vous avez des résultats datant de moins d’un an, pensez toutefois à les apporter.',
      },
      {
        question: 'Ce bilan aborde-t-il aussi le mode de vie et le tabac ?',
        answer:
          'Oui, la prévention englobe l’hygiène de vie, le sommeil, la nutrition et l’accompagnement vers l’arrêt du tabac si vous le souhaitez.',
      },
    ],
    relatedSlugs: [
      'consultation-medecine-generale',
      'suivi-maladies-chroniques',
      'certificats-medicaux-vaccinations',
    ],
  },
  {
    slug: 'certificats-medicaux-vaccinations',
    categoryId: 'medecine-generale',
    title: 'Certificats médicaux & vaccinations',
    shortTitle: 'Certificats & vaccins',
    shortPhrase: 'Aptitude sportive, dossiers administratifs et rappels vaccinaux.',
    summary:
      'Vérification de votre aptitude médicale après examen clinique et mise à jour du calendrier vaccinal pour enfants et adultes.',
    imageKey: 'categoryGeneralMedicine',
    whatIsIt: [
      'La délivrance d’un certificat médical (pratique sportive, aptitude professionnelle, dossier scolaire ou administratif) repose systématiquement sur un examen clinique préalable sérieux.',
      'La consultation permet également de vérifier votre statut vaccinal et de programmer les rappels ou vaccinations nécessaires selon l’âge ou un projet de voyage.',
    ],
    forWho: [
      'Enfants, adolescents et adultes inscrits en club sportif ou en compétition.',
      'Personnes ayant besoin d’un certificat réglementaire ou d’une mise à jour vaccinale.',
    ],
    steps: [
      {
        title: 'Vérification du dossier et du carnet',
        detail: 'Contrôle des antécédents médicaux, cardiaques et du carnet de vaccination.',
      },
      {
        title: 'Examen clinique complet',
        detail: 'Évaluation cardiaque, tensionnelle et ostéo-articulaire avant toute attestation.',
      },
      {
        title: 'Rédaction ou acte vaccinal',
        detail: 'Remise du certificat médical lorsque l’état de santé le permet, ou réalisation/prescription du vaccin.',
      },
    ],
    precautions: [
      'Un certificat médical ne peut être établi qu’à l’issue d’un examen physique en présentiel.',
      'Des examens complémentaires (comme un électrocardiogramme ou un bilan) peuvent être demandés selon votre âge et l’intensité sportive.',
    ],
    faq: [
      {
        question: 'Le médecin fournit-il les vaccins sur place ?',
        answer:
          'Selon les vaccins, une ordonnance peut être remise pour retrait en pharmacie avant injection au cabinet ; précisez votre demande lors de la prise de rendez-vous.',
      },
      {
        question: 'Que faut-il apporter pour un certificat sportif ?',
        answer:
          'Apportez le formulaire éventuel de votre fédération ou club ainsi que votre carnet de santé ou dossier médical.',
      },
    ],
    relatedSlugs: [
      'consultation-medecine-generale',
      'bilan-sante-prevention',
      'suivi-maladies-chroniques',
    ],
  },

  // =========================================================================
  // 2. MÉDECINE ESTHÉTIQUE
  // =========================================================================
  {
    slug: 'toxine-botulique',
    categoryId: 'medecine-esthetique',
    title: 'Toxine botulique (rides d’expression)',
    shortTitle: 'Toxine botulique',
    shortPhrase: 'Détente mesurée du haut du visage tout en conservant vos expressions.',
    summary:
      'Traitement médical ciblé visant à atténuer les rides d’expression du tiers supérieur du visage de façon naturelle et équilibrée.',
    imageKey: 'categoryAestheticMedicine',
    whatIsIt: [
      'La toxine botulique à usage médical permet de relâcher de manière ciblée et réversible certains muscles responsables des rides dynamiques (ride du lion entre les sourcils, rides du front, patte d’oie).',
      'L’approche du Dr Reda Bousfiha privilégie la modération afin d’adoucir les traits marqués par la contraction musculaire sans figer le regard ni l’expressivité du visage.',
    ],
    forWho: [
      'Femmes et hommes gênés par des rides d’expression donnant un air fatigué, soucieux ou sévère.',
      'Patients souhaitant une approche préventive ou correctrice douce, après évaluation médicale.',
    ],
    steps: [
      {
        title: 'Analyse dynamique du visage',
        detail: 'Observation de vos expressions au repos et en mouvement, et recherche de contre-indications.',
      },
      {
        title: 'Repérage précis des points',
        detail: 'Définition des zones et du dosage adaptés à votre anatomie musculaire.',
      },
      {
        title: 'Micro-injections ciblées',
        detail: 'Acte réalisé au cabinet avec aiguilles très fines, suivi de consignes post-acte.',
      },
      {
        title: 'Visite de contrôle',
        detail: 'Réévaluation programmée après l’installation progressive de l’effet pour vérifier l’harmonie.',
      },
    ],
    precautions: [
      'Contre-indications évaluées en consultation : grossesse, allaitement, certaines maladies neuromusculaires, infection cutanée locale ou prise de certains médicaments.',
      'L’effet est temporaire et sa durée est variable selon chaque patient ; elle est précisée lors de la consultation.',
      'Éviter de masser la zone, le sport intense et la chaleur excessive dans les heures suivant la séance.',
    ],
    faq: [
      {
        question: 'Mon visage risque-t-il de paraître figé ?',
        answer:
          'L’objectif du dosage progressif et personnalisé est au contraire de préserver la mobilité naturelle de vos expressions tout en reposant les traits.',
      },
      {
        question: 'Quand observe-t-on l’effet et combien de temps dure-t-il ?',
        answer:
          'L’effet s’installe progressivement en quelques jours et reste temporaire ; son maintien est variable selon chaque patient et précisé lors de la consultation.',
      },
    ],
    relatedSlugs: [
      'acide-hyaluronique',
      'mesotherapie-skin-boosters',
      'peelings-microneedling',
    ],
  },
  {
    slug: 'acide-hyaluronique',
    categoryId: 'medecine-esthetique',
    title: 'Acide hyaluronique (comblement et volumes)',
    shortTitle: 'Acide hyaluronique',
    shortPhrase: 'Restauration des volumes et comblement des sillons en douceur.',
    summary:
      'Injections médicales de gel résorbable pour soutenir les volumes du visage, atténuer les plis et préserver l’équilibre des traits.',
    imageKey: 'categoryAestheticMedicine',
    whatIsIt: [
      'L’acide hyaluronique est une molécule naturellement présente dans le derme qui contribue à l’hydratation et au maintien des tissus.',
      'Sous forme de gel médical résorbable de différentes densités, il peut être utilisé pour combler certains sillons, restaurer un soutien discret des volumes ou réhydrater les lèvres et le bas du visage, dans le respect des proportions naturelles.',
    ],
    forWho: [
      'Patients présentant une perte de volume liée au temps, des sillons marqués ou un relâchement modéré.',
      'Personnes souhaitant un embellissement subtil des contours sans chirurgie ni transformation excessive.',
    ],
    steps: [
      {
        title: 'Consultation morphologique',
        detail: 'Évaluation globale de l’architecture du visage, antécédents d’injections et information détaillée.',
      },
      {
        title: 'Préparation et confort',
        detail: 'Désinfection rigoureuse et application éventuelle d’une crème anesthésiante locale.',
      },
      {
        title: 'Injection maîtrisée',
        detail: 'Mise en place précise à la micro-canule ou à l’aiguille fine selon la zone traitée.',
      },
      {
        title: 'Suivi post-acte',
        detail: 'Conseils pour limiter un éventuel œdème ou ecchymose transitoire.',
      },
    ],
    precautions: [
      'Contre-indications évaluées en consultation : grossesse, allaitement, maladies auto-immunes évolutives, infection locale ou antécédents d’allergie sévère.',
      'Des rougeurs, un gonflement modéré ou de petits bleus passagers peuvent apparaître pendant quelques jours.',
      'La tenue du produit résorbable est variable selon chaque patient et la zone traitée, précisée lors de la consultation.',
    ],
    faq: [
      {
        question: 'Le résultat est-il réversible ?',
        answer:
          'Oui, l’acide hyaluronique est un produit progressivement résorbable par l’organisme et peut, en cas d’indication médicale, être dissous par une enzyme spécifique.',
      },
      {
        question: 'Puis-je reprendre mes activités le jour même ?',
        answer:
          'Dans la majorité des cas oui, en tenant compte d’un possible léger gonflement ou de petites marques transitoires selon la zone.',
      },
    ],
    relatedSlugs: [
      'toxine-botulique',
      'mesotherapie-skin-boosters',
      'prp-visage-cuir-chevelu',
    ],
  },
  {
    slug: 'mesotherapie-skin-boosters',
    categoryId: 'medecine-esthetique',
    title: 'Mésothérapie & skin boosters',
    shortTitle: 'Mésothérapie & skin boosters',
    shortPhrase: 'Hydratation profonde et éclat progressif du derme.',
    summary:
      'Micro-injections superficielles de complexes nutritifs ou d’acide hyaluronique fluide pour soutenir la souplesse et la qualité cutanée.',
    imageKey: 'categoryAestheticMedicine',
    whatIsIt: [
      'La mésothérapie esthétique consiste à délivrer dans le derme superficiel un mélange de vitamines, minéraux, acides aminés et acide hyaluronique non réticulé.',
      'Les skin boosters utilisent un acide hyaluronique fluide spécifiquement conçu pour capter l’eau en profondeur, améliorant l’hydratation, l’élasticité et la texture de la peau sans créer de volume.',
    ],
    forWho: [
      'Peaux déshydratées, ternes, exposées au stress oxydatif, au soleil ou au tabac.',
      'Zones fines et délicates : visage, cou, décolleté et dos des mains.',
    ],
    steps: [
      {
        title: 'Diagnostic cutané',
        detail: 'Évaluation de l’état d’hydratation, de la finesse du derme et choix de la formule adaptée.',
      },
      {
        title: 'Préparation de la peau',
        detail: 'Nettoyage, asepsie et application possible d’un topique apaisant ou anesthésiant.',
      },
      {
        title: 'Micro-papules superficielles',
        detail: 'Administration homogène sur l’ensemble de la zone à traiter.',
      },
    ],
    precautions: [
      'Contre-indications évaluées en consultation : grossesse, allaitement, lésions cutanées actives, troubles de la coagulation ou allergie connue à un composant.',
      'De petites rougeurs ou papules discrètes peuvent persister 24 à 48 heures selon la réactivité cutanée.',
      'Le rythme des séances est variable selon chaque patient et précisé lors de la consultation.',
    ],
    faq: [
      {
        question: 'Les skin boosters modifient-ils les traits du visage ?',
        answer:
          'Non, contrairement aux gels de comblement volumateurs, ils hydratent le derme en profondeur sans modifier les volumes ni les expressions.',
      },
      {
        question: 'Combien de séances prévoir ?',
        answer:
          'Un protocole d’attaque puis d’entretien est souvent envisagé, mais le nombre exact de séances est variable selon chaque patient et précisé lors de la consultation.',
      },
    ],
    video: {
      src: '/skinbooster-ramadan.mp4',
      poster: '/skinbooster-ramadan.jpg',
      title: 'Préparer sa peau avant Ramadan',
      caption: 'Séance de skinbooster au cabinet du Dr Reda Bousfiha : hydrater la peau en profondeur, lisser les ridules et redonner de l’éclat.',
    },
    relatedSlugs: [
      'peelings-microneedling',
      'prp-visage-cuir-chevelu',
      'acide-hyaluronique',
    ],
  },
  {
    slug: 'prp-visage-cuir-chevelu',
    categoryId: 'medecine-esthetique',
    title: 'PRP, plasma riche en plaquettes (visage et cuir chevelu)',
    shortTitle: 'PRP visage & cheveux',
    shortPhrase: 'Bio-stimulation autologue à partir de votre propre plasma.',
    summary:
      'Technique médicale utilisant les plaquettes issues d’une prise de sang du patient pour accompagner la vitalité cutanée ou capillaire.',
    imageKey: 'categoryAestheticMedicine',
    whatIsIt: [
      'Le PRP (Plasma Riche en Plaquettes) est obtenu à partir d’un prélèvement sanguin réalisé au cabinet, suivi d’une centrifugation stérile permettant d’isoler le plasma concentré en plaquettes et facteurs de croissance autologues.',
      'Appliqué au visage ou au cuir chevelu, il vise à soutenir la microcirculation et les mécanismes physiologiques de régénération tissulaire.',
    ],
    forWho: [
      'Patients recherchant une approche autologue (sans produit synthétique) pour la qualité de peau du visage, du cou ou du contour des yeux.',
      'Personnes présentant une chute de cheveux diffuse ou une perte de densité capillaire débutante à modérée, après bilan médical.',
    ],
    steps: [
      {
        title: 'Bilan médical préalable',
        detail: 'Recherche des causes éventuelles de chute capillaire ou évaluation cutanée, et vérification de l’absence de contre-indication.',
      },
      {
        title: 'Prélèvement et centrifugation',
        detail: 'Prise de sang simple en circuit fermé stérile pour préparer le concentré plaquettaire.',
      },
      {
        title: 'Micro-injections ciblées',
        detail: 'Application sur la zone définie, avec protocole d’asepsie médicale stricte.',
      },
    ],
    precautions: [
      'Contre-indications évaluées en consultation : troubles plaquettaires ou de la coagulation, anémie sévère, infection active, grossesse, prise d’anticoagulants ou certains antécédents oncologiques.',
      'La réponse au traitement et le nombre de séances sont variables selon chaque patient, précisés lors de la consultation.',
    ],
    faq: [
      {
        question: 'Y a-t-il un risque d’allergie avec le PRP ?',
        answer:
          'Le PRP étant issu de votre propre sang (autologue), le risque de réaction allergique au produit injecté est très faible.',
      },
      {
        question: 'Le PRP suffit-il en cas de calvitie avancée ?',
        answer:
          'L’indication dépend de la présence de follicules actifs et des causes de l’alopécie ; une consultation permet d’évaluer si cette approche est pertinente dans votre cas.',
      },
    ],
    relatedSlugs: [
      'mesotherapie-skin-boosters',
      'peelings-microneedling',
      'bilan-sante-prevention',
    ],
  },
  {
    slug: 'peelings-microneedling',
    categoryId: 'medecine-esthetique',
    title: 'Peelings & microneedling',
    shortTitle: 'Peelings & microneedling',
    shortPhrase: 'Renouvellement cutané contrôlé, grain de peau et éclat.',
    summary:
      'Soins médicaux visant à stimuler le renouvellement de l’épiderme et du derme superficiel pour homogénéiser le teint et affiner le grain de peau.',
    imageKey: 'categoryAestheticMedicine',
    whatIsIt: [
      'Les peelings médicaux utilisent des solutions exfoliantes dosées (acides de fruits, acide trichloroacétique ou formules dépigmentantes) pour renouveler les couches superficielles de la peau de façon contrôlée.',
      'Le microneedling emploie un dispositif stérile de micro-aiguilles créant de fins micro-canaux afin de stimuler la synthèse collagénique et d’optimiser l’application d’actifs adaptés.',
    ],
    forWho: [
      'Teints ternes, pores dilatés, irrégularités de texture, petites ridules ou marques post-acné superficielles.',
      'Patients souhaitant entretenir la qualité de leur peau selon leur phototype.',
    ],
    steps: [
      {
        title: 'Évaluation du phototype',
        detail: 'Choix de la profondeur du peeling ou de la longueur des micro-aiguilles selon votre peau.',
      },
      {
        title: 'Soin médical au cabinet',
        detail: 'Application contrôlée du peeling ou passage du dispositif de microneedling en conditions stériles.',
      },
      {
        title: 'Phase apaisante et protection',
        detail: 'Soin réparateur et remise de consignes strictes de photoprotection.',
      },
    ],
    precautions: [
      'Contre-indications évaluées en consultation : poussée d’herpès, eczéma ou acné inflammatoire sévère non contrôlée, grossesse (selon actifs), traitement récent par isotrétinoïne, exposition solaire récente.',
      'Une desquamation fine ou des rougeurs transitoires peuvent survenir pendant quelques jours.',
      'Une protection solaire rigoureuse est indispensable après le soin.',
    ],
    faq: [
      {
        question: 'Peut-on réaliser ces soins sur peau mate ou foncée ?',
        answer:
          'Oui, certains peelings doux et protocoles de microneedling adaptés peuvent être envisagés après évaluation minutieuse de votre phototype pour limiter tout risque pigmentaire.',
      },
      {
        question: 'Quelle saison est la plus adaptée ?',
        answer:
          'Les périodes de moindre ensoleillement sont souvent privilégiées pour certains peelings ; le protocole est défini lors de la consultation.',
      },
    ],
    video: {
      src: '/hydrafacial-carbonpeel.mp4',
      poster: '/hydrafacial-carbonpeel.jpg',
      title: 'Hydrafacial et Carbon Peel',
      caption: 'Un moment de soin du visage au cabinet du Dr Reda Bousfiha : Hydrafacial et Carbon Peel.',
    },
    relatedSlugs: [
      'taches-pigmentaires-melasma',
      'cicatrices-acne-vergetures',
      'mesotherapie-skin-boosters',
    ],
  },

  // =========================================================================
  // 3. LASERS MÉDICAUX
  // =========================================================================
  {
    slug: 'epilation-laser',
    categoryId: 'lasers-medicaux',
    title: 'Épilation laser',
    shortTitle: 'Épilation laser',
    shortPhrase: 'Réduction durable de la pilosité adaptée à votre phototype.',
    summary:
      'Acte médical utilisant un faisceau lumineux ciblant sélectivement la mélanine du follicule pileux, sous contrôle médical.',
    imageKey: 'categoryMedicalLasers',
    whatIsIt: [
      'L’épilation laser médicale repose sur le principe de la photothermolyse sélective : la lumière émise par le laser cible le pigment du poil pour altérer sa capacité de repousse tout en préservant les tissus environnants.',
      'Le choix de la longueur d’onde et le réglage des paramètres sont ajustés médicalement selon la couleur de votre peau (phototype) et les caractéristiques du poil.',
    ],
    forWho: [
      'Femmes et hommes souhaitant réduire durablement la pilosité du visage ou du corps (aisselles, maillot, jambes, dos, torse…).',
      'Patients souffrant de poils incarnés ou d’irritations répétées liées au rasage ou à l’épilation mécanique.',
    ],
    steps: [
      {
        title: 'Consultation préalable et phototype',
        detail: 'Vérification de la zone, du type de poil, des traitements médicamenteux et réalisation éventuelle d’un test.',
      },
      {
        title: 'Séance sous protection oculaire',
        detail: 'Port obligatoire de lunettes de protection, balayage précis et refroidissement cutané intégré.',
      },
      {
        title: 'Suivi et espacement des séances',
        detail: 'Planification en fonction du cycle pilaire ; le nombre de séances est variable selon chaque patient.',
      },
    ],
    precautions: [
      'Contre-indications évaluées en consultation : peau récemment bronzée ou exposée au soleil, médicaments photosensibilisants, grossesse par principe de précaution, lésion cutanée sur la zone.',
      'Le laser agit sur les poils contenant du pigment ; les poils blancs, très blonds ou roux répondent peu ou pas.',
      'Ne pas épiler à la cire ou à la pince entre les séances (rasage uniquement selon les consignes remises).',
    ],
    faq: [
      {
        question: 'Combien de séances d’épilation laser faut-il prévoir ?',
        answer:
          'Le nombre de séances est variable selon chaque patient, la zone traitée, l’âge et l’équilibre hormonal ; il est précisé lors de la consultation.',
      },
      {
        question: 'Le laser convient-il aux peaux mates ou foncées ?',
        answer:
          'Une évaluation du phototype permet de sélectionner la technologie et les réglages adaptés en toute sécurité, ou de différer si la peau est bronzée.',
      },
    ],
    relatedSlugs: [
      'couperose-lesions-vasculaires',
      'taches-pigmentaires-melasma',
      'cicatrices-acne-vergetures',
    ],
  },
  {
    slug: 'detatouage-laser',
    categoryId: 'lasers-medicaux',
    title: 'Détatouage laser',
    shortTitle: 'Détatouage laser',
    shortPhrase: 'Fragmentation progressive des pigments d’encre sous contrôle médical.',
    summary:
      'Atténuation progressive d’un tatouage par impulsions laser ultra-courtes permettant à l’organisme d’éliminer graduellement les pigments.',
    imageKey: 'categoryMedicalLasers',
    whatIsIt: [
      'Le détatouage médical utilise des impulsions laser très brèves qui fragmentent les particules d’encre situées dans le derme en microparticules, ensuite éliminées progressivement par les macrophages de l’organisme.',
      'L’évolution dépend de l’ancienneté du tatouage, de la profondeur et de la densité de l’encre ainsi que des couleurs présentes.',
    ],
    forWho: [
      'Personnes souhaitant estomper ou effacer un tatouage professionnel, amateur ou un maquillage semi-permanent devenu indésirable.',
      'Patients cherchant une prise en charge médicale sécurisée pour limiter le risque cicatriciel.',
    ],
    steps: [
      {
        title: 'Examen du tatouage',
        detail: 'Analyse des couleurs, de la taille, de la localisation et de l’état cutané.',
      },
      {
        title: 'Séance laser et confort',
        detail: 'Application possible d’une crème anesthésiante préalable, protection oculaire et passage précis.',
      },
      {
        title: 'Cicatrisation entre les séances',
        detail: 'Soins locaux apaisants et délai de repos cutané indispensable de plusieurs semaines avant la séance suivante.',
      },
    ],
    precautions: [
      'Contre-indications évaluées en consultation : bronzage récent, grossesse, troubles de la cicatrisation, tatouage très récent ou infection cutanée.',
      'Certaines teintes claires ou encres spécifiques peuvent s’atténuer plus lentement ; le nombre de séances est variable selon chaque patient.',
      'Protection solaire stricte impérative pendant toute la durée du parcours.',
    ],
    faq: [
      {
        question: 'Toutes les couleurs disparaissent-elles de la même manière ?',
        answer:
          'Les encres foncées (noir, bleu foncé) répondent généralement plus vite que certaines couleurs claires ou mélangées ; une évaluation en consultation permet d’estimer la réponse attendue.',
      },
      {
        question: 'Quelle est la durée totale du détatouage ?',
        answer:
          'Elle est variable selon chaque patient et chaque tatouage, car il faut respecter un intervalle de cicatrisation suffisant entre chaque séance.',
      },
    ],
    video: {
      src: '/detatouage-sourcils.mp4',
      poster: '/detatouage-sourcils.jpg',
      title: 'Détatouage des sourcils au laser',
      caption: 'Séance de détatouage des sourcils au laser médical, réalisée au cabinet du Dr Reda Bousfiha.',
    },
    relatedSlugs: [
      'taches-pigmentaires-melasma',
      'cicatrices-acne-vergetures',
      'epilation-laser',
    ],
  },
  {
    slug: 'taches-pigmentaires-melasma',
    categoryId: 'lasers-medicaux',
    title: 'Taches pigmentaires & mélasma',
    shortTitle: 'Taches & mélasma',
    shortPhrase: 'Prise en charge prudente des taches solaires et troubles pigmentaires.',
    summary:
      'Diagnostic dermatologique clinique préalable pour distinguer lentigos solaires, marques post-inflammatoires et mélasma avant tout traitement.',
    imageKey: 'categoryMedicalLasers',
    whatIsIt: [
      'Les taches brunes du visage, du décolleté ou des mains regroupent des réalités médicales distinctes : lentigos solaires, hyperpigmentations post-inflammatoires ou mélasma.',
      'Parce que chaque trouble pigmentaire réagit différemment à la lumière et à la chaleur, une évaluation médicale attentive détermine s’il faut privilégier un laser spécifique, un peeling dépigmentant, un soin topique ou une combinaison prudente.',
    ],
    forWho: [
      'Patients gênés par des taches liées à l’exposition solaire (lentigos), au vieillissement cutané ou à d’anciennes lésions.',
      'Personnes présentant un mélasma nécessitant une approche mesurée et suivie dans la durée.',
    ],
    steps: [
      {
        title: 'Examen clinique de la lésion',
        detail: 'Vérification de la nature bénigne de chaque tache avant toute intervention esthétique ou laser.',
      },
      {
        title: 'Plan de prise en charge ciblé',
        detail: 'Choix de la technique adaptée (laser pigmentaire, peeling ou protocole combiné).',
      },
      {
        title: 'Prévention des récidives',
        detail: 'Accompagnement cosmétique et photoprotection quotidienne adaptée à votre peau.',
      },
    ],
    precautions: [
      'Toute lésion pigmentaire suspecte ou atypique est orientée vers un avis dermatologique et une analyse avant tout geste.',
      'Le mélasma est sensible à la chaleur, aux hormones et aux UV : le risque de rebond pigmentaire impose une grande prudence et une protection solaire rigoureuse.',
      'Le nombre de séances et l’atténuation obtenue sont variables selon chaque patient.',
    ],
    faq: [
      {
        question: 'Le laser convient-il toujours pour le mélasma ?',
        answer:
          'Pas systématiquement : certains mélasmas répondent mieux à des soins dépigmentants ou peelings très doux, car une stimulation thermique trop forte peut accentuer la pigmentation.',
      },
      {
        question: 'Les taches peuvent-elles revenir après traitement ?',
        answer:
          'Sans protection solaire régulière, de nouvelles taches solaires ou une réactivation pigmentaire peuvent apparaître.',
      },
    ],
    relatedSlugs: [
      'peelings-microneedling',
      'couperose-lesions-vasculaires',
      'cicatrices-acne-vergetures',
    ],
  },
  {
    slug: 'cicatrices-acne-vergetures',
    categoryId: 'lasers-medicaux',
    title: 'Cicatrices, acné & vergetures',
    shortTitle: 'Cicatrices & vergetures',
    shortPhrase: 'Remodelage progressif de la texture cutanée par laser ou techniques combinées.',
    summary:
      'Protocoles médicaux visant à atténuer l’aspect des cicatrices d’acné, cicatrices post-traumatiques ou vergetures selon leur stade.',
    imageKey: 'categoryMedicalLasers',
    whatIsIt: [
      'Les lasers médicaux de remodelage (et parfois leur association avec le microneedling ou des peelings ciblés) créent des zones de stimulation dermique contrôlée destinées à favoriser le renouvellement du collagène.',
      'Cette approche permet d’adoucir progressivement les irrégularités de relief, les cicatrices d’acné anciennes ou l’aspect des vergetures récentes ou matures.',
    ],
    forWho: [
      'Patients présentant des cicatrices résiduelles d’acné une fois les poussées inflammatoires stabilisées.',
      'Personnes souhaitant améliorer l’aspect de cicatrices chirurgicales, traumatiques ou de vergetures.',
    ],
    steps: [
      {
        title: 'Analyse du relief et de la couleur',
        detail: 'Distinction entre cicatrices creuses, érythémateuses, hypertrophiques et vergetures rouges ou blanches.',
      },
      {
        title: 'Séance de remodelage',
        detail: 'Paramétrage précis selon le phototype et la tolérance cutanée, avec mesures d’apaisement.',
      },
      {
        title: 'Réparation cutanée',
        detail: 'Soins cicatrisants et suivi évolutif entre chaque séance.',
      },
    ],
    precautions: [
      'Une acné active sévère doit être prise en charge médicalement avant d’envisager le traitement des cicatrices.',
      'Contre-indications évaluées en consultation : isotrétinoïne récente, grossesse, exposition solaire récente, tendance aux chéloïdes.',
      'L’amélioration est progressive et variable selon chaque patient ; elle est précisée lors de la consultation.',
    ],
    faq: [
      {
        question: 'Les cicatrices disparaissent-elles complètement ?',
        answer:
          'L’objectif est d’atténuer et d’harmoniser le relief et la teinte de la peau ; le degré d’amélioration est variable selon chaque patient et la profondeur initiale.',
      },
      {
        question: 'Y a-t-il une éviction sociale après une séance ?',
        answer:
          'Une rougeur ou une sensation d’échauffement modérée pendant quelques jours est possible selon l’intensité du protocole retenu.',
      },
    ],
    relatedSlugs: [
      'peelings-microneedling',
      'taches-pigmentaires-melasma',
      'prp-visage-cuir-chevelu',
    ],
  },
  {
    slug: 'couperose-lesions-vasculaires',
    categoryId: 'lasers-medicaux',
    title: 'Couperose & lésions vasculaires',
    shortTitle: 'Couperose & vasculaire',
    shortPhrase: 'Ciblage des rougeurs diffuses, petits vaisseaux et télangiectasies.',
    summary:
      'Traitement par laser vasculaire des rougeurs persistantes du visage et des petits vaisseaux visibles superficiels.',
    imageKey: 'categoryMedicalLasers',
    whatIsIt: [
      'La couperose, l’érythrose et les télangiectasies (petits vaisseaux dilatés visibles sur les ailes du nez, les joues ou les membres inférieurs) peuvent bénéficier d’un laser vasculaire ciblant l’hémoglobine.',
      'L’énergie lumineuse provoque une coagulation sélective des petits vaisseaux dilatés tout en respectant l’épiderme environnant.',
    ],
    forWho: [
      'Adultes présentant des rougeurs diffuses du visage, des bouffées vasomotrices ou de fins vaisseaux apparents.',
      'Patients souhaitant traiter certaines varicosités superficielles des jambes après bilan vasculaire si nécessaire.',
    ],
    steps: [
      {
        title: 'Examen clinique vasculaire',
        detail: 'Évaluation de la nature des lésions et recherche d’une rosacée associée nécessitant un soin dermatologique complémentaire.',
      },
      {
        title: 'Séance de laser vasculaire',
        detail: 'Impulsions précises accompagnées d’un système de refroidissement cutané.',
      },
      {
        title: 'Soins post-séance',
        detail: 'Crème apaisante, protection solaire et suivi des facteurs favorisants (chaleur, UV, variations thermiques).',
      },
    ],
    precautions: [
      'Contre-indications évaluées en consultation : peau bronzée, grossesse, prise de traitements photosensibilisants ou pathologies veineuses profondes non explorées.',
      'Une rougeur transitoire ou un léger œdème local peut apparaître pendant quelques jours.',
      'La rosacée étant chronique, un entretien occasionnel peut être discuté ; le nombre de séances est variable selon chaque patient.',
    ],
    faq: [
      {
        question: 'Les vaisseaux traités peuvent-ils réapparaître ?',
        answer:
          'Les vaisseaux coagulés s’estompent progressivement, mais la prédisposition vasculaire reste présente ; de nouveaux vaisseaux peuvent se former avec le temps.',
      },
      {
        question: 'Puis-je me maquiller après la séance ?',
        answer:
          'Si la peau est intacte, un maquillage doux et non comédogène peut généralement être appliqué dès le lendemain selon les recommandations remises.',
      },
    ],
    relatedSlugs: [
      'taches-pigmentaires-melasma',
      'epilation-laser',
      'consultation-medecine-generale',
    ],
  },

  // =========================================================================
  // 4. ADDICTOLOGIE
  // =========================================================================
  {
    slug: 'consultation-addictologie',
    categoryId: 'addictologie',
    title: 'Consultation d’addictologie',
    shortTitle: 'Consultation d’addictologie',
    shortPhrase: 'Un premier échange confidentiel pour faire le point, sans jugement.',
    summary:
      'Bilan médical bienveillant et strictement confidentiel pour comprendre une dépendance ou une consommation qui vous questionne.',
    imageKey: 'categoryAddictology',
    whatIsIt: [
      'La consultation d’addictologie est un temps d’accueil médical dédié à toute personne s’interrogeant sur sa relation à un produit (tabac, alcool, cannabis, médicaments, autres substances) ou à un comportement (écrans, jeux…).',
      'Les conduites addictives sont des troubles médicaux complexes, jamais une faute morale. Le Dr Reda Bousfiha vous reçoit dans le respect absolu du secret médical, sans jugement ni pression.',
    ],
    forWho: [
      'Toute personne souhaitant réduire, maîtriser ou arrêter une consommation ou une habitude envahissante.',
      'Patients ressentant une perte de contrôle, une souffrance psychologique ou un impact physique, familial ou professionnel.',
    ],
    steps: [
      {
        title: 'Accueil et écoute sans jugement',
        detail: 'Expression libre de vos difficultés, de votre rythme et de vos objectifs personnels (réduction ou arrêt).',
      },
      {
        title: 'Évaluation médico-psychosociale',
        detail: 'Point sur la santé physique, le sommeil, l’anxiété, les facteurs déclencheurs et les éventuels symptômes de sevrage.',
      },
      {
        title: 'Projet de soins co-construit',
        detail: 'Proposition d’un accompagnement progressif, parfois avec soutien médicamenteux ou coordination avec d’autres professionnels si souhaité.',
      },
    ],
    precautions: [
      'Toute consultation est strictement protégée par le secret médical.',
      'Ne communiquez pas de détails médicaux sensibles par message écrit avant le rendez-vous.',
      'Le rythme du suivi est variable selon chaque patient et respecte toujours votre consentement.',
    ],
    faq: [
      {
        question: 'Suis-je obligé de vouloir tout arrêter immédiatement pour consulter ?',
        answer:
          'Non. Faire le point, poser des questions ou viser d’abord une réduction des risques est déjà une démarche légitime et utile.',
      },
      {
        question: 'La consultation reste-t-elle strictement confidentielle ?',
        answer:
          'Oui, le secret médical s’applique pleinement, y compris vis-à-vis de votre entourage ou de votre employeur.',
      },
    ],
    relatedSlugs: [
      'sevrage-tabagique',
      'accompagnement-alcool',
      'addictions-comportementales-proches',
    ],
  },
  {
    slug: 'sevrage-tabagique',
    categoryId: 'addictologie',
    title: 'Sevrage tabagique',
    shortTitle: 'Sevrage tabagique',
    shortPhrase: 'Accompagnement médical personnalisé pour arrêter de fumer sereinement.',
    summary:
      'Évaluation du degré de dépendance et mise en place de stratégies médicales et comportementales adaptées pour surmonter l’envie de fumer.',
    imageKey: 'categoryAddictology',
    whatIsIt: [
      'La dépendance au tabac associe une composante physique (nicotine), psychologique et gestuelle. L’accompagnement médical augmente significativement le confort durant le sevrage et aide à prévenir les rechutes.',
      'Le suivi permet d’adapter précisément les aides disponibles (substituts nicotiniques, traitements médicamenteux sur indication, gestion du stress et du poids) à votre rythme quotidien.',
    ],
    forWho: [
      'Fumeurs souhaitant arrêter le tabac ou la chicha, ou ayant déjà connu des tentatives difficiles.',
      'Patients présentant une pathologie respiratoire, cardiovasculaire ou un projet de grossesse ou d’intervention.',
    ],
    steps: [
      {
        title: 'Évaluation de la dépendance',
        detail: 'Analyse de votre consommation, de vos habitudes et de vos appréhensions (irritabilité, prise de poids, stress).',
      },
      {
        title: 'Stratégie de sevrage sur mesure',
        detail: 'Prescription et dosage personnalisé de substituts ou aides validées si indiqués.',
      },
      {
        title: 'Suivi et prévention de la rechute',
        detail: 'Ajustements réguliers lors des premières semaines et consolidation dans la durée.',
      },
    ],
    precautions: [
      'Les traitements d’aide au sevrage sont évalués au cas par cas selon vos antécédents cardiovasculaires ou grossesse.',
      'Une reprise ponctuelle d’une cigarette n’est pas un échec définitif : elle permet d’ajuster l’accompagnement.',
    ],
    faq: [
      {
        question: 'Peut-on réduire progressivement avant d’arrêter complètement ?',
        answer:
          'Oui, une stratégie progressive accompagnée est parfois préférable selon votre profil et vos préférences.',
      },
      {
        question: 'Que faire en cas de reprise après quelques semaines d’arrêt ?',
        answer:
          'Revenir en consultation sans culpabilité permet d’identifier le déclencheur et d’ajuster le dosage ou les outils de soutien.',
      },
    ],
    relatedSlugs: [
      'consultation-addictologie',
      'bilan-sante-prevention',
      'suivi-maladies-chroniques',
    ],
  },
  {
    slug: 'accompagnement-alcool',
    categoryId: 'addictologie',
    title: 'Accompagnement face à l’alcool',
    shortTitle: 'Alcool',
    shortPhrase: 'Évaluation médicale sécurisée, réduction ou sevrage accompagné.',
    summary:
      'Prise en charge médicale confidentielle pour évaluer les risques liés au sevrage et construire un parcours réaliste de maîtrise ou d’arrêt.',
    imageKey: 'categoryAddictology',
    whatIsIt: [
      'Qu’il s’agisse d’une consommation devenue trop fréquente, d’épisodes excessifs ou d’une dépendance installée, demander un avis médical permet d’agir en sécurité.',
      'L’arrêt brutal d’une consommation importante et régulière pouvant entraîner un syndrome de sevrage sévère, le médecin évalue avec vous les précautions indispensables et les options de soutien.',
    ],
    forWho: [
      'Personnes inquiètes de leur consommation d’alcool ou de son impact sur leur santé, leur sommeil ou leur entourage.',
      'Patients souhaitant engager une réduction encadrée ou un sevrage médicalement sécurisé.',
    ],
    steps: [
      {
        title: 'Entretien confidentiel et bienveillant',
        detail: 'Évaluation sans jugement des habitudes de consommation et des attentes personnelles.',
      },
      {
        title: 'Bilan clinique et biologique',
        detail: 'Vérification de l’état général, du bilan hépatique et des signes éventuels de dépendance physique.',
      },
      {
        title: 'Accompagnement sécurisé',
        detail: 'Organisation d’un suivi rapproché, traitement médical adapté si indiqué, ou orientation spécialisée en cas de besoin de sevrage hospitalier.',
      },
    ],
    precautions: [
      'En cas de dépendance physique avérée (tremblements, sueurs matinales), n’interrompez pas brutalement l’alcool sans encadrement médical.',
      'En cas de confusion, hallucinations ou malaise grave lors d’un arrêt, appelez immédiatement les secours (15).',
    ],
    faq: [
      {
        question: 'Est-il possible d’envisager une diminution plutôt qu’un arrêt total ?',
        answer:
          'L’objectif est défini avec vous en fonction de votre situation médicale et de votre sécurité.',
      },
      {
        question: 'Le suivi nécessite-t-il forcément une hospitalisation ?',
        answer:
          'Beaucoup d’accompagnements peuvent se faire en ambulatoire au cabinet ; une orientation vers une structure adaptée est proposée uniquement si votre sécurité médicale l’exige.',
      },
    ],
    relatedSlugs: [
      'consultation-addictologie',
      'cannabis-drogues-medicaments',
      'addictions-comportementales-proches',
    ],
  },
  {
    slug: 'cannabis-drogues-medicaments',
    categoryId: 'addictologie',
    title: 'Cannabis, drogues & médicaments',
    shortTitle: 'Cannabis & substances',
    shortPhrase: 'Soutien médical confidentiel face aux substances et médicaments détournés.',
    summary:
      'Prise en charge médicale respectueuse pour les dépendances au cannabis, aux psychostimulants, opiacés ou médicaments (anxiolytiques, antalgiques…).',
    imageKey: 'categoryAddictology',
    whatIsIt: [
      'Les consommations de cannabis, de substances psychoactives ou la dépendance progressive à certains médicaments prescrits (benzodiazépines, somnifères, antalgiques) nécessitent un regard médical lucide et dépourvu de jugement.',
      'Le cabinet propose un cadre protégé pour évaluer les interactions, accompagner la décroissance ou le sevrage en sécurité et traiter les symptômes associés (anxiété, troubles du sommeil, douleur).',
    ],
    forWho: [
      'Jeunes adultes et adultes confrontés à une consommation régulière de cannabis ou d’autres substances.',
      'Patients souhaitant réduire ou arrêter progressivement des médicaments pris au long cours.',
    ],
    steps: [
      {
        title: 'Point complet en toute confidentialité',
        detail: 'Identification des substances, du contexte de prise et des répercussions sur la santé et le quotidien.',
      },
      {
        title: 'Plan de décroissance ou de sevrage',
        detail: 'Mise en place d’un protocole progressif adapté, en particulier pour les médicaments nécessitant une baisse graduelle.',
      },
      {
        title: 'Suivi médical continu',
        detail: 'Soutien régulier, prise en charge du sommeil ou de l’anxiété et coordination pluridisciplinaire si utile.',
      },
    ],
    precautions: [
      'L’arrêt brutal de certains médicaments (comme les benzodiazépines) peut être risqué et doit toujours être planifié médicalement.',
      'Le secret médical est absolu tout au long du suivi.',
    ],
    faq: [
      {
        question: 'Mon médecin peut-il m’aider à arrêter des somnifères ou anxiolytiques pris depuis des années ?',
        answer:
          'Oui, une décroissance très progressive et encadrée permet généralement d’accompagner cet arrêt dans de bonnes conditions.',
      },
      {
        question: 'Puis-je venir parler d’une consommation de cannabis sans craindre de jugement ?',
        answer:
          'Oui, la consultation médicale est un espace neutre, confidentiel et uniquement tourné vers votre santé.',
      },
    ],
    relatedSlugs: [
      'consultation-addictologie',
      'accompagnement-alcool',
      'addictions-comportementales-proches',
    ],
  },
  {
    slug: 'addictions-comportementales-proches',
    categoryId: 'addictologie',
    title: 'Addictions comportementales & accompagnement des proches',
    shortTitle: 'Comportements & proches',
    shortPhrase: 'Écrans, jeux et soutien aux familles confrontées à une addiction.',
    summary:
      'Écoute et prise en charge des addictions sans substance (écrans, jeux vidéo, jeux d’argent) ainsi que consultations dédiées aux proches.',
    imageKey: 'categoryAddictology',
    whatIsIt: [
      'Certaines conduites répétitives sans substance — usage envahissant des écrans, jeux vidéo, jeux d’argent ou achats compulsifs — peuvent entraîner une perte de contrôle, un isolement et une souffrance importante.',
      'Par ailleurs, l’entourage (parents, conjoints, proches) se sent souvent démuni face à l’addiction d’un être cher. Une consultation dédiée permet de comprendre les mécanismes en jeu et d’adopter une posture aidante tout en se protégeant.',
    ],
    forWho: [
      'Adolescents (avec leurs parents) et adultes concernés par un usage problématique des écrans ou des jeux.',
      'Proches et familles souhaitant être conseillés et soutenus face à l’addiction d’un membre de leur entourage.',
    ],
    steps: [
      {
        title: 'Compréhension de la situation',
        detail: 'Analyse du retentissement sur le sommeil, la scolarité, le travail et les relations familiales.',
      },
      {
        title: 'Repères et objectifs réalistes',
        detail: 'Construction de limites progressives, recherche de troubles anxieux ou dépressifs associés.',
      },
      {
        title: 'Soutien de l’entourage',
        detail: 'Conseils pratiques de communication non conflictuelle et orientation complémentaire si besoin.',
      },
    ],
    precautions: [
      'Lorsque la consultation concerne un proche, le médecin respecte toujours le secret médical envers les tiers et accompagne la famille avec discernement.',
      'Le rythme de l’accompagnement est variable selon chaque patient.',
    ],
    faq: [
      {
        question: 'Un proche peut-il consulter seul si la personne concernée refuse de venir ?',
        answer:
          'Oui, tout à fait. Venir demander conseil pour comprendre la situation et savoir comment réagir est une démarche utile et fréquente.',
      },
      {
        question: 'L’addiction aux écrans ou aux jeux concerne-t-elle uniquement les adolescents ?',
        answer:
          'Non, elle peut toucher aussi bien les jeunes que les adultes, notamment avec les jeux en ligne ou les paris.',
      },
    ],
    relatedSlugs: [
      'consultation-addictologie',
      'sevrage-tabagique',
      'accompagnement-alcool',
    ],
  },
];

export function getServiceBySlug(slug: string | undefined): MedicalService | undefined {
  if (!slug) return undefined;
  return services.find((item) => item.slug === slug);
}

export function getCategoryById(id: CategoryId): ServiceCategory {
  return serviceCategories.find((cat) => cat.id === id) ?? serviceCategories[0];
}

export function getServicesByCategory(categoryId: CategoryId): MedicalService[] {
  return services.filter((item) => item.categoryId === categoryId);
}
