// ─────────────────────────────────────────────────────────────
//  CONTENU DU SITE — c'est ce fichier qu'il faut modifier.
//  Tout ce qui est marqué  [À COMPLÉTER]  est un contenu de
//  remplacement en attendant les vrais textes, images et vidéos.
// ─────────────────────────────────────────────────────────────

export const profil = {
  prenom: 'Romane',
  nom: 'Courtas',
  metier: 'Production & gestion audiovisuelle',
  ville: 'Paris, France', // [À COMPLÉTER]
  email: 'contact@exemple.fr', // [À COMPLÉTER] adresse publique de contact
  liens: [
    { label: 'LinkedIn', url: '#' }, // [À COMPLÉTER]
    { label: 'Instagram', url: '#' }, // [À COMPLÉTER]
    { label: 'Vimeo', url: '#' }, // [À COMPLÉTER]
  ],
  // Vidéo de présentation (showreel) : identifiant YouTube ou Vimeo, ou laisser vide.
  showreel: { plateforme: '', id: '' } as { plateforme: '' | 'youtube' | 'vimeo'; id: string },
  accroche:
    "Je fais passer les projets audiovisuels de l'idée au plateau : organisation des tournages, coordination des équipes et gestion de production, du sport en direct aux films engagés.",
  bio: [
    // [À COMPLÉTER] texte de remplacement à réécrire avec tes mots
    "Trois alternances, chez MyFuture, CSTAR et Canal+ Sport, m'ont appris à tenir un planning, un budget et une équipe quand tout va vite.",
    "Côté terrain, j'ai fait de la figuration, j'ai donné un coup de main à l'événementiel des Jeux de Paris et j'ai participé à un film féministe. Côté création, je réalise des bandes-annonces et des formats courts.",
  ],
  chiffres: [
    // [À COMPLÉTER] chiffres indicatifs, à remplacer par les tiens
    { valeur: 3, suffixe: '', label: 'alternances' },
    { valeur: 6, suffixe: '+', label: 'projets menés' },
    { valeur: 1, suffixe: '', label: 'olympiade à Paris' },
  ],
  competences: [
    'Organisation de tournage',
    'Coordination d’équipe',
    'Gestion de production',
    'Suivi budgétaire',
    'Réalisation',
    'Montage',
    'Événementiel sportif',
    'Logistique plateau',
  ],
};

export type Projet = {
  slug: string;
  titre: string;
  // Titre court affiché sous la carte du carrousel (sinon le titre)
  titreCarte?: string;
  categorie: string;
  annee: string;
  role: string;
  resume: string;
  description: string[];
  // Couleurs du visuel de remplacement (tant qu'il n'y a pas d'image)
  teinte: [string, string];
  // Image de couverture : mettre le fichier dans /public/projets/ puis écrire 'projets/mon-image.jpg'
  image?: string;
  // Vidéo : { plateforme: 'youtube' | 'vimeo', id: '...' }
  video?: { plateforme: 'youtube' | 'vimeo'; id: string };
  // Vidéo hébergée sur le site : fichier .mp4 dans /public/projets/… et image d'attente
  fichier?: { src: string; affiche?: string };
  // Lignes ajoutées sous le titre, à côté de Rôle et Année
  infos?: { label: string; valeur: string }[];
  // Grande image d'ouverture, pour une fiche sans vidéo
  couverture?: { src: string; legende: string };
  // Lien affiché sous l'accroche (film complet, site…)
  lien?: { label: string; url: string };
  // Phrase ou chiffre mis en avant en grand, sans guillemets
  enGrand?: string;
  // Phrase mise en avant, en grand
  citation?: string;
  // Blocs texte + image, en alternance
  blocs?: { titre: string; texte: string[]; image: { src: string; legende: string; l: number; h: number; clip?: string } }[];
  // (clip = petite vidéo muette qui tourne en boucle à la place de l'image)
  // Pages de documents (dossier, découpage, storyboard…) affichées en vignettes qu'on agrandit au clic.
  // src = grande image, mini = vignette, paysage = page horizontale
  documentsTitre?: string;
  documentsTexte?: string;
  // l, h = taille de la vignette ; suite = pages suivantes du même document
  documents?: { src: string; mini: string; titre: string; paysage: boolean; l?: number; h?: number; suite?: string[] }[];
  // Détail des missions, par étape
  missions?: { titre: string; points: string[] }[];
  // Images de la fiche (l et h = largeur et hauteur du fichier en pixels)
  galerie?: { src: string; legende: string; l: number; h: number; clip?: string }[];
  // Épisode audio à écouter dans la fiche
  audio?: { src: string; titre: string; texte?: string };
  // Vidéos verticales avec le son, lancées à la demande
  clipsTitre?: string;
  clipsTexte?: string;
  clips?: { src: string; affiche: string; titre: string }[];
};

