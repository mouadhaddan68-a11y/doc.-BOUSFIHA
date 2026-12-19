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
    src: '/cabinet-salle-attente.jpg',
    altFr: 'Salle d’attente du cabinet du Dr Reda Bousfiha',
    altEn: 'Waiting room of Dr. Reda Bousfiha clinic',
  },
  heroSecondaryTop: {
    src: '/cabinet-accueil.jpg',
    altFr: 'Espace d’accueil du cabinet médical',
    altEn: 'Reception area of the medical clinic',
  },
  heroSecondaryBottom: {
    src: '/cabinet-salle-laser.jpg',
    altFr: 'Salle de soins du cabinet médical',
    altEn: 'Treatment room at the medical clinic',
  },
  heroArchitectural: {
    src: '/cabinet-facade.jpg',
    altFr: 'Façade du bâtiment qui accueille le cabinet à Bensouda',
    altEn: 'Building facade where the clinic is located in Bensouda',
  },

  // Portrait du Docteur (placeholder provisoire à remplacer par votre portrait réel)
  doctorPortrait: {
    src: '/cabinet-facade.jpg',
    altFr: 'Façade du bâtiment qui accueille le cabinet du Dr Reda Bousfiha',
    altEn: 'Building facade where Dr. Reda Bousfiha clinic is located',
  },

  // Les 4 grandes catégories de soins
  categoryGeneralMedicine: {
    src: '/cabinet-salle-attente.jpg',
    altFr: 'Salle d’attente du cabinet médical',
    altEn: 'Waiting room at the medical clinic',
  },
  categoryAestheticMedicine: {
    src: '/cabinet-accueil.jpg',
    altFr: 'Espace d’accueil du cabinet médical',
    altEn: 'Reception area of the medical clinic',
  },
  categoryMedicalLasers: {
    src: '/cabinet-salle-laser.jpg',
    altFr: 'Plateau technique de lasers médicaux',
    altEn: 'Medical laser treatment room',
  },
  categoryAddictology: {
    src: '/cabinet-salle-attente-verset.jpg',
    altFr: 'Salle d’attente du cabinet, avec décoration murale',
    altEn: 'Clinic waiting room with wall decoration',
  },

  // Galerie du cabinet (4 photos)
  gallery: [
    {
      src: '/cabinet-facade.jpg',
      altFr: 'Façade du bâtiment qui accueille le cabinet à Bensouda',
      altEn: 'Building facade where the clinic is located in Bensouda',
      captionFr: 'Façade du cabinet à Bensouda',
    },
    {
      src: '/cabinet-accueil.jpg',
      altFr: 'Espace d’accueil du cabinet médical',
      altEn: 'Reception area of the medical clinic',
      captionFr: 'Espace d’accueil',
    },
    {
      src: '/cabinet-salle-attente.jpg',
      altFr: 'Salle d’attente du cabinet médical',
      altEn: 'Waiting room at the medical clinic',
      captionFr: 'Salle d’attente',
    },
    {
      src: '/cabinet-salle-attente-verset.jpg',
      altFr: 'Salle d’attente du cabinet, avec décoration murale',
      altEn: 'Clinic waiting room with wall decoration',
      captionFr: 'Espace d’attente',
    },
  ],
} as const satisfies Record<string, SiteImageAsset | readonly SiteImageAsset[]>;

export type ImageAssetKey =
  | 'categoryGeneralMedicine'
  | 'categoryAestheticMedicine'
  | 'categoryMedicalLasers'
  | 'categoryAddictology';
