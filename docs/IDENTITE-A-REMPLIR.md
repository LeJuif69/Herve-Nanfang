# Suivi — identité et données vérifiables

**Destinataire : Hervé Nanfang.**
Ce document distingue les informations confirmées des éléments qui restent à valider.
Chaque ligne correspond à une information **vérifiable** que le site ne peut pas inventer.

**Méthode :** complétez uniquement les champs encore marqués `→`.
Les données confirmées sont centralisées dans `src/data/identity.ts` (Master Identity) et
`src/data/site.ts`; toutes les pages ne se mettent pas automatiquement à jour :
Les titres SEO, données structurées, sitemap et kit presse doivent être vérifiés séparément.

> Règle appliquée depuis le début : aucune information n'est devinée. Laisser vide est
> préférable à remplir approximativement. Une information fausse sur un site
> professionnel coûte plus cher que son absence.

---

## Données restantes à confirmer

### 1. Domaine

| Champ | Valeur |
|---|---|
| Nom de domaine définitif | https://hervenanfang.art |
| Gestionnaire du nom de domaine | [Squarespace](https://www.squarespace.com) |
| Variante avec `www` (oui / non) | Non — utiliser l’URL canonique ci-dessus |
| Domaine actuel s'il diffère | Aucun |

*Utilisé dans :* `index.html`, `sitemap.xml`, `robots.txt`, balises `canonical`, Open Graph,
`@id` de toutes les données Schema.org.

---

### 2. Coordonnées professionnelles

| Champ | Valeur |
|---|---|
| Email professionnel général / booking | hello@hervenanfang.art |
| Email A Laiz Academy | contact@hervenanfang.art |
| Téléphone / WhatsApp | +237 694 72 34 92 · +237 682 18 02 66 |
| Adresse postale (si à afficher) | → |

---

### 3. Réseaux sociaux — URL exactes

Ces URL alimentent le champ `sameAs` de Schema.org, **mécanisme qui permet à Google de
comprendre qu'il s'agit d'une seule et même entité**. C'est un prérequis du Knowledge Panel.

| Plateforme | URL complète du profil | Le nom affiché est-il « Hervé Nanfang » ? |
|---|---|---|
| YouTube (chaîne officielle) | https://www.youtube.com/@herve_nanfang | Hervé Nanfang |
| LinkedIn | https://www.linkedin.com/in/herve-nanfang-317bb2b1/ | Hervé Nanfang |
| Facebook (page officielle) | https://www.facebook.com/herve.nanfang.officiel/ | Hervé Nanfang |
| Instagram (@alaizopays) | https://www.instagram.com/alaizopays/ | @alaizopays |
| Threads (@alaizopays) | https://www.threads.com/@alaizopays | @alaizopays |
| TikTok (compte officiel) | https://www.tiktok.com/@hervey.nanfang | Hervé Nanfang |
| Autre (SoundCloud, Spotify, X…) | → | → |

**Question de contrôle :** le **portrait** et la **description de référence** sont-ils
identiques sur ces profils ? (voir `docs/IDENTITE-VISUELLE.md`)

---

### 4. Parcours d'enseignement (Consolidé ✅)

| Établissement | Ville / pays | Période | Cours / disciplines | Statut |
|---|---|---|---|---|
| ESAS | Lomé, Togo | Depuis 2022 | MAO, Musicologie appliquée aux médias visuels, Technique de composition | Titulaire |
| ISMA | Bénin | 2022–2026 | Métiers des arts, audiofréquence et technologies sonores | Enseignant |
| Institut des Beaux-Arts | Nkongsamba, Cameroun | 2021–2022 | Histoire de la musique, analyse, musiques de films, intermédiarité | Remplaçant |
| IFCPA / CRTV | Yaoundé, Cameroun | 2020–2021 | Audiofréquence, MAO, prise et traitement du son, genres musicaux | Vacataire |
| ATMC (CFMIA) | Cameroun | 2021 | Culture musicale, histoire et analyse musicale | Remplaçant |
| Scolaire & Instituts | Yaoundé & Cotonou | 2015–2023 | Éducation musicale, notation MAO (Jean-Tabi, EFB Saint-Hubert, L'Excellence, Arbre à Musique) | Enseignant |

### Diplômes (Confirmés ✅)

| Diplôme | Établissement | Année |
|---|---|---|
| Master II en Musicologie appliquée aux médias | INMAAC — Université d’Abomey-Calavi | 2017 |
| Licence en Arts et Management Culturel | Université de Dschang | 2013 |

---

### 5. Publications et méthodes (Consolidé ✅)

| Titre | Type | Éditeur / support | Année | Statut |
|---|---|---|---|---|
| LES ZIKOS™ | Manuel pédagogique (68 p.) | Hervé Nanfang / A Laiz Ô Pays | 2026 | En cours de restructuration éditoriale |
| Permis de Jouer™ | Dispositif de progression N1 à N4 | A Laiz Academy | Méthode continue | Actif |
| ALA-01 | Socle d'apprentissage (Pulsation & Body) | A Laiz Academy | 2026 | Actif |
| Tswefap | Système d'écriture & manuel de référence | Projet Batoufam | Recherche | En cours |
| Musiques de film & médias | Communications scientifiques | Université / Colloques | Recherche | Actif (Harry Potter, cinéma d'horreur) |
| Music’Arts Thérapie | Ouvrage scientifique | Recherche | À paraître | En préparation |

---

### 6. Œuvres et répertoire (Consolidé ✅)

| Titre / Projet | Type | Période | Rôle | Détail |
|---|---|---|---|---|
| Le Pianobariste™ | Prestations live continues | Depuis 2007 | Chant & Clavier | Standards jazz, blues, variété, musiques africaines |
| Le Concert des Guérisseurs | Création & musicologie | 2020–2022 | Compositeur, arrangeur, piano | Percussions et piano (thérapies pygmées / African Wizarding Music) |
| Programme A Laiz Academy « Vacances Utiles » | Restitution artistique | 2026 | Directeur pédagogique | 6 disciplines (restitution Damas–Petits Génies, Yaoundé) |

---

### 7. État réel des projets et écosystème de marques (Consolidé ✅)

| Projet | Structure parente | Statut réel | Rôle au sein de l'écosystème |
|---|---|---|---|
| A Laiz Ô Pays | Hervé Nanfang (Identité centrale) | Actif (Concept fondateur) | Univers créatif et culturel fédérateur (créé vers 2010–2011) |
| Production musicale & ingénierie sonore | Hervé Nanfang / A Laiz Ô Pays | Activité | Création, production musicale et ingénierie sonore |
| Recherche & patrimoine | Hervé Nanfang / A Laiz Ô Pays | Axe de travail | Documentation et valorisation patrimoniale, culturelle et territoriale |
| A Laiz Academy | Hervé Nanfang / A Laiz Ô Pays | Actif | Formation musicale, programmes intensifs et curricula |
| Permis de Jouer™ | A Laiz Academy / Hervé Nanfang | Actif | Système d'évaluation et de progression instrument-agnostique |
| Musicien Augmenté™ | Hervé Nanfang | Actif (Signature) | IA appliquée à la création, méthode et conférences |

---

### 8. Références de prestation (Consolidé ✅)

| Type d'événement / Lieu | Répertoire | Période | Formats |
|---|---|---|---|
| Hôtels, lounges, restaurants, cabarets, mariages, cérémonies privées et institutionnelles | Jazz, blues, variété internationale, musiques africaines | Depuis 2007 | Solo (chant/piano), duo, live band |
| Damas–Petits Génies (Yaoundé) | Restitution collective | Août 2026 | Ensemble instrumental & vocal A Laiz Academy |

---

### 9. Informations légales (Consolidé ✅)

| Champ | Valeur |
|---|---|
| Identité centrale & éditeur | Hervé Nanfang |
| Concept fondateur fédérateur | A Laiz Ô Pays |
| Hébergeur, déploiement et diffusion | Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, USA ([vercel.com](https://vercel.com)) |
| Droit applicable | Droit camerounais |
| RCCM / Numéro de contribuable | Délivré sur demande administrative / contractuelle |

**Suivi juridique interne — ne pas publier :** la durée de conservation des demandes de
contact fixée à trois ans dans la politique de confidentialité reste à confirmer par une
relecture juridique avant de considérer ce point comme clos.

---

### 10. Crédits photographiques (Consolidé ✅)

| Visuel | Attribution |
|---|---|
| Portrait studio officiel & monogramme | © Hervé Nanfang / A Laiz Ô Pays |
| Scènes live piano-bar | © Hervé Nanfang — Le Pianobariste™ |

---

## Ce qui se produira automatiquement une fois ces données transmises

1. **Domaine** → remplacement dans les 4 fichiers techniques, `canonical` et `@id` corrigés.
2. **Coordonnées** → page Contact, pied de page, formulaires, robots d'indexation.
3. **Réseaux** → `sameAs` complet → consolidation de l'entité pour Google.
4. **Parcours et publications** → chronologie réelle, JSON-LD `alumniOf`, `Book`, `Article`.
5. **Œuvres** → portfolio musical et données `MusicGroup` / `CreativeWork`.
6. **Références de prestation** → section « Preuves & références » activée
   (`preuves.mode = 'affiche'` dans la Master Identity), actuellement masquée.
7. **Juridique** → mentions légales et politique de confidentialité validées.
8. **`npm run audit`** → la liste des éléments à confirmer se réduit à zéro.

---

## Ce qui n'est PAS demandé ici

- Les **photos** : elles passent par le dossier `photos/` (`npm run photos`), voir `photos/README.md`.
- Les **textes de fond** : les pages sont déjà rédigées ; ces données ne font que les
  compléter et les vérifier.
- Les **articles du Journal** : les sept piliers disposent déjà de leur plan,
  de leur public, de leurs métadonnées SEO et de leurs mots-clés.