// [À COMPLÉTER] années et descriptions FICTIVES, en attendant les vraies informations.
export const projets: Projet[] = [
  {
    // Contenu réel, tiré du dossier de production et de l'explication du projet.
    slug: 'short-com',
    titre: 'Une chose que je déteste',
    titreCarte: 'Shortcom',
    categorie: 'Réalisation',
    annee: '2026',
    role: 'Réalisatrice',
    infos: [
      { label: 'Format', valeur: 'Shortcom, épisodes de 3 min 30' },
      { label: 'Cadre', valeur: 'ISCPA, équipe de huit' },
    ],
    resume: 'Sarah a 25 ans et une liste très longue de choses qui l’agacent. J’ai réalisé le pilote de sa série.',
    description: [
      "Un message laissé en vu, un ami en retard, des voisins qui font du bruit à minuit. Rien de grave, et pourtant ça peut gâcher une journée. La série part de ces petits agacements que tout le monde connaît. Sarah, cynique et très terre-à-terre, les subit un par un, puis se tourne vers la caméra et lâche toujours la même phrase.",
      "Chaque épisode enchaîne quatre sketchs d'environ 45 secondes. Nous étions huit, répartis entre l'écriture, la production et la réalisation. J'ai réalisé et cadré le pilote, tourné à Paris en avril 2026, puis suivi sa postproduction.",
    ],
    citation: 'Il y a une chose que je déteste.',
    blocs: [
      {
        titre: 'Tout se joue dans son regard',
        texte: [
          "Je voulais qu'on ait l'impression d'être assis à côté de Sarah. La caméra reste donc en plans serrés, sur elle comme sur les autres, pour attraper les réactions et les petits tics qui l'exaspèrent.",
          "Quand elle s'adresse au spectateur, le cadre devient fixe et frontal. Dans les échanges rapides, je passe en caméra portée pour garder quelque chose de pris sur le vif. Fleabag et Malcolm m'ont servi de repères pour ces regards caméra.",
        ],
        image: { src: 'projets/shortcom/regard-camera.jpg', legende: 'Sarah face caméra, juste avant le titre du sketch', l: 1600, h: 900 },
      },
      {
        titre: 'Un appartement dessiné plan par plan',
        texte: [
          "Avant le tournage, j'ai tracé le plan au sol du décor : où jouent les comédiens, par où ils passent, où se pose la caméra à chaque plan.",
          "Avec le découpage technique, il fixe les valeurs de cadre et l'ordre des plans avant d'arriver sur le plateau. J'ai aussi participé au casting et préparé la liste du matériel.",
        ],
        image: { src: 'projets/shortcom/plan-au-sol.jpg', legende: 'Plan au sol du sketch « Ces voisins sans gêne »', l: 1155, h: 1238 },
      },
      {
        titre: 'Des couleurs à son image',
        texte: [
          "Beige, marron, une lumière un peu automnale : le décor a l'humeur de Sarah. Elle porte des vêtements neutres, alors que son copain et sa meilleure amie arrivent en couleurs vives.",
          "J'ai réuni ces intentions dans des moodboards, pour les lieux comme pour les personnages, en gardant en tête la sobriété de Bref. L'étalonnage a ensuite appuyé ces teintes.",
        ],
        image: { src: 'projets/shortcom/moodboard.jpg', legende: 'Moodboard des lieux', l: 1075, h: 1521 },
      },
      {
        titre: 'Pas un blanc au montage',
        texte: [
          "Les plans s'enchaînent vite et le son ne s'arrête presque jamais. Une page qui se tourne, du scotch qu'on arrache, un bruit sec pour marquer la chute.",
          "Le silence n'arrive que lorsqu'il sert la gêne. J'ai travaillé ce rythme avec le montage, puis suivi l'étalonnage et le mixage jusqu'à la version finale.",
        ],
        image: { src: 'projets/shortcom/image-96.jpg', legende: 'Extrait du pilote', l: 1600, h: 900 },
      },
    ],
    documentsTitre: 'Le dossier de réalisation',
    documentsTexte: 'Tout ce que j’ai préparé avant de tourner, tel que je l’ai remis dans le dossier de production.',
    documents: [
      { src: 'projets/shortcom/dossier/note-realisation.jpg', mini: 'projets/shortcom/dossier/note-realisation-mini.jpg', titre: 'Note de réalisation', paysage: false },
      { src: 'projets/shortcom/dossier/moodboard-lieux.jpg', mini: 'projets/shortcom/dossier/moodboard-lieux-mini.jpg', titre: 'Moodboard des lieux', paysage: false },
      { src: 'projets/shortcom/dossier/moodboard-personnages.jpg', mini: 'projets/shortcom/dossier/moodboard-personnages-mini.jpg', titre: 'Moodboard des personnages', paysage: false },
      { src: 'projets/shortcom/dossier/decoupage-1.jpg', mini: 'projets/shortcom/dossier/decoupage-1-mini.jpg', titre: 'Découpage technique', paysage: true },
      { src: 'projets/shortcom/dossier/decoupage-2.jpg', mini: 'projets/shortcom/dossier/decoupage-2-mini.jpg', titre: 'Découpage technique, suite', paysage: true },
      { src: 'projets/shortcom/dossier/storyboard-1.jpg', mini: 'projets/shortcom/dossier/storyboard-1-mini.jpg', titre: 'Storyboard', paysage: false },
      { src: 'projets/shortcom/dossier/storyboard-2.jpg', mini: 'projets/shortcom/dossier/storyboard-2-mini.jpg', titre: 'Storyboard, suite', paysage: false },
      { src: 'projets/shortcom/dossier/plan-au-sol-1.jpg', mini: 'projets/shortcom/dossier/plan-au-sol-1-mini.jpg', titre: 'Plan au sol', paysage: false },
      { src: 'projets/shortcom/dossier/plan-au-sol-2.jpg', mini: 'projets/shortcom/dossier/plan-au-sol-2-mini.jpg', titre: 'Plan au sol, suite', paysage: false },
      { src: 'projets/shortcom/dossier/liste-materiel.jpg', mini: 'projets/shortcom/dossier/liste-materiel-mini.jpg', titre: 'Liste du matériel', paysage: false },
    ],
    teinte: ['#c6ff3d', '#1b2a00'],
    image: 'projets/shortcom/image-14.jpg',
    video: { plateforme: 'youtube', id: 'uvqVN2ZCMEQ' }, // pilote complet
  },
  {
    // Contenu réel, tiré de l'explication du projet, de l'affiche et du générique du film.
    slug: 'vengeresses',
    titre: 'Vengeresses',
    categorie: 'Production',
    annee: '2025',
    role: 'Chargée de production',
    infos: [
      { label: 'Format', valeur: 'Court-métrage de fiction, 30 min' },
      { label: 'Réalisation', valeur: 'Louane Roguet' },
    ],
    resume: 'Quatre amies vengent les femmes qui viennent frapper à leur porte. Un film fait uniquement par des femmes, dont j’ai été l’une des trois chargées de production.',
    description: [
      "Calliope, Giulia, Mata et Eden tiennent une organisation un peu spéciale. On vient leur raconter un copain qui refuse un avortement, un camarade qui humilie en public, et elles se chargent de la réponse. Leur règle numéro une : rien qui puisse mener à la mort.",
      "Mon travail a commencé bien avant le premier clap et s'est terminé au dernier jour de tournage. Il tenait en une idée : que l'équipe puisse tourner dans de bonnes conditions et que le planning soit tenu.",
    ],
    lien: { label: 'Voir le film complet sur YouTube', url: 'https://www.youtube.com/watch?v=rlomG-PqJZM' },
    citation: 'Un film uniquement réalisé par des femmes.',
    blocs: [
      {
        titre: 'Tout caler avant le premier clap',
        texte: [
          "J'ai suivi les réunions de production où l'on organisait chaque étape du film. J'ai lu le scénario, pris part aux discussions sur son contenu et proposé des ajustements.",
          "J'ai ensuite participé au plan de tournage, en tenant compte des contraintes de production, et tenu à jour la feuille de repérage qui rassemblait toutes les informations sur les lieux.",
        ],
        image: { src: 'projets/vengeresses/tournage-1.jpg', legende: 'Sur le tournage', l: 1600, h: 1067 },
      },
      {
        titre: 'Des contrats en règle',
        texte: [
          "Un tournage, c'est aussi beaucoup de papiers. J'ai géré les documents administratifs des comédiens, préparé leurs contrats et suivi leur signature.",
          "Je me suis aussi occupée des cessions de droit à l'image, et j'ai vérifié que rien ne manquait avant de tourner.",
        ],
        image: { src: 'projets/vengeresses/tournage-2.jpg', legende: 'Sur le tournage', l: 1067, h: 1600 },
      },
      {
        titre: 'Tenir les horaires sur le plateau',
        texte: [
          "Pendant le tournage, j'ai pris part à la coordination générale de l'équipe. Je veillais au respect du planning et des horaires.",
          "Avant chaque séquence, je vérifiais que le lieu était prêt et bien disponible.",
        ],
        image: { src: 'projets/vengeresses/tournage-3.jpg', legende: 'Sur le tournage', l: 1200, h: 1600 },
      },
      {
        titre: 'Une équipe dont on prend soin',
        texte: [
          "Les journées sont longues et le film se fait mieux quand tout le monde va bien. J'ai veillé au bien-être de l'équipe et des comédiens.",
          "Très concrètement, cela passait par l'organisation des repas et la gestion de la nourriture sur le tournage.",
        ],
        image: { src: 'projets/vengeresses/tournage-4.jpg', legende: 'Sur le tournage', l: 1600, h: 1066 },
      },
    ],
    missions: [
      {
        titre: 'Préparation',
        points: ['Réunions de production', 'Lecture du scénario et propositions', 'Plan de tournage', 'Feuille de repérage'],
      },
      {
        titre: 'Administratif',
        points: ['Dossiers des comédiens', 'Contrats des acteurs', 'Cessions de droit à l’image'],
      },
      {
        titre: 'Tournage',
        points: ['Coordination de l’équipe', 'Respect du planning', 'Lieux prêts et disponibles', 'Repas et bien-être de l’équipe'],
      },
    ],
    teinte: ['#ff7ac8', '#2a0619'],
    image: 'projets/vengeresses/affiche.jpg',
    fichier: { src: 'projets/vengeresses/extrait.mp4', affiche: 'projets/vengeresses/extrait.jpg' },
  },
  {
    // Contenu réel, tiré de l'explication du projet, du document d'écriture et du découpage technique.
    slug: 'bande-annonce',
    titre: 'L’Autre',
    titreCarte: 'Bande-annonce',
    categorie: 'Réalisation',
    annee: '', // [À COMPLÉTER] année du projet
    role: 'Réalisatrice',
    infos: [
      { label: 'Format', valeur: 'Bande-annonce' },
      { label: 'Équipe', valeur: 'Quatre personnes' },
    ],
    resume: 'Will raconte à son psy qu’un autre lui-même cherche à prendre sa place. Une bande-annonce écrite, tournée et montée à quatre.',
    description: [
      "Tout part d'un cabinet de psy. Will, épuisé, essaie d'expliquer ce qui lui arrive : un miroir qui ne renvoie plus tout à fait son reflet, un ascenseur qui s'ouvre sur une forêt, un lit qui l'avale. Et de l'autre côté, son double qui l'attend.",
      "Nous étions quatre et chacun faisait un peu tout, y compris jouer. J'ai mené le projet de la première idée jusqu'au montage final : l'écriture, le découpage, la réalisation sur le tournage, puis le suivi de la postproduction.",
    ],
    citation: 'De quoi êtes-vous venu me parler aujourd’hui ?',
    blocs: [
      {
        titre: 'Cinq synopsis avant le bon',
        texte: [
          "Le thème imposait de l'action et un monde parallèle. J'ai animé la recherche d'idées : les rêves, les miroirs, les portes qu'il ne faut pas ouvrir. C'est le double qui est resté.",
          "J'ai ensuite écrit le synopsis, repris cinq fois, puis construit le séquencier et rédigé le scénario. La boucle finale, où la première question du psy revient, date de ces réécritures.",
        ],
        image: { src: 'projets/bande-annonce/scenario.jpg', legende: 'Première page du scénario', l: 1060, h: 1500 },
      },
      {
        titre: 'Réaliser en comptant les minutes',
        texte: [
          "J'ai découpé la bande-annonce en sept scènes et une trentaine de plans, avec pour chacun le cadre, l'ambiance, le son et le temps prévu au tournage.",
          "Sur le plateau, j'assurais la réalisation. Je tenais aussi le timing et les feuilles de script pour suivre les plans et les prises, et je répartissais les tâches entre nous quatre. Tout a été tourné en deux jours.",
        ],
        image: { src: 'projets/bande-annonce/tournage.jpg', legende: 'Tournage de la scène du cabinet', l: 1200, h: 1600 },
      },
      {
        titre: 'Courir avec la caméra',
        texte: [
          "Dans la forêt, Will fuit vers un portail de lumière. Les cinq plans de la scène sont tournés caméra portée, au plus près de sa course.",
          "Pour le portail, une lampe fait face à l'objectif et l'exposition monte à mesure que Will s'approche, jusqu'à brûler l'image. J'ai ensuite suivi le montage et les choix de postproduction jusqu'à la version finale.",
        ],
        image: { src: 'projets/bande-annonce/coulisses.jpg', legende: 'Dans les coulisses de la scène en forêt', l: 540, h: 960, clip: 'projets/bande-annonce/coulisses.mp4' },
      },
    ],
    documentsTitre: 'De l’idée au plan de tournage',
    documentsTexte: 'Les documents d’écriture et de préparation, dans l’ordre où je les ai produits.',
    documents: [
      { src: 'projets/bande-annonce/dossier/idees.jpg', mini: 'projets/bande-annonce/dossier/idees-mini.jpg', titre: 'Recherche d’idées', paysage: false, l: 637, h: 900 },
      { src: 'projets/bande-annonce/dossier/synopsis.jpg', mini: 'projets/bande-annonce/dossier/synopsis-mini.jpg', titre: 'Synopsis', paysage: false, l: 637, h: 900 },
      { src: 'projets/bande-annonce/dossier/sequencier-1.jpg', mini: 'projets/bande-annonce/dossier/sequencier-1-mini.jpg', titre: 'Séquencier', paysage: false, l: 637, h: 900, suite: ['projets/bande-annonce/dossier/sequencier-2.jpg', 'projets/bande-annonce/dossier/sequencier-3.jpg', 'projets/bande-annonce/dossier/sequencier-4.jpg'] },
      { src: 'projets/bande-annonce/dossier/scenario-1.jpg', mini: 'projets/bande-annonce/dossier/scenario-1-mini.jpg', titre: 'Scénario', paysage: false, l: 637, h: 900, suite: ['projets/bande-annonce/dossier/scenario-2.jpg'] },
      { src: 'projets/bande-annonce/dossier/decoupage-1.jpg', mini: 'projets/bande-annonce/dossier/decoupage-1-mini.jpg', titre: 'Découpage technique', paysage: true, l: 900, h: 494, suite: ['projets/bande-annonce/dossier/decoupage-2.jpg', 'projets/bande-annonce/dossier/decoupage-3.jpg', 'projets/bande-annonce/dossier/decoupage-4.jpg', 'projets/bande-annonce/dossier/decoupage-5.jpg', 'projets/bande-annonce/dossier/decoupage-6.jpg', 'projets/bande-annonce/dossier/decoupage-7.jpg'] },
      { src: 'projets/bande-annonce/dossier/plan-de-tournage.jpg', mini: 'projets/bande-annonce/dossier/plan-de-tournage-mini.jpg', titre: 'Plan de tournage', paysage: true, l: 900, h: 442 },
    ],
    teinte: ['#2ee6c5', '#02261f'],
    image: 'projets/bande-annonce/tournage.jpg',
    video: { plateforme: 'youtube', id: '7lmdxlspELI' },
  },
  {
    // Contenu réel, tiré de l'explication du projet.
    slug: 'myfuture',
    titre: 'Tournages MyFuture',
    titreCarte: 'MyFuture',
    categorie: 'YouTube & live',
    annee: '', // [À COMPLÉTER] années de l'alternance
    role: 'Cheffe de projet',
    infos: [
      { label: 'Format', valeur: 'Vidéos YouTube et directs' },
      { label: 'Cadre', valeur: 'Alternance chez MyFuture' },
    ],
    resume: 'Des tournages partout en France, des vidéos pour YouTube et des événements en direct. Voici l’un des projets que j’ai pilotés pendant mon alternance.',
    description: [
      "Chez MyFuture, j'intervenais à chaque étape d'une production : préparer le projet, organiser le tournage, coordonner l'équipe et les intervenants, suivre la postproduction, puis gérer la diffusion en direct.",
      "En parallèle des directs, je préparais et suivais les tournages menés avec une journaliste et un cadreur. Sur le projet présenté ici, j'étais cheffe de projet, du premier échange avec le client jusqu'à la mise en ligne.",
    ],
    lien: { label: 'Voir le projet complet sur YouTube', url: 'https://www.youtube.com/watch?v=cJBPqC7wx-I' },
    enGrand: 'Plus de 300 directs en un an.',
    blocs: [
      {
        titre: 'Partir du besoin du client',
        texte: [
          "Tout commence par des échanges avec le client, pour comprendre ce qu'il attend de la vidéo et ce qu'il veut montrer.",
          "À partir de là, je planifie le tournage et je coordonne l'équipe pour que chacun sache où être, quand, et avec quel matériel.",
        ],
        image: { src: 'projets/myfuture/camera.jpg', legende: 'Installation avant une interview', l: 1200, h: 1600 },
      },
      {
        titre: 'Le jour du tournage',
        texte: [
          "Sur place, je m'occupe du client et des intervenants, je surveille le planning et je coordonne l'équipe.",
          "Il y a toujours un imprévu à régler. Et quand il manque quelqu'un dans le cadre, je fais aussi de la figuration.",
        ],
        image: { src: 'projets/myfuture/interview.jpg', legende: 'Interview en tournage', l: 1600, h: 1200 },
      },
      {
        titre: 'Seule en régie pour le direct',
        texte: [
          "Les événements diffusés en direct, je les gérais en autonomie : la régie et la diffusion passaient par OBS.",
          "Sur une année, j'ai organisé et réalisé plus de 300 de ces directs.",
        ],
        image: { src: 'projets/myfuture/regie-live.jpg', legende: 'La régie, quelques minutes avant un direct', l: 1200, h: 1600 },
      },
      {
        titre: 'Du montage à YouTube',
        texte: [
          "Après le tournage, je supervise le montage avec le monteur et je suis l'étalonnage.",
          "Je mets ensuite la vidéo en ligne sur YouTube, en soignant son référencement et en créant le chapitrage.",
        ],
        image: { src: 'projets/myfuture/regie-direct.jpg', legende: 'Poste de régie pendant une émission', l: 1200, h: 1600 },
      },
    ],
    galerie: [
      { src: 'projets/myfuture/plateau.jpg', legende: 'Plateau d’interview', l: 1600, h: 1200 },
      { src: 'projets/myfuture/tournage-magasin.jpg', legende: 'Tournage en magasin', l: 1200, h: 1600 },
      { src: 'projets/myfuture/retour-image.jpg', legende: 'Retour image pendant une interview', l: 1200, h: 1600 },
    ],
    teinte: ['#9b7bff', '#120a2a'],
    image: 'projets/myfuture/camera.jpg',
    fichier: { src: 'projets/myfuture/extrait.mp4', affiche: 'projets/myfuture/extrait.jpg' },
  },
  {
    // Contenu réel, tiré de l'explication du projet.
    slug: 'cstar',
    titre: 'Émissions musicales CSTAR',
    titreCarte: 'CSTAR',
    categorie: 'Télévision',
    annee: '', // [À COMPLÉTER] années de l'alternance
    role: 'Assistante de production',
    infos: [
      { label: 'Chaîne', valeur: 'CSTAR, groupe CANAL+' },
      { label: 'Cadre', valeur: 'Master 1 en alternance' },
    ],
    resume: 'Sept émissions musicales par semaine, dont trois tournées chaque vendredi. J’en ai produit deux en autonomie : DNM et Top Streaming.',
    description: [
      "CSTAR est la chaîne musicale du groupe CANAL+. J'y ai fait mon master 1 en alternance, à la production de ses émissions de clips et de classements.",
      "En plus de DNM et de Top Streaming, j'ai participé à cinq autres programmes : Top France, Top Rock, Top CSTAR, Top CSTAR Europe 2 et Top Albums. J'ai suivi chaque émission d'un bout à l'autre, de la préparation éditoriale à la livraison à l'antenne.",
    ],
    enGrand: 'Sept émissions par semaine.',
    blocs: [
      {
        titre: 'Choisir, ordonner, écrire le conducteur',
        texte: [
          "Une émission commence par sa préparation éditoriale. Je sélectionne les contenus, je structure le déroulé et j'en tire le conducteur, le document qui décrit l'émission ligne par ligne.",
          "Je cherche aussi tout ce qu'il faut pour la fabriquer : les clips, les pochettes d'albums, les éléments graphiques.",
        ],
        image: { src: 'projets/cstar/plateau-2.jpg', legende: 'Sur le plateau', l: 768, h: 1024 },
      },
      {
        titre: 'Trois tournages chaque vendredi',
        texte: [
          "J'organise et je supervise les tournages en plateau avec les équipes techniques. Pendant les sessions, je veille à ce que tout se déroule bien et que le conducteur soit respecté.",
          "C'est aussi moi qui envoie les visuels sur les écrans du plateau, avec un outil dédié.",
        ],
        image: { src: 'projets/cstar/plateau.jpg', legende: 'Pendant un tournage en plateau', l: 768, h: 1024 },
      },
      {
        titre: 'Suivre l’émission jusqu’à l’antenne',
        texte: [
          "Après le plateau, je fais le lien avec la postproduction. Je suis le montage et le mixage, et je vérifie que chaque élément éditorial, visuel et sonore est bien à sa place.",
          "Quand le programme est prêt à diffuser, je coordonne sa livraison avec les équipes antenne, dans les délais.",
        ],
        image: { src: 'projets/cstar/regie.jpg', legende: 'En régie', l: 768, h: 1024 },
      },
    ],
    documentsTitre: 'Un conducteur de Top Streaming',
    documentsTexte: 'Plateaux, clips, classement de la semaine, durées : tout le déroulé d’une émission tient sur ce document.',
    documents: [
      { src: 'projets/cstar/conducteur.jpg', mini: 'projets/cstar/conducteur-mini.jpg', titre: 'Conducteur de Top Streaming', paysage: true, l: 1400, h: 712 },
    ],
    teinte: ['#ff5a3d', '#2a0802'],
    image: 'projets/cstar/plateau.jpg',
    couverture: { src: 'projets/cstar/top-streaming.jpg', legende: 'Le plateau de Top Streaming' },
  },
  {
    // Contenu réel, tiré de l'explication du projet.
    slug: 'canal-sport',
    titre: 'Émissions sportives CANAL+',
    titreCarte: 'CANAL+ Sport',
    categorie: 'Télévision',
    annee: '', // [À COMPLÉTER] années
    role: 'Assistante de production',
    infos: [
      { label: 'Service', valeur: 'Production des chaînes sportives' },
      { label: 'Antennes', valeur: 'Sept chaînes' },
    ],
    resume: 'Une vingtaine de programmes sportifs, en direct ou prêts à diffuser. Je fais le lien entre celles et ceux qui préparent les émissions et les équipes qui les mettent à l’antenne.',
    description: [
      "Je travaille au service de production des chaînes sportives de CANAL+, parmi lesquelles GOLF+, CANAL+ SPORT360, CANAL+ SPORT, CANAL+ FOOT et CANAL+ PREMIUM. Je prépare les programmes, je les suis jusqu'à leur diffusion et je coordonne tout le monde autour : journalistes, rédaction, régie, équipes techniques.",
      "Les rendez-vous changent d'une semaine à l'autre : soirées de Ligue des Champions, Golf+ Le Mag, Trail 360, Histoire de Champions, directs du DP World Tour. Il faut garder une vue d'ensemble de la programmation, anticiper les besoins et réagir vite.",
    ],
    enGrand: 'Sept chaînes, une vingtaine de programmes.',
    blocs: [
      {
        titre: 'Préparer chaque émission',
        texte: [
          "Avant une émission, je rédige les feuilles de service, les plans de table et les feuilles d'affectation des flux internationaux.",
          "Je fais aussi circuler l'information entre les journalistes, la rédaction et la régie, pour que les besoins de production soient connus avant le jour J.",
        ],
        image: { src: 'projets/canal-sport/preparation.jpg', legende: 'En régie, les documents de préparation à portée de main', l: 1200, h: 1600 },
      },
      {
        titre: 'Garder l’antenne à l’heure',
        texte: [
          "Chaque jour, je supervise la diffusion : je suis les conducteurs antenne, je vérifie les livraisons et je contrôle que chaque élément est bien là.",
          "Un retard, un changement d'horaire, un programme manquant : je préviens les équipes concernées et je transmets ce qu'il faut pour que l'antenne ne s'arrête jamais.",
        ],
        image: { src: 'projets/canal-sport/regie.jpg', legende: 'Une régie', l: 1600, h: 1200 },
      },
      {
        titre: 'Sur place, les soirs d’événement',
        texte: [
          "Certaines émissions se fabriquent hors des studios. Je participe aux plans de production et je suis les besoins en amont de l'événement.",
          "Le jour venu, je supervise la production sur site, jusqu'à la diffusion en direct.",
        ],
        image: { src: 'projets/canal-sport/bord-de-terrain.jpg', legende: 'Bord de terrain, un soir de match', l: 1200, h: 1600 },
      },
    ],
    galerie: [
      { src: 'projets/canal-sport/histoire-de-champions.jpg', legende: 'En régie pendant une émission', l: 1200, h: 1600 },
      { src: 'projets/canal-sport/regie-match.jpg', legende: 'Régie, un soir de match', l: 1200, h: 1600 },
      { src: 'projets/canal-sport/trail-360.jpg', legende: 'En régie pendant Trail 360', l: 900, h: 1600 },
    ],
    teinte: ['#3d8bff', '#020f2a'],
    image: 'projets/canal-sport/bord-de-terrain.jpg',
    couverture: { src: 'projets/canal-sport/plateau.jpg', legende: 'Plateau d’une émission' },
  },
  {
    // Contenu réel, tiré de l'explication du projet.
    slug: 'rayon-x',
    titre: 'Rayon X, un podcast pour Decathlon',
    titreCarte: 'Rayon X',
    categorie: 'Podcast',
    annee: '', // [À COMPLÉTER] année
    role: 'Cheffe de projet',
    infos: [
      { label: 'Cadre', valeur: 'Projet d’école, sur une commande de Decathlon' },
      { label: 'Équipe', valeur: 'Cinq personnes' },
    ],
    resume: 'Une série de podcasts sur les objets de sport que personne ne regarde. J’ai piloté l’équipe de cinq personnes qui a produit l’épisode pilote, et j’ai conçu son plan de lancement.',
    description: [
      "Decathlon voulait une nouvelle série de podcasts. Pour y répondre, nous avons d'abord créé notre agence de production, Pod Makers, puis imaginé Rayon X : chaque épisode raconte un objet de sport du quotidien, son histoire, sa fabrication et ses anecdotes, avec un invité.",
      "Le pilote, « À couper le sifflet », est consacré au sifflet d'arbitre de football. Nous l'avons enregistré en studio, puis décliné en version vidéo et en trois extraits verticaux pour les réseaux sociaux.",
    ],
    citation: 'On passe les objets au scanner.',
    audio: { src: 'projets/rayon-x/pilote.mp3', titre: 'Écouter le pilote', texte: 'Épisode 1, « À couper le sifflet ». Dix minutes.' },
    blocs: [
      {
        titre: 'Une agence avant la série',
        texte: [
          "Tout a commencé par l'agence. J'ai participé à la recherche du nom, à l'identité visuelle et à la charte graphique de Pod Makers.",
          "Nous avons ensuite travaillé la proposition éditoriale pour Decathlon, puis l'écriture, jusqu'à la préparation de l'épisode pilote.",
        ],
        image: { src: 'projets/rayon-x/podmakers.jpg', legende: 'Le logo de notre agence', l: 1024, h: 1024 },
      },
      {
        titre: 'Cinq personnes, cinq pôles',
        texte: [
          "J'ai réparti les rôles selon les compétences de chacun et construit le planning de production. Je suivais les échéances et je coordonnais les pôles : éditorial, audio, vidéo, communication et marketing.",
          "J'ai supervisé l'enregistrement en studio, puis le montage et le mixage. Je validais chaque version, et chaque livrable avant sa remise au client.",
        ],
        image: { src: 'projets/rayon-x/extrait-2.jpg', legende: 'L’enregistrement en studio', l: 720, h: 1280 },
      },
      {
        titre: 'Préparer la sortie',
        texte: [
          "Un épisode ne suffit pas, il faut aussi qu'il trouve son public. J'ai conçu et rédigé le plan de lancement de la série.",
          "J'y ai fixé les objectifs marketing et leurs indicateurs, la stratégie de communication, les formats de contenus par plateforme et le calendrier de lancement.",
        ],
        image: { src: 'projets/rayon-x/plan/p-14.jpg', legende: 'Le calendrier de lancement', l: 1406, h: 1988 },
      },
    ],
    clipsTitre: 'Trois extraits pour les réseaux',
    clipsTexte: 'Des vidéos verticales et sous-titrées, tirées de l’épisode, pour TikTok, Instagram et YouTube Shorts.',
    clips: [
      { src: 'projets/rayon-x/extrait-1.mp4', affiche: 'projets/rayon-x/extrait-1.jpg', titre: 'Extrait 1' },
      { src: 'projets/rayon-x/extrait-2.mp4', affiche: 'projets/rayon-x/extrait-2.jpg', titre: 'Extrait 2' },
      { src: 'projets/rayon-x/extrait-3.mp4', affiche: 'projets/rayon-x/extrait-3.jpg', titre: 'Extrait 3' },
    ],
    documentsTitre: 'Le plan de lancement',
    documentsTexte: 'Objectifs, cible, plateformes, calendrier et budget : le document que j’ai rédigé pour accompagner la sortie, et la page de présentation de l’épisode.',
    documents: [
      { src: 'projets/rayon-x/plan/p-01.jpg', mini: 'projets/rayon-x/plan/p-01-mini.jpg', titre: 'Concept et objectifs marketing', paysage: false, l: 637, h: 900, suite: ['projets/rayon-x/plan/p-02.jpg', 'projets/rayon-x/plan/p-03.jpg', 'projets/rayon-x/plan/p-04.jpg'] },
      { src: 'projets/rayon-x/plan/p-05.jpg', mini: 'projets/rayon-x/plan/p-05-mini.jpg', titre: 'Objectifs et KPI', paysage: false, l: 637, h: 900 },
      { src: 'projets/rayon-x/plan/p-06.jpg', mini: 'projets/rayon-x/plan/p-06-mini.jpg', titre: 'Cible', paysage: false, l: 637, h: 900, suite: ['projets/rayon-x/plan/p-07.jpg'] },
      { src: 'projets/rayon-x/plan/p-08.jpg', mini: 'projets/rayon-x/plan/p-08-mini.jpg', titre: 'Stratégie de communication', paysage: false, l: 637, h: 900, suite: ['projets/rayon-x/plan/p-09.jpg', 'projets/rayon-x/plan/p-10.jpg', 'projets/rayon-x/plan/p-11.jpg', 'projets/rayon-x/plan/p-12.jpg', 'projets/rayon-x/plan/p-13.jpg'] },
      { src: 'projets/rayon-x/plan/p-14.jpg', mini: 'projets/rayon-x/plan/p-14-mini.jpg', titre: 'Calendrier de lancement', paysage: false, l: 637, h: 900 },
      { src: 'projets/rayon-x/plan/p-15.jpg', mini: 'projets/rayon-x/plan/p-15-mini.jpg', titre: 'Budget', paysage: false, l: 637, h: 900, suite: ['projets/rayon-x/plan/p-16.jpg', 'projets/rayon-x/plan/p-17.jpg'] },
      { src: 'projets/rayon-x/page-episode.jpg', mini: 'projets/rayon-x/page-episode-mini.jpg', titre: 'Page de l’épisode', paysage: false, l: 636, h: 900 },
    ],
    teinte: ['#6f6bff', '#0b0a3a'],
    image: 'projets/rayon-x/logo.jpg',
    couverture: { src: 'projets/rayon-x/couverture.jpg', legende: 'Le visuel de la série Rayon X' },
  },
  {
    // Contenu réel, tiré de l'explication du projet.
    slug: 'jo-paris',
    titre: 'Jeux Olympiques de Paris 2024',
    titreCarte: 'Paris 2024',
    categorie: 'Événementiel',
    annee: '2024',
    role: 'Responsable des accès',
    infos: [
      { label: 'Site', valeur: 'Grand Palais' },
      { label: 'Équipe', valeur: 'Six personnes' },
    ],
    resume: 'Au Grand Palais, jusqu’à 6 000 spectateurs à faire entrer. J’étais responsable des accès du site, avec une équipe de six personnes.',
    description: [
      "Pendant les Jeux, je supervisais le contrôle des accès du Grand Palais. Depuis un local de supervision, je suivais en temps réel le nombre de spectateurs entrés, je repérais les anomalies de billetterie et j'intervenais dès qu'une fraude ou un problème se répétait.",
      "Le reste du temps, j'étais sur le terrain, à accueillir et orienter les spectateurs. Il fallait être présente en continu, coordonner l'équipe et réagir vite au moindre imprévu.",
    ],
    enGrand: 'Jusqu’à 6 000 spectateurs.',
    blocs: [
      {
        titre: 'Un œil sur chaque entrée',
        texte: [
          "Je gérais la billetterie et le contrôle des accès du grand public sur tout le site. Depuis un poste central, je voyais les entrées se remplir et le compteur de spectateurs monter.",
          "Je vérifiais que les lecteurs de billets et les imprimantes fonctionnaient, je surveillais les anomalies et les tentatives de fraude, et je tranchais quand il le fallait pour que les files continuent d'avancer.",
        ],
        image: { src: 'projets/jo-paris/entree.jpg', legende: 'Une entrée du Grand Palais', l: 900, h: 1600 },
      },
      {
        titre: 'Six personnes à placer au bon endroit',
        texte: [
          "Mon équipe était répartie sur les différentes entrées. J'organisais les postes et je déplaçais les agents selon l'affluence.",
          "Je leur présentais le matériel et je les accompagnais dans son utilisation. Je restais en lien avec eux à distance pour régler les difficultés, et je coordonnais notre travail avec les prestataires, On Location et Wetix.",
        ],
        image: { src: 'projets/jo-paris/avant-ouverture.jpg', legende: 'La salle avant l’arrivée du public', l: 900, h: 1600 },
      },
      {
        titre: 'Accueillir le monde entier',
        texte: [
          "Aux entrées, j'accueillais les spectateurs, je contrôlais leurs billets et je les orientais dans le site. J'ai aussi reçu des personnalités publiques, politiques et sportives, et des délégations étrangères.",
          "Les visiteurs venaient de plus de 200 pays. Je parlais des langues étrangères tous les jours.",
        ],
        image: { src: 'projets/jo-paris/supporters.jpg', legende: 'Le public pendant une épreuve', l: 720, h: 1280, clip: 'projets/jo-paris/supporters.mp4' },
      },
    ],
    galerie: [
      { src: 'projets/jo-paris/assaut.jpg', legende: 'Un assaut d’escrime', l: 720, h: 1280, clip: 'projets/jo-paris/assaut.mp4' },
      { src: 'projets/jo-paris/presentation.jpg', legende: 'Présentation des équipes', l: 1200, h: 1600 },
      { src: 'projets/jo-paris/nef.jpg', legende: 'Sous la nef', l: 1200, h: 1600 },
      { src: 'projets/jo-paris/drapeaux.jpg', legende: 'Les drapeaux sous la verrière', l: 900, h: 1600 },
      { src: 'projets/jo-paris/ambiance.jpg', legende: 'La salle pendant une épreuve', l: 900, h: 1600 },
      { src: 'projets/jo-paris/grand-palais.jpg', legende: 'Le Grand Palais aux couleurs des Jeux', l: 1200, h: 1600 },
    ],
    teinte: ['#3d8bff', '#020f2a'],
    image: 'projets/jo-paris/entree.jpg',
    couverture: { src: 'projets/jo-paris/salle.jpg', legende: 'La salle d’escrime du Grand Palais' },
  },
  {
    slug: 'figuration',
    titre: 'Figuration',
    categorie: 'Plateau',
    annee: '2021 — 2023',
    role: 'Figuration',
    resume: 'Plusieurs expériences de figuration sur des tournages.',
    description: [
      "Une dizaine de jours de figuration sur des séries télévisées, un long métrage et deux publicités tournées en Île-de-France.",
      "L'occasion d'observer de près le fonctionnement d'un plateau : rôle de la régie, enchaînement des prises, communication entre mise en scène et équipes techniques.",
    ],
    teinte: ['#ffd23d', '#2a2002'],
  },
];

