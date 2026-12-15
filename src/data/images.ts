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
    src: '/src/assets/images/care_aesthetic_medicine_1797362100675.jpg',
    altFr: 'Espace de soin lumineux et apaisant du cabinet médical',
    altEn: 'Bright and serene medical care suite at the clinic',
  },
  heroSecondaryTop: {
    src: '/src/assets/images/care_general_medicine_1797362100301.jpg',
    altFr: 'Bureau de consultation de médecine générale avec stéthoscope',
    altEn: 'General medicine consultation desk with stethoscope',
  },
  heroSecondaryBottom: {
    src: '/src/assets/images/care_addictology_support_1797362101304.jpg',
    altFr: 'Salon de consultation calme et confidentiel',
    altEn: 'Quiet and confidential consultation lounge',
  },
  heroArchitectural: {
    src: '/images/cabinet-reception.svg',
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
    src: '/images/laser-suite.svg',
    altFr: 'Plateau technique de lasers médicaux',
    altEn: 'Medical laser treatment room',
  },
  categoryAddictology: {
    src: '/src/assets/images/care_addictology_support_1797362101304.jpg',
    altFr: 'Espace d’écoute confidentiel en addictologie',
    altEn: 'Confidential addictology consultation room',
  },

  // Galerie du cabinet (4 photos)
  gallery: [
    {
      src: '/images/cabinet-reception.svg',
      altFr: 'Accueil chaleureux et discret du cabinet',
      altEn: 'Warm and discreet clinic reception',
      captionFr: 'Espace d’accueil et d’orientation',
    },
    {
      src: '/src/assets/images/care_general_medicine_1797362100301.jpg',
      altFr: 'Salle de consultation de médecine générale',
      altEn: 'General medicine consultation room',
      captionFr: 'Salle de consultation médicale',
    },
    {
      src: '/src/assets/images/care_aesthetic_medicine_1797362100675.jpg',
      altFr: 'Salle dédiée aux soins esthétiques dans des tons apaisants',
      altEn: 'Soothing aesthetic care suite',
      captionFr: 'Espace médecine esthétique',
    },
    {
      src: '/src/assets/images/care_addictology_support_1797362101304.jpg',
      altFr: 'Salon d’entretien confidentiel pour l’accompagnement en addictologie',
      altEn: 'Confidential counseling lounge for addictology support',
      captionFr: 'Espace d’écoute confidentiel',
    },
  ],
} as const satisfies Record<string, SiteImageAsset | readonly SiteImageAsset[]>;

export type ImageAssetKey =
  | 'categoryGeneralMedicine'
  | 'categoryAestheticMedicine'
  | 'categoryMedicalLasers'
  | 'categoryAddictology';
