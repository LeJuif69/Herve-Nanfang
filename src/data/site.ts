/**
 * Configuration centrale du site — SOURCE CANONIQUE
 * Toutes les plateformes et marques dérivées doivent pointer vers ce domaine.
 *
 * Coordonnées confirmées. hello@ est l’adresse générale et booking ;
 * contact@ est réservé aux demandes A Laiz Academy.
 */

import { CANONICAL_IDENTITY, IDENTITY, MASTER_IDENTITY } from './identity'

export const SITE = {
  name: 'Hervé Nanfang',
  url: 'https://hervenanfang.art',
  tagline: CANONICAL_IDENTITY.signature,
  signatureLong: IDENTITY.positioningLine,
  /** Description de référence — identique sur toutes les plateformes. */
  referenceDescription: IDENTITY.referenceDescription,
  /** Rôles officiels — source : Master Identity. */
  roles: IDENTITY.roles,
  rolesShort: IDENTITY.rolesLine,
  city: IDENTITY.city,
  emailContact: CANONICAL_IDENTITY.emails.general,
  emailAcademy: CANONICAL_IDENTITY.emails.academy,
  emailRma: CANONICAL_IDENTITY.emails.academy,
  phones: [
    { display: '+237 694 72 34 92', tel: '+237694723492', whatsapp: '237694723492' },
    { display: '+237 682 18 02 66', tel: '+237682180266', whatsapp: '237682180266' },
  ],
  /**
   * Réseaux officiels. Les entrées sans URL vérifiée ne sont pas publiées en
   * tant que lien actif (voir `liensOfficiels` dans identity.ts).
   */
  socials: MASTER_IDENTITY.liensOfficiels
    .filter((link) => link.verifie && link.href && link.plateforme !== 'Site')
    .map((link) => ({ label: link.plateforme, href: link.href })),
  /** Marques et concepts — source : Master Identity. */
  marks: MASTER_IDENTITY.marques.map((m) => m.nom),
} as const

/* ------------------------------------------------------------------ */
/* Navigation                                                          */
/* ------------------------------------------------------------------ */

export type NavSubItem = { label: string; to: string; desc?: string }
export type NavItem = { label: string; to: string; children?: NavSubItem[] }

export const NAV_PRIMARY: NavItem[] = [
  { label: 'Accueil', to: '/' },
  {
    label: 'Musique & Scène',
    to: '/musique',
    children: [
      { label: 'Scène, Répertoire & Live', to: '/musique', desc: 'Piano-bar live, répertoires & prestations' },
      { label: 'Vidéos & Captations Live', to: '/videos', desc: 'Shorts YouTube, reprises & sessions live' },
    ],
  },
  { label: 'Formation & Transmission', to: '/pedagogie' },
  { label: 'Musicien Augmenté', to: '/ia-technologie' },
  { label: 'Réalisations', to: '/projets' },
  { label: 'Services', to: '/services' },
  { label: 'Journal', to: '/journal' },
  { label: 'À propos', to: '/a-propos' },
  { label: 'Contact', to: '/contact' },
]

export const NAV_SECONDARY: NavItem[] = [
  { label: 'A Laiz Academy', to: '/rma' },
  { label: 'Conférences', to: '/conferences' },
  { label: 'Culture & Patrimoine', to: '/culture-recherche' },
  { label: 'Presse & EPK', to: '/presse' },
  { label: 'Réservation', to: '/reservation' },
]

/* ------------------------------------------------------------------ */
/* Les quatre dimensions (Master Prompt)                               */
/* ------------------------------------------------------------------ */

export type Pillar = {
  index: string
  verb: string
  keywords: string
  text: string
  to: string
}

export const PILLARS: Pillar[] = [
  {
    index: '01',
    verb: 'Créer',
    keywords: 'Musique · Son · Live',
    text: "De la scène à la production musicale, transformer les idées en œuvres sonores.",
    to: '/musique',
  },
  {
    index: '02',
    verb: 'Comprendre',
    keywords: 'Musicologie · Recherche · Patrimoine',
    text: "Étudier les musiques, leurs contextes et leurs patrimoines pour éclairer la pratique.",
    to: '/culture-recherche',
  },
  {
    index: '03',
    verb: 'Transmettre',
    keywords: 'Pédagogie · Formation · Méthodes',
    text: "Rendre le savoir musical transmissible par l'enseignement et des parcours structurés.",
    to: '/pedagogie',
  },
  {
    index: '04',
    verb: 'Innover',
    keywords: 'IA · Technologie · Création',
    text: "Mettre les outils numériques et l'intelligence artificielle au service de la création.",
    to: '/ia-technologie',
  },
]

/* ------------------------------------------------------------------ */
/* Contacts — parcours différenciés (page Contact)                     */
/* ------------------------------------------------------------------ */

export type ContactRoute = {
  id: string
  label: string
  detail: string
  text: string
}

export const CONTACT_ROUTES: ContactRoute[] = [
  {
    id: 'booking',
    label: 'Booking',
    detail: 'Concert · Piano-Bar · Événement',
    text: 'Réserver une prestation live — solo piano, formation, événement privé ou institutionnel.',
  },
  {
    id: 'formation',
    label: 'Formation',
    detail: 'Cours · Masterclass · Formation professionnelle',
    text: 'Structurer un parcours d’apprentissage, une masterclass ou une formation pour votre structure.',
  },
  {
    id: 'conference',
    label: 'Conférence',
    detail: 'IA · Musique · Pédagogie · Culture',
    text: 'Inviter une intervention sur le musicien augmenté, la transformation numérique ou la pédagogie.',
  },
  {
    id: 'collaboration',
    label: 'Collaboration',
    detail: 'Projet artistique · culturel · numérique',
    text: 'Construire un projet à plusieurs — création, patrimoine, édition, technologie.',
  },
  {
    id: 'presse',
    label: 'Presse',
    detail: 'Interview · article · podcast',
    text: 'Obtenir un éclairage, une citation, une interview ou des éléments biographiques vérifiés.',
  },
  {
    id: 'conseil',
    label: 'Conseil & Marque',
    detail: 'Stratégie · Récit de marque · Digital & IA',
    text: 'Accompagner un artiste, un ensemble ou une organisation culturelle dans son positionnement, son récit de marque et sa stratégie digitale.',
  },
]
