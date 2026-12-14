// Réalisations de JOJACOM affichées sur le site.
// RÈGLE : ne publier qu'avec l'accord du client, sans coordonnées personnelles
// (noms, téléphones, e-mails de particuliers) ni marques de tiers non autorisées.
// Images : public/realisations/, format WebP, 1400 px maximum.

export type RealisationCategory =
    | "Identité visuelle" | "Supports imprimés" | "Signalétique" | "Packaging" | "Visuels digitaux"
    | "Affichage" | "Édition" | "Événementiel" | "Textile";

export interface Realisation {
    client: string;
    title: string;              // ce qui a été réalisé
    category: RealisationCategory;
    image: string;              // chemin dans public/
    width: number;
    height: number;
    alt: string;                // description pour Google et les lecteurs d'écran
    year?: string;              // seulement si l'année est connue
    note?: string;              // mention obligatoire (simulation, image générée par IA…)
}

export const realisations: Realisation[] = [
    {
        client: "OMS · Dakar 2026",
        title: "Bannière « Let's Move Dakar 2026 »",
        category: "Supports imprimés",
        image: "/realisations/banniere-lets-move-dakar-2026-oms.webp",
        width: 1134, height: 567,
        alt: "Bannière jaune et orange « Let's Move Dakar 2026 » de l'Organisation mondiale de la Santé, avec la mascotte lion des Jeux Olympiques de la Jeunesse et des silhouettes d'athlètes",
    },
    {
        client: "Pro Clean Thiès",
        title: "Bandeaux de façade d'un pressing",
        category: "Signalétique",
        image: "/realisations/bandeau-pro-clean-thies.webp",
        width: 1400, height: 770,
        alt: "Bandeau de façade Pro Clean Thiès « Pressing Blanchisserie » en bleu et vert, avec pile de linge plié, machine et numéros de téléphone du pressing",
        year: "2026",
    },
    {
        client: "Caisse de Sécurité Sociale",
        title: "Habillage de borne interactive",
        category: "Signalétique",
        image: "/realisations/habillage-borne-caisse-securite-sociale.webp",
        width: 720, height: 1080,
        alt: "Présentation de l'habillage d'une borne tactile aux couleurs de la Caisse de Sécurité Sociale : vues de face, de côté et arrière, valeurs de l'institution et palette bleu et orange",
    },
    {
        client: "OMS · Dakar 2026",
        title: "Visuels du parcours en 5 étapes",
        category: "Visuels digitaux",
        image: "/realisations/visuels-parcours-dakar-2026-oms.webp",
        width: 1400, height: 939,
        alt: "Cinq visuels carrés numérotés aux couleurs vives, Connect, Challenge, Explore, Check et Act, montrant de jeunes athlètes africains pour le Sport & Health Lab de l'OMS à Dakar 2026",
    },
    {
        client: "Saint-Louisienne Traiteur",
        title: "Étiquette de seau « Ngalakh »",
        category: "Packaging",
        image: "/realisations/etiquette-ngalakh-saint-louisienne-traiteur.webp",
        width: 1286, height: 1400,
        alt: "Seau de ngalakh Saint-Louisienne Traiteur avec son étiquette : pont Faidherbe stylisé, déclinaisons araw et beignet dougoupe, recette traditionnelle sans essence, numéros masqués",
    },
    {
        client: "OMS · Dakar 2026",
        title: "Kakémonos du Sport & Health Lab",
        category: "Supports imprimés",
        image: "/realisations/kakemonos-sport-health-lab-dakar-2026-oms.webp",
        width: 1098, height: 1248,
        alt: "Deux kakémonos Dakar 2026 et OMS : « Let's Move » vert avec la mascotte lion, et « Bienvenue dans le Sport & Health Lab » bleu avec les thèmes santé mentale, hygiène menstruelle, sport et MNT",
    },
    {
        client: "Hygeia",
        title: "Gamme d'étiquettes de pots",
        category: "Packaging",
        image: "/realisations/etiquettes-pots-hygeia.webp",
        width: 1400, height: 400,
        alt: "Quatre pots Hygeia avec leurs étiquettes : baume Dermatose vert, crème Teigne tondante bleue, pommade Anti-parasitaire violette, lettrage doré et mention usage externe",
    },
    {
        client: "African West Technology",
        title: "Flyer « Bornes interactives »",
        category: "Supports imprimés",
        image: "/realisations/flyer-bornes-interactives-african-west-technology.webp",
        width: 999, height: 1400,
        alt: "Flyer A4 d'African West Technology présentant une borne interactive tactile, avec les avantages du produit et un appel à demander une démonstration",
    },
    {
        client: "LONASE",
        title: "Cartes de visite de la direction (dorure)",
        category: "Supports imprimés",
        image: "/realisations/cartes-de-visite-lonase-dorure.webp",
        width: 918, height: 1152,
        alt: "Cartes de visite de la Loterie Nationale Sénégalaise : recto vert avec logo en dorure, verso crème pour le Directeur général, coordonnées masquées",
    },
    {
        client: "Legui",
        title: "Création de logo",
        category: "Identité visuelle",
        image: "/realisations/logo-legui.webp",
        width: 933, height: 1400,
        alt: "Logo Legui : une lettre G verte formant une horloge, avec des traits jaunes évoquant la vitesse",
    },
    {
        client: "Katour 224",
        title: "Panneau publicitaire de restaurant",
        category: "Signalétique",
        image: "/realisations/panneau-restaurant-katour-224.webp",
        width: 1100, height: 1100,
        alt: "Panneau vertical bordeaux et or du restaurant Katour 224 dans une rue de Dakar, présentant plats africains, fast-food et numéros de livraison",
    },
    {
        client: "Labyrinthe",
        title: "Logo d'imprimerie numérique",
        category: "Identité visuelle",
        image: "/realisations/logo-labyrinthe-imprimerie-numerique.webp",
        width: 1264, height: 843,
        alt: "Logo Labyrinthe Imprimerie Numérique : un labyrinthe circulaire noir avec un point vert au centre",
    },
    {
        client: "African West Technology",
        title: "Kakémono « Fluidifiez votre accueil »",
        category: "Supports imprimés",
        image: "/realisations/kakemono-african-west-technology.webp",
        width: 595, height: 1400,
        alt: "Kakémono d'African West Technology présentant une borne d'accueil sans contact avec impression de tickets",
    },
    {
        client: "Saint-Louisienne Traiteur",
        title: "Création de logo",
        category: "Identité visuelle",
        image: "/realisations/logo-saint-louisienne-traiteur.webp",
        width: 1170, height: 557,
        alt: "Logo Saint-Louisienne Traiteur : le pont Faidherbe stylisé en bleu, avec une cuillère et une fourchette croisées",
    },
    {
        client: "AFEE-BI Consulting",
        title: "Affiche de formation",
        category: "Supports imprimés",
        image: "/realisations/affiche-formation-afee-bi-consulting.webp",
        width: 786, height: 1400,
        alt: "Affiche d'AFEE-BI Consulting pour un certificat en contrôle de gestion pratique, avec une formatrice souriante devant un ordinateur",
    },
    {
        client: "Floss Fo Academy",
        title: "Logo et badge",
        category: "Identité visuelle",
        image: "/realisations/logo-floss-fo-academy.webp",
        width: 1400, height: 762,
        alt: "Logo Floss Fo Academy bleu marine et or, avec un radeau à voile, décliné sur une carte et un badge",
    },
    {
        client: "African West Technology",
        title: "Enseigne en relief",
        category: "Signalétique",
        image: "/realisations/enseigne-logo-african-west-technology.webp",
        width: 788, height: 1400,
        alt: "Enseigne découpée African West Technology : une spirale orange autour du continent africain et le mot Technology sur fond rouge",
    },
    {
        client: "LONASE",
        title: "Cartes de visite recto verso",
        category: "Supports imprimés",
        image: "/realisations/cartes-de-visite-lonase-option-1.webp",
        width: 515, height: 575,
        alt: "Carte de visite recto verso de la LONASE pour le Directeur du marketing et de la communication, vert et or, coordonnées et QR code masqués",
    },
    {
        client: "La Scène Verte",
        title: "Création de logo",
        category: "Identité visuelle",
        image: "/realisations/logo-la-scene-verte.webp",
        width: 291, height: 291,
        alt: "Logo La Scène Verte : un cercle de vagues et de notes de musique vert clair sur fond vert",
    },
    {
        client: "OMS · Dakar 2026",
        title: "Cadre photo « Let's Move »",
        category: "Supports imprimés",
        image: "/realisations/cadre-photo-lets-move-dakar-2026-oms.webp",
        width: 709, height: 850,
        alt: "Cadre photo géant jaune et orange « Let's Move Dakar 2026 » avec la mascotte lion et les thèmes du Sport & Health Lab",
    },
    {
        client: "JOJACOM",
        title: "Affiche « Ensemble illuminons Octobre Rose »",
        category: "Visuels digitaux",
        image: "/realisations/affiche-octobre-rose-jojacom.webp",
        width: 897, height: 1004,
        alt: "Affiche violette et rose Octobre Rose de JOJACOM : un homme en tenue traditionnelle et turban, ordinateur portable sur les genoux, et le message « Ensemble illuminons Octobre Rose »",
        year: "2024",
        note: "Personnage généré par intelligence artificielle.",
    },
    {
        client: "Porteur de projet privé",
        title: "Dossier de demande de financement (12 pages)",
        category: "Supports imprimés",
        image: "/realisations/dossier-embouche-bovine.webp",
        width: 1082, height: 1400,
        alt: "Couverture du dossier « Projet individuel d'embouche bovine » : baobab et bovins en silhouette sur fond vert, demande de financement auprès de la DER/FJ, nom du porteur masqué",
        year: "2026",
    },
];
