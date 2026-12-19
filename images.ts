/**
 * Fichier centralisé des images du site.
 * Remplacez simplement les chemins ci-dessous par vos propres photographies
 * (placées par exemple dans /public/images/...) pour mettre à jour tout le site.
 * Aucune photo de patient n'est utilisée ici.
 */

export interface SiteImageAsset {
  src: string;
  altFr: string;
  altEn: string;
  captionFr?: string;
}

export const siteImages = {
  // Hero — collage architectural et salles de soins (sans photo de patient)
  heroPrimary: {
    src: '/images/cabinet-salle-attente.jpg',
    altFr: 'Salle d’attente du cabinet du Dr Reda Bousfiha',
    altEn: 'Waiting room of Dr. Reda Bousfiha clinic',
  },
  heroSecondaryTop: {
    src: '/images/cabinet-accueil.jpg',
    altFr: 'Accueil du cabinet du Dr Reda Bousfiha',
    altEn: 'Reception of Dr. Reda Bousfiha clinic',
  },
  heroSecondaryBottom: {
    src: '/images/cabinet-salle-laser.jpg',
    altFr: 'Salle de soins avec laser Alma Harmony XL Pro',
    altEn: 'Treatment room with Alma Harmony XL Pro laser',
  },
  heroArchitectural: {
    src: '/images/cabinet-accueil.jpg',
    altFr: 'Espace d’accueil du cabinet Dr Reda Bousfiha',
    altEn: 'Reception area of Dr. Reda Bousfiha clinic',
  },

  // Portrait du Docteur (placeholder provisoire à remplacer par votre portrait réel)
  doctorPortrait: {
    src: '/src/assets/images/doctor_portrait_1797362099930.jpg',
    altFr: 'Portrait provisoire — Dr Reda Bousfiha (à remplacer par votre photo)',
    altEn: 'Temporary portrait — Dr. Reda Bousfiha (to be replaced)',
  },

  // Les 4 grandes catégories de soins
  categoryGeneralMedicine: {
    src: '/src/assets/images/care_general_medicine_1797362100301.jpg',
    altFr: 'Cabinet de consultation de médecine générale',
    altEn: 'General medicine consultation room',
  },
  categoryAestheticMedicine: {
    src: '/src/assets/images/care_aesthetic_medicine_1797362100675.jpg',
    altFr: 'Salle dédiée à la médecine esthétique',
    altEn: 'Aesthetic medicine treatment suite',
  },
  categoryMedicalLasers: {
    src: '/images/cabinet-salle-laser.jpg',
    altFr: 'Salle de lasers médicaux avec Alma Harmony XL Pro',
    altEn: 'Medical laser room with Alma Harmony XL Pro',
  },
  categoryAddictology: {
    src: '/src/assets/images/care_addictology_support_1797362101304.jpg',
    altFr: 'Espace d’écoute confidentiel en addictologie',
    altEn: 'Confidential addictology consultation room',
  },

  // Galerie du cabinet (4 photos)
  gallery: [
    {
      src: '/images/cabinet-facade.jpg',
      altFr: 'Façade de l’immeuble du cabinet, Bureaux Bensouda',
      altEn: 'Front of the building housing the clinic, Bureaux Bensouda',
      captionFr: 'Le cabinet, Bureaux Bensouda',
    },
    {
      src: '/images/cabinet-accueil.jpg',
      altFr: 'Espace d’accueil du cabinet du Dr Reda Bousfiha',
      altEn: 'Reception area of Dr. Reda Bousfiha clinic',
      captionFr: 'Espace d’accueil',
    },
    {
      src: '/images/cabinet-salle-laser.jpg',
      altFr: 'Salle de soins avec laser Alma Harmony XL Pro',
      altEn: 'Treatment room with Alma Harmony XL Pro laser',
      captionFr: 'Salle de lasers médicaux',
    },
    {
      src: '/images/cabinet-salle-attente-verset.jpg',
      altFr: 'Salle d’attente apaisante du cabinet',
      altEn: 'Calm waiting room of the clinic',
      captionFr: 'Salle d’attente',
    },
  ],
} as const satisfies Record<string, SiteImageAsset | readonly SiteImageAsset[]>;

export type ImageAssetKey =
  | 'categoryGeneralMedicine'
  | 'categoryAestheticMedicine'
  | 'categoryMedicalLasers'
  | 'categoryAddictology';