// Pour chaque étape : image (logo ou photo) affichée au survol.
// Mettre le fichier dans /public/parcours/ puis ajouter  image: 'parcours/mon-image.jpg'
// [À COMPLÉTER] dates et textes FICTIFS, en attendant les vraies informations.
export const parcours: { periode: string; structure: string; poste: string; texte: string; image?: string }[] = [
  {
    periode: '2024 — 2025',
    structure: 'Canal+ Sport',
    poste: 'Assistante de production',
    texte:
      'Coordination d’une vingtaine de programmes sportifs sur sept chaînes : préparation des émissions, suivi de la diffusion et supervision sur site des productions externes.',
  },
  {
    periode: '2023 — 2024',
    structure: 'CSTAR · groupe CANAL+',
    poste: 'Alternance · Assistante de production',
    texte:
      'Sept émissions musicales par semaine : production en autonomie de DNM et de Top Streaming, participation à cinq autres programmes, des conducteurs à la livraison à l’antenne.',
  },
  {
    periode: '2022 — 2023',
    structure: 'MyFuture',
    poste: 'Alternance · Cheffe de projet',
    texte:
      'Plus de 300 événements diffusés en direct en un an, des tournages partout en France avec une journaliste et un cadreur, et le suivi des vidéos jusqu’à leur mise en ligne sur YouTube.',
  },
  {
    periode: 'Juillet — août 2024',
    structure: 'Jeux Olympiques de Paris 2024',
    poste: 'Responsable des accès · Grand Palais',
    texte:
      'Supervision du contrôle des accès d’un site pouvant accueillir 6 000 spectateurs, management d’une équipe de six personnes et accueil de visiteurs venus de plus de 200 pays.',
  },
];
