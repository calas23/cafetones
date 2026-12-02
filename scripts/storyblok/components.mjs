// Définition des composants Storyblok (schémas envoyés par le bootstrap).
// C'est LA référence des blocs : nom technique, nom affiché, champs typés.

/* helpers */
const text = (display_name, extra = {}) => ({ type: "text", display_name, ...extra });
const textarea = (display_name, extra = {}) => ({ type: "textarea", display_name, ...extra });
const boolean = (display_name, extra = {}) => ({ type: "boolean", display_name, ...extra });
const number = (display_name, extra = {}) => ({ type: "number", display_name, ...extra });
const HEX_RE = "^#[0-9A-Fa-f]{6}$";
const HEX_HELP = "Code couleur hexadécimal à 6 caractères, ex. #8E1B1B. Vide = couleur de la palette choisie.";
const asset = (display_name, extra = {}) => ({ type: "asset", filetypes: ["images"], display_name, ...extra });
const richtext = (display_name, extra = {}) => ({ type: "richtext", display_name, ...extra });
const bloks = (display_name, whitelist, extra = {}) => ({
  type: "bloks",
  display_name,
  restrict_components: true,
  component_whitelist: whitelist,
  ...extra,
});
const option = (display_name, options, extra = {}) => ({
  type: "option",
  display_name,
  options: options.map(([value, name]) => ({ value, name })),
  ...extra,
});

const MINI_FORMAT = "Astuce : *mot* → italique décoratif, retour à la ligne conservé.";

const ICON_OPTIONS = [
  ["phone", "Téléphone"],
  ["map-pin", "Épingle carte"],
  ["mail", "Enveloppe"],
  ["clock", "Horloge"],
  ["arrow-right", "Flèche droite"],
  ["check", "Coche"],
  ["chevron-down", "Chevron bas"],
  ["star", "Étoile"],
  ["bell", "Cloche"],
  ["coffee", "Machine à café"],
  ["medal", "Médaille"],
  ["shield", "Bouclier"],
  ["pin-check", "Épingle coche"],
  ["users", "Personnes"],
  ["file-invoice", "Facture"],
  ["file-text", "Document"],
  ["wrench", "Clé à molette"],
  ["check-circle", "Coche cercle"],
  ["globe", "Globe"],
];

// Illustrations de section : une image (photo ou PNG) de chaque côté du titre, sur ordinateur —
// gauche, droite, ou les deux. Chaque côté a son image, sa largeur, son opacité et son miroir.
// Les clés sans « left » sont celles du côté droit (historique : champ unique « Illustration »).
const ILLUSTRATION_FIELDS = {
  illustration_left_image: asset("Illustration gauche — image", {
    description: "Image (photo ou PNG à fond transparent) affichée à gauche du titre de la section, sur ordinateur (masquée sur mobile). Vide = rien à gauche.",
  }),
  illustration_left_width: number("Illustration gauche — largeur (px)", {
    description: "Vide = 120. Entre 40 et 1000.",
  }),
  illustration_left_opacity: number("Illustration gauche — opacité (%)", {
    description: "100 = opaque (défaut), 30 = très transparente. Entre 5 et 100.",
  }),
  illustration_left_flip: boolean("Illustration gauche — miroir horizontal", {
    description: "Retourne l'image de gauche à droite.",
  }),
  illustration_left_offset: number("Illustration gauche — écart avec le titre (px)", {
    description: "Éloigne l'image du titre (nombre positif, ex. 100) ou la rapproche (nombre négatif, ex. -150). Vide = position actuelle. Entre -800 et 800.",
  }),
  illustration_image: asset("Illustration droite — image", {
    description: "Image (photo ou PNG à fond transparent) affichée à droite du titre de la section, sur ordinateur (masquée sur mobile). Vide = rien à droite.",
  }),
  illustration_width: number("Illustration droite — largeur (px)", {
    description: "Vide = 120. Entre 40 et 1000.",
  }),
  illustration_opacity: number("Illustration droite — opacité (%)", {
    description: "100 = opaque (défaut), 30 = très transparente. Entre 5 et 100.",
  }),
  illustration_flip: boolean("Illustration droite — miroir horizontal", {
    description: "Retourne l'image de gauche à droite, par exemple pour orienter une tasse vers le texte.",
  }),
  illustration_offset: number("Illustration droite — écart avec le titre (px)", {
    description: "Éloigne l'image du titre (nombre positif, ex. 100) ou la rapproche (nombre négatif, ex. -150). Vide = position actuelle. Entre -800 et 800.",
  }),
};

const DELAY = text("Délai d'animation (1-4, vide = aucun)", {
  description: "Décalage de l'apparition au scroll, comme sur le site d'origine.",
});

const IMAGE_DIMS = {
  image_width: text("Largeur HTML de l'image (px)"),
  image_height: text("Hauteur HTML de l'image (px)"),
};

const SECTION_WHITELIST = [
  "hero_home",
  "page_hero",
  "landing_hero",
  "part_hero",
  "chr_hero",
  "stats_section",
  "universes_section",
  "products_home_section",
  "espresso_text_section",
  "certifications_section",
  "reassurance_section",
  "steps_section",
  "pricing_section",
  "b2b_section",
  "cta_section",
  "quote_form_section",
  "chr_products_section",
  "chr_extras_section",
  "gamme_filters",
  "pricing_note",
  "gamme_section",
  "part_products_section",
  "pastries_section",
  "part_contact_section",
  "contact_section",
  "faq_section",
  "about_story_section",
  "roasters_section",
  "cert_cards_section",
  "airpur_section",
  "legal_section",
  "sticky_cta",
];

/* ---------------- composants ---------------- */

export const GROUPS = ["Pages", "Sections", "Éléments"];

// Polices Google Fonts proposées pour les titres (clés = lib/fonts.ts DISPLAY_FONTS).
const DISPLAY_FONT_OPTIONS = [
  ["playfair", "Playfair Display — serif élégante (par défaut)"],
  ["lora", "Lora — serif douce"],
  ["merriweather", "Merriweather — serif classique"],
  ["dm-serif", "DM Serif Display — serif d'affiche"],
  ["fraunces", "Fraunces — serif chaleureuse"],
  ["abril", "Abril Fatface — gros titres d'affiche"],
  ["poppins", "Poppins — sans-serif ronde"],
  ["montserrat", "Montserrat — sans-serif moderne"],
  ["raleway", "Raleway — sans-serif fine"],
  ["fredoka", "Fredoka — ronde et ludique"],
  ["nunito", "Nunito — ronde et douce"],
  ["baloo-2", "Baloo 2 — ronde et joyeuse"],
  ["bebas", "Bebas Neue — capitales d'affiche"],
  ["caveat", "Caveat — manuscrite"],
];

// Polices Google Fonts proposées pour le texte (clés = lib/fonts.ts BODY_FONTS).
const BODY_FONT_OPTIONS = [
  ["dm-sans", "DM Sans — sans-serif (par défaut)"],
  ["inter", "Inter — sans-serif neutre"],
  ["nunito", "Nunito — ronde et douce"],
  ["poppins", "Poppins — sans-serif ronde"],
  ["work-sans", "Work Sans — sans-serif sobre"],
  ["source-sans", "Source Sans 3 — sans-serif lisible"],
  ["lato", "Lato — sans-serif classique"],
  ["raleway", "Raleway — sans-serif fine"],
  ["lora", "Lora — serif douce"],
  ["merriweather", "Merriweather — serif classique"],
];
// Toutes les polices, sans doublon (clés = lib/fonts.ts ALL_FONTS).
const ALL_FONT_OPTIONS = [...BODY_FONT_OPTIONS, ...DISPLAY_FONT_OPTIONS].filter(
  ([key], i, arr) => arr.findIndex(([k]) => k === key) === i,
);
// Datasource « Polices » : alimente toutes les listes déroulantes « police » du space.
// Le bootstrap la crée et y ajoute les polices du code ; la cliente peut y ajouter les siennes
// (Name = libellé, Value = nom exact Google Fonts ou adresse « embed » css2).
export const FONT_DATASOURCE = {
  slug: "polices",
  name: "Polices (listes de typographie)",
  entries: ALL_FONT_OPTIONS.map(([value, name]) => ({ name: name.replace(" (par défaut)", ""), value })),
};
const FONT_HELP_ADD = "Pour ajouter des polices à cette liste : Content → Datasources → Polices.";
const FONT_HELP = "Vide = police par défaut. " + FONT_HELP_ADD;
// Liste déroulante de polices alimentée par la datasource.
const fontOption = (display_name, extra = {}) => ({
  type: "option",
  display_name,
  source: "internal",
  datasource_slug: FONT_DATASOURCE.slug,
  description: FONT_HELP,
  ...extra,
});

// Paire de champs « police / taille » d'un texte d'un bloc (lib/fonts.ts blockTextStyle(blok, prefix)).
// Champs d'un badge : police, taille du texte, taille du fond, couleurs (lib/fonts.ts badgeStyle()).
const badgeFields = (prefix = "badge", label = "Badge") => ({
  [`${prefix}_font`]: fontOption(`${label} — police`),
  [`${prefix}_scale`]: number(`${label} — taille (%)`, {
    description: "Agrandit ou réduit tout le badge d'un coup : texte, fond et icône. 100 = actuelle, 150 = une fois et demie plus grand, 70 = plus petit. Entre 50 et 300. Les deux réglages suivants affinent séparément le texte et le fond.",
  }),
  [`${prefix}_text_size`]: number(`${label} — taille du texte (%)`, { description: "Texte seul. 100 = taille actuelle. Entre 50 et 300." }),
  [`${prefix}_size`]: number(`${label} — taille du fond (%)`, { description: "Épaisseur du fond autour du texte. 100 = actuelle. Entre 50 et 300." }),
  [`${prefix}_bg`]: text(`${label} — couleur de fond`, { regex: HEX_RE, description: "Code hex, ex. #1C3559. Vide = couleur du style choisi." }),
  [`${prefix}_color`]: text(`${label} — couleur du texte`, { regex: HEX_RE, description: "Code hex, ex. #FFFFFF. Vide = couleur du style choisi." }),
});
const BADGE_KEYS = (prefix = "badge") => [`${prefix}_font`, `${prefix}_scale`, `${prefix}_text_size`, `${prefix}_size`, `${prefix}_bg`, `${prefix}_color`];
const typo = (prefix, label) => ({
  [`${prefix}_font`]: fontOption(`${label} — police`),
  [`${prefix}_size`]: number(`${label} — taille (%)`, { description: "100 = taille actuelle. Entre 50 et 300." }),
  [`${prefix}_color`]: text(`${label} — couleur`, { regex: HEX_RE, description: "Code hex, ex. #1C3559. Vide = couleur d'origine." }),
});

export const COMPONENTS = [
  {
    name: "page",
    display_name: "Page",
    is_root: true,
    is_nestable: false,
    group: "Pages",
    schema: {
      body: bloks("Sections de la page", SECTION_WHITELIST),
      "tab-typo": { type: "tab", display_name: "Typographie", keys: ["font_display", "font_body", "heading_scale", "page_zoom"] },
      font_display: fontOption("Police des titres de cette page", { description: "Vide = police des titres du site. " + FONT_HELP_ADD }),
      font_body: fontOption("Police du texte de cette page", { description: "Vide = police du texte du site. " + FONT_HELP_ADD }),
      heading_scale: number("Taille des titres de cette page (%)", { description: "100 = actuelle. Entre 50 et 250." }),
      page_zoom: number("Taille de toute la page (%)", { description: "Réduit ou agrandit tout le contenu de la page (hors en-tête et pied de page). 100 = actuelle. Entre 50 et 150." }),
      "tab-seo": { type: "tab", display_name: "SEO", keys: ["seo_title", "seo_description", "og_title", "og_description", "breadcrumb_label", "breadcrumb_path", "jsonld"] },
      seo_title: text("Titre SEO (onglet navigateur / Google)"),
      seo_description: textarea("Description SEO"),
      og_title: text("Titre de partage (réseaux sociaux)"),
      og_description: textarea("Description de partage"),
      breadcrumb_label: text("Libellé du fil d'Ariane (vide = pas de fil d'Ariane)"),
      breadcrumb_path: text("Chemin de la page (rempli automatiquement)", { description: "Ex. /pages/contact — utilisé par le fil d'Ariane." }),
      jsonld: textarea("Données structurées JSON-LD (avancé — ne pas toucher)"),
      "tab-avance": { type: "tab", display_name: "Avancé", keys: ["style_scopes"] },
      style_scopes: {
        type: "options",
        display_name: "Styles de page chargés",
        description:
          "Laisser vide pour une nouvelle page : les styles sont choisis automatiquement selon les sections utilisées.",
        options: [
          { value: "home", name: "Accueil" },
          { value: "about", name: "À propos" },
          { value: "chr", name: "CHR" },
          { value: "contact", name: "Contact" },
          { value: "gamme", name: "Gamme" },
          { value: "landing", name: "Bureau (landing)" },
          { value: "particuliers", name: "Particuliers" },
        ],
      },
    },
  },
  {
    name: "site_settings",
    display_name: "Réglages du site (header, footer, contact)",
    is_root: true,
    is_nestable: false,
    group: "Pages",
    schema: {
      logo: asset("Logo"),
      logo_height: number("Hauteur du logo du menu (px)", {
        description: "Vide = 64 sur ordinateur et 48 sur mobile (tailles d'origine). Valeur entre 24 et 160 ; la barre de menu s'agrandit automatiquement si besoin.",
      }),
      header_layout: option("Disposition de l'en-tête", [
        ["wide", "Toute la largeur de l'écran (défaut)"],
        ["site", "Alignée sur la largeur du site (1 200 px)"],
      ], { default_value: "wide" }),
      header_nav_gap: number("Espace entre les liens du menu (px)", {
        description: "Vide = 24 (32 sur grand écran). Entre 8 et 120.",
      }),
      header_actions_gap: number("Espace autour du téléphone et du bouton (px)", {
        description: "Vide = 16. Entre 8 et 120.",
      }),
      phone: text("Numéro de téléphone principal"),
      cta_label: text("Bouton d'en-tête — texte"),
      cta_link: text("Bouton d'en-tête — lien"),
      nav_links: bloks("Liens du menu", ["nav_link"]),
      mobile_menu_cta_label: text("Menu mobile — bouton texte"),
      mobile_menu_cta_link: text("Menu mobile — bouton lien"),
      "tab-footer": { type: "tab", display_name: "Pied de page", keys: ["footer_desc", "footer_nav_heading", "footer_nav_links", "footer_cafes_heading", "footer_cafes_links", "footer_contact_heading", "address", "email", "hours", "instagram_url", "instagram_label", "footer_icon_size", "copyright", "legal_label", "legal_link", "privacy_label", "privacy_link", "footer_layout", "footer_logo_height", "footer_zoom", "footer_text_size", "footer_heading_color", "footer_text_color", "footer_bg"] },
      footer_desc: textarea("Texte de présentation"),
      footer_nav_heading: text("Titre colonne navigation"),
      footer_nav_links: bloks("Liens colonne navigation", ["nav_link"]),
      footer_cafes_heading: text("Titre colonne cafés"),
      footer_cafes_links: bloks("Liens colonne cafés", ["nav_link"]),
      footer_contact_heading: text("Titre colonne contact"),
      address: text("Adresse"),
      email: text("Email"),
      hours: text("Horaires"),
      instagram_url: text("Lien Instagram", {
        description: "Adresse de la page Instagram, ex. https://www.instagram.com/cafetones75/ — vide = pas de ligne Instagram dans la colonne Contact.",
      }),
      instagram_label: text("Instagram — texte affiché", {
        description: "Vide = @cafetones75 (pseudo déduit de l'adresse).",
      }),
      footer_icon_size: number("Taille des icônes de la colonne Contact (px)", {
        description: "Vide = 16 (taille d'origine). Ex. 22 pour des icônes plus grandes. Entre 12 et 48.",
      }),
      copyright: text("Ligne de copyright"),
      legal_label: text("Lien mentions légales — texte"),
      legal_link: text("Lien mentions légales — URL"),
      privacy_label: text("Lien confidentialité — texte"),
      privacy_link: text("Lien confidentialité — URL"),
      footer_layout: option("Disposition du pied de page", [
        ["wide", "Logo et présentation à gauche, colonnes à droite, toute la largeur (défaut)"],
        ["site", "Colonnes réparties sur la largeur du site (ancienne disposition)"],
      ], { default_value: "wide" }),
      footer_logo_height: number("Hauteur du logo du pied de page (px)", {
        description: "Vide = 36 (taille d'origine). Entre 12 et 160.",
      }),
      footer_zoom: number("Taille du pied de page (%)", {
        description: "Réduit ou agrandit tout le pied de page : logo, textes, espaces. 100 = actuelle. Entre 50 et 150.",
      }),
      footer_text_size: number("Taille des textes du pied de page (%)", {
        description: "Textes seuls (présentation, titres de colonnes, liens, coordonnées, ligne du bas). 100 = actuelle. Entre 50 et 200.",
      }),
      footer_heading_color: text("Couleur des titres de colonnes (Navigation, Nos cafés, Contact)", {
        regex: HEX_RE,
        description: "Code hex, ex. #F6C543. Vide = couleur de la palette.",
      }),
      footer_text_color: text("Couleur des textes du pied de page", {
        regex: HEX_RE,
        description: "Présentation, liens, coordonnées, ligne du bas. Code hex, ex. #FFFFFF. Vide = couleur de la palette.",
      }),
      footer_bg: text("Couleur de fond du pied de page", {
        regex: HEX_RE,
        description: "Code hex, ex. #1C3559. Vide = couleur foncée de la palette.",
      }),
      "tab-couleurs": { type: "tab", display_name: "Couleurs", keys: ["palette", "color_dark", "color_accent", "color_bg", "color_bg_alt", "color_text"] },
      palette: option("Palette", [
        ["rouge-creme", "Rouge & crème (par défaut)"],
        ["cafe", "Café d'origine (brun & caramel)"],
        ["sicilia", "Sicilia (bleu cobalt & rouge tomate)"],
        ["orange", "Tout orange (terre cuite)"],
        ["marine", "Bleu marine & rouge bistro"],
      ], {
        default_value: "rouge-creme",
        description: "Palette prête à l'emploi. Les 5 codes ci-dessous, s'ils sont remplis, remplacent la couleur correspondante ; tout le reste (nuances, bordures, ombres) est calculé automatiquement.",
      }),
      color_dark: text("Couleur foncée (sections sombres, titres, pied de page)", { regex: HEX_RE, description: HEX_HELP }),
      color_accent: text("Couleur d'accent (boutons, badges, liens)", { regex: HEX_RE, description: HEX_HELP }),
      color_bg: text("Fond des pages", { regex: HEX_RE, description: HEX_HELP }),
      color_bg_alt: text("Fond des sections alternées", { regex: HEX_RE, description: HEX_HELP }),
      color_text: text("Couleur du texte", { regex: HEX_RE, description: HEX_HELP }),
      "tab-polices": { type: "tab", display_name: "Polices", keys: ["font_display", "font_body", "font_subtitle", "text_scale", "heading_scale", "subtitle_scale"] },
      "tab-mobile": { type: "tab", display_name: "Téléphone", keys: ["mobile_scale"] },
      font_display: fontOption("Police des titres", {
        default_value: "playfair",
        description: "Police des titres (h1, h2, h3, chiffres clés). Vide = Playfair Display. " + FONT_HELP_ADD,
      }),
      font_body: fontOption("Police du texte", {
        default_value: "dm-sans",
        description: "Police des paragraphes, menus, boutons et formulaires. Vide = DM Sans. " + FONT_HELP_ADD,
      }),
      font_subtitle: fontOption("Police des sous-titres", {
        description: "Tous les sous-titres du site d'un coup (lignes sous les titres des bandeaux et des sections). Vide = police du texte. Un « Sous-titre — police » réglé dans une section prime sur ce choix. " + FONT_HELP_ADD,
      }),
      text_scale: number("Taille du texte (%)", {
        description: "100 = taille actuelle. Ex. 90 = un peu plus petit, 115 = un peu plus grand. Agit sur tout le site, titres et espacements compris. Entre 70 et 150.",
      }),
      heading_scale: number("Taille des titres (%)", {
        description: "100 = taille actuelle. Agit sur les titres seulement, en plus de la taille du texte. Entre 70 et 200.",
      }),
      subtitle_scale: number("Taille des sous-titres (%)", {
        description: "100 = taille actuelle. Agit sur tous les sous-titres du site, en plus de la taille du texte. Entre 50 et 200.",
      }),
      mobile_scale: number("Téléphone : intensité des agrandissements (%)", {
        description:
          "Sur téléphone (écran de moins de 768 px), les agrandissements réglés ici et dans les pages (taille du texte, des titres, des badges, d'une section, du pied de page, du logo du menu, hauteur minimale d'un bandeau, taille des photos des cartes) s'appliquent à cette intensité. 0 = tailles standard du site sur téléphone, 50 = la moitié de l'agrandissement (ex. titres 150 % → 125 %), 100 = mêmes agrandissements que sur ordinateur. Vide = 50. Sans effet sur ordinateur.",
      }),
    },
  },

  /* ----- éléments ----- */
  {
    name: "nav_link",
    display_name: "Lien de navigation",
    group: "Éléments",
    schema: {
      label: text("Texte"),
      link: text("Lien (ex. /pages/contact)"),
      hidden: boolean("Masqué (lien présent mais invisible)"),
    },
  },
  {
    name: "button",
    display_name: "Bouton",
    group: "Éléments",
    schema: {
      label: text("Texte"),
      link: text("Lien (URL, ancre #… ou tel:…)"),
      style: option("Style", [
        ["primary", "Principal (caramel)"],
        ["secondary", "Secondaire (contour)"],
        ["white", "Blanc"],
        ["white-outline", "Contour blanc"],
      ]),
      size: option("Taille", [
        ["", "Normale"],
        ["lg", "Grande"],
        ["sm", "Petite"],
      ]),
      icon: option("Icône", [["none", "Aucune"], ...ICON_OPTIONS]),
      location: text("Repère de tracking (data-location)"),
      phone_svg: boolean("Numéro de téléphone du texte rendu en image (anti-spam)"),
      extra_style: text("Styles CSS additionnels (avancé)"),
    },
  },
  {
    name: "stat_item",
    display_name: "Chiffre clé",
    group: "Éléments",
    schema: { number: text("Chiffre"), label: text("Légende"), delay: DELAY },
  },
  {
    name: "universe_card",
    display_name: "Carte univers (accueil)",
    group: "Éléments",
    schema: {
      image: asset("Image"),
      ...IMAGE_DIMS,
      badge: text("Badge (optionnel)"),
      title: text("Titre"),
      text: textarea("Texte"),
      button_label: text("Bouton — texte"),
      button_link: text("Bouton — lien"),
      button_style: option("Bouton — style", [
        ["primary", "Principal"],
        ["secondary", "Secondaire"],
      ]),
      hidden: boolean("Carte masquée"),
      delay: DELAY,
    },
  },
  {
    name: "product_card",
    display_name: "Produit",
    group: "Éléments",
    schema: {
      display_name: text("Nom affiché"),
      name_font: fontOption("Nom — police", { description: "Police du nom de ce produit seulement. " + FONT_HELP }),
      name_size: number("Nom — taille (%)", {
        description: "100 = taille actuelle. Ex. 130 pour un nom plus grand. Entre 50 et 300.",
      }),
      text_font: fontOption("Texte — police", { description: "Police du reste du texte de cette fiche (sous-titre, description, format, prix). " + FONT_HELP }),
      text_size: number("Texte — taille (%)", {
        description: "100 = taille actuelle. Entre 50 et 300.",
      }),
      display_subtitle: text("Sous-titre affiché"),
      display_desc: textarea("Description courte affichée"),
      display_format: text("Format affiché"),
      display_price: text("Prix affiché"),
      price_small: text("Complément de prix en petit (ex. (0,45 €/pod))"),
      price_detail: text("Détail de prix (ligne dessous)"),
      badge_label: text("Badge — texte"),
      medals_label: text("Ligne médailles (ex. 7 médailles ICT)"),
      "tab-typo": { type: "tab", display_name: "Typographie", keys: ["name_font", "name_size", "text_font", "text_size", ...BADGE_KEYS(), "medals_font", "medals_size"] },
      ...badgeFields(),
      ...typo("medals", "Ligne médailles"),
      seasonal_note: text("Note saisonnière (pâtisseries)"),
      image: asset("Photo"),
      ...IMAGE_DIMS,
      categories: text("Catégories de filtre (séparées par des espaces)", {
        description: "Pour la page gamme : grain, moulu, pods, grands-crus, bio, patisseries",
      }),
      patisserie_style: boolean("Style carte pâtisserie (page gamme)"),
      delay: DELAY,
      "tab-fiche": { type: "tab", display_name: "Fiche détaillée (fenêtre au clic)", keys: ["name", "subtitle", "description", "variants_label", "variants", "acidity", "body", "intensity", "roast", "notes", "origins", "certifications", "medals", "caffeine", "ingredients", "ingredients_glaze", "weight", "packaging", "order_period", "format", "price", "machine_info"] },
      name: text("Nom (la fiche ne s'ouvre que s'il est rempli)"),
      subtitle: text("Sous-titre"),
      description: textarea("Description complète"),
      acidity: text("Acidité (1 à 5)"),
      body: text("Corps (1 à 5)"),
      intensity: text("Intensité (1 à 5)"),
      roast: text("Torréfaction"),
      notes: text("Notes aromatiques (séparées par des virgules)"),
      origins: text("Origines"),
      certifications: text("Certifications (séparées par des virgules)"),
      medals: text("Années de médailles"),
      caffeine: text("Caféine"),
      ingredients: textarea("Ingrédients"),
      ingredients_glaze: textarea("Glaçage"),
      weight: text("Poids"),
      packaging: text("Emballage"),
      order_period: text("Période de commande"),
      format: text("Format"),
      price: text("Prix"),
      machine_info: textarea("Info machine (encart)"),
      variants_label: text("Variantes — titre de la liste", { description: "Vide = « Variantes »." }),
      variants: bloks("Variantes (dans la fenêtre du produit)", ["product_variant"], {
        description: "Déclinaisons du produit, ex. les différents panettones : chacune avec nom, description et photo. Affichées dans la fenêtre au clic, sous la description.",
      }),
      "tab-tarifs": { type: "tab", display_name: "Tableau tarifs (page Bureau)", keys: ["table_desc", "table_format", "table_price", "table_unit", "table_badge_label", "table_badge_style", "card_desc", "card_amount", "card_unit", "card_badge_label", "card_badge_style"] },
      table_desc: text("Tableau — description"),
      table_format: text("Tableau — format"),
      table_price: text("Tableau — prix"),
      table_unit: text("Tableau — prix unitaire"),
      table_badge_label: text("Tableau — badge"),
      table_badge_style: option("Tableau — style badge", [
        ["gold", "Doré"],
        ["simple", "Simple"],
      ]),
      card_desc: text("Carte mobile — description"),
      card_amount: text("Carte mobile — montant"),
      card_unit: text("Carte mobile — unité"),
      card_badge_label: text("Carte mobile — badge"),
      card_badge_style: option("Carte mobile — style badge", [
        ["gold", "Doré"],
        ["simple", "Simple"],
      ]),
    },
  },
  {
    name: "product_group",
    display_name: "Groupe de produits (particuliers)",
    group: "Éléments",
    schema: {
      title: text("Titre du groupe"),
      products: bloks("Produits", ["product_card"]),
      note: textarea("Note sous le groupe (optionnel)"),
    },
  },
  {
    name: "reassurance_item",
    display_name: "Élément de réassurance",
    group: "Éléments",
    schema: {
      icon: option("Icône", ICON_OPTIONS),
      title: text("Titre"),
      text: textarea("Texte"),
      delay: DELAY,
    },
  },
  {
    name: "step_item",
    display_name: "Étape",
    group: "Éléments",
    schema: { title: text("Titre"), text: textarea("Texte"), delay: DELAY },
  },
  {
    name: "b2b_card",
    display_name: "Carte argument",
    group: "Éléments",
    schema: {
      icon: option("Icône", ICON_OPTIONS),
      title: text("Titre"),
      text: textarea("Texte"),
      delay: DELAY,
    },
  },
  {
    name: "product_variant",
    display_name: "Variante de produit (fenêtre)",
    group: "Éléments",
    schema: {
      name: text("Nom", { description: "Ex. Panettone al caffè." }),
      description: textarea("Description"),
      image: asset("Photo (optionnelle)", {
        allow_external_url: true,
        description: "Vide = emplacement vide, à compléter plus tard.",
      }),
      price: text("Prix (optionnel)"),
    },
  },
  {
    name: "trust_item",
    display_name: "Élément de confiance (héros)",
    group: "Éléments",
    schema: { text: text("Texte") },
  },
  {
    name: "certification_badge",
    display_name: "Badge certification",
    group: "Éléments",
    schema: { name: text("Nom"), caption: text("Légende") },
  },
  {
    name: "cert_card",
    display_name: "Carte certification",
    group: "Éléments",
    schema: {
      image: asset("Logo (optionnel)", {
        description: "Logo officiel de la certification ou du prix (PNG ou SVG, fond transparent de préférence) : remplace l'icône. Vide = icône.",
      }),
      icon: option("Icône", ICON_OPTIONS),
      title: text("Titre"),
      text: textarea("Texte"),
      delay: DELAY,
    },
  },
  {
    name: "roaster_card",
    display_name: "Carte torréfacteur",
    group: "Éléments",
    schema: {
      name: text("Nom"),
      since: text("Depuis (ex. Depuis 1936)"),
      image: asset("Image (optionnelle)", { description: "Photo ou logo affiché en haut de la carte. Vide = carte sans image." }),
      image_fit: option("Cadrage de l'image", [
        ["cover", "Remplir la zone (photo)"],
        ["contain", "Afficher en entier (logo)"],
      ]),
      text: textarea("Paragraphes (séparés par une ligne vide)"),
      blends_title: text("Titre de la liste des mélanges"),
      blends: bloks("Mélanges", ["blend_item"]),
      delay: DELAY,
    },
  },
  {
    name: "blend_item",
    display_name: "Mélange",
    group: "Éléments",
    schema: { name: text("Nom (en gras)"), text: text("Description (après le tiret)") },
  },
  {
    name: "trait_item",
    display_name: "Caractéristique (Air Pur)",
    group: "Éléments",
    schema: { label: text("Libellé"), desc: text("Description") },
  },
  {
    name: "extra_card",
    display_name: "Carte complément (CHR)",
    group: "Éléments",
    schema: {
      image: asset("Image (optionnelle)", {
        allow_external_url: true,
        description: "Upload, choix dans la bibliothèque (Assets), ou « URL externe » pour une photo déjà en ligne, ex. https://cafetones.fr/img/tasse-cappuccino-anniversario.jpg. Vide = carte sans photo.",
      }),
      title: text("Titre"),
      text: textarea("Paragraphes (séparés par une ligne vide)"),
      note: textarea("Note (en italique)"),
      button_label: text("Bouton — texte"),
      button_link: text("Bouton — lien"),
      delay: DELAY,
    },
  },
  {
    name: "faq_item",
    display_name: "Question / réponse",
    group: "Éléments",
    schema: { question: text("Question"), answer: textarea("Réponse"), delay: DELAY },
  },
  {
    name: "filter_item",
    display_name: "Filtre de gamme",
    group: "Éléments",
    schema: {
      label: text("Texte du bouton"),
      filter_key: text("Clé de filtre (all, grain, moulu, pods, grands-crus, bio, patisseries)"),
    },
  },

  /* ----- sections ----- */
  {
    name: "hero_home",
    display_name: "Héros — Accueil",
    group: "Sections",
    schema: {
      badge_logo: asset("Petit logo au-dessus du titre"),
      badge_logo_height: number("Hauteur du petit logo (px)", {
        description: "Vide = 30 (taille d'origine). Valeur acceptée entre 12 et 120.",
      }),
      background_image: asset("Image de fond (vide = photo par défaut du site)"),
      theme: option("Thème du texte", [
        ["dark", "Texte clair sur photo sombre (défaut)"],
        ["light", "Texte foncé sur illustration claire"],
      ]),
      badge_text: text("Badge"),
      title: text("Titre", { description: MINI_FORMAT }),
      subtitle: textarea("Sous-titre"),
      buttons: bloks("Boutons", ["button"]),
      content_width: number("Largeur du bloc de texte (px)", {
        description: "Largeur maximale du titre, du sous-titre et des boutons. Vide = 700 (780 avec le thème clair). Augmenter, ex. 1000, pour que le titre tienne sur moins de lignes. Entre 400 et 1400.",
      }),
      "tab-typo": { type: "tab", display_name: "Typographie", keys: ["title_font", "title_size", "subtitle_font", "subtitle_size", ...BADGE_KEYS()] },
      ...typo("title", "Titre"),
      ...typo("subtitle", "Sous-titre"),
      ...badgeFields(),
    },
  },
  {
    name: "page_hero",
    display_name: "Héros — Bandeau simple",
    group: "Sections",
    schema: {
      badge: text("Badge"),
      title: text("Titre"),
      text: textarea("Texte"),
      "tab-fond": { type: "tab", display_name: "Fond", keys: ["background_image", "background_size", "background_position", "min_height", "overlay_opacity", "background"] },
      background_image: asset("Image de fond (vide = fond uni d'origine)", {
        description: "Photo affichée derrière le badge, le titre et le texte du bandeau. Un voile de la couleur de fond est posé dessus pour garder le texte lisible (voir Opacité du voile).",
      }),
      background_size: option("Taille de l'image", [
        ["cover", "Couvrir tout le bandeau (recadrée si besoin, défaut)"],
        ["fit", "Image entière sur toute la largeur : le bandeau prend la hauteur de l'image"],
        ["contain", "Image entière dans la hauteur actuelle du bandeau (couleur de fond autour)"],
      ], {
        description: "« Couvrir » recadre l'image si ses proportions diffèrent de celles du bandeau. « Image entière sur toute la largeur » : aucun recadrage, le bandeau s'adapte (ex. image 1920 × 1080 → bandeau aussi haut que large × 9/16). « Image entière dans la hauteur actuelle » : image réduite, entourée de la couleur de fond.",
      }),
      background_position: option("Cadrage de l'image", [
        ["center", "Centré (défaut)"],
        ["top", "Haut de l'image"],
        ["bottom", "Bas de l'image"],
      ]),
      min_height: number("Hauteur minimale du bandeau (px)", {
        description: "Vide = hauteur du texte (bandeau d'origine). Ex. 640 pour laisser de la place à une image entière ; le texte est alors centré verticalement. Entre 200 et 1200.",
      }),
      overlay_opacity: number("Opacité du voile (%)", {
        description: "Voile de la couleur de fond posé sur l'image. 0 = image telle quelle (prévoir alors une couleur de titre claire, onglet Typographie), 100 = couleur pleine. Vide = 70. Entre 0 et 100.",
      }),
      background: text("Couleur de fond (code hex, vide = fond d'origine)", {
        regex: HEX_RE,
        description: "Ex. #F6F1EA. Fond du bandeau sans image, et couleur du voile posé sur l'image de fond. Vide = crème d'origine.",
      }),
      "tab-typo": { type: "tab", display_name: "Typographie", keys: [...BADGE_KEYS(), "title_font", "title_size", "title_color", "text_font", "text_size", "text_color"] },
      ...badgeFields(),
      ...typo("title", "Titre"),
      ...typo("text", "Texte"),
    },
  },
  {
    name: "landing_hero",
    display_name: "Héros — Bureau & Entreprise",
    group: "Sections",
    schema: {
      badge_text: text("Badge (avec étoile)"),
      title: text("Titre", { description: MINI_FORMAT }),
      subtitle: textarea("Sous-titre"),
      buttons: bloks("Boutons", ["button"]),
      trust_items: bloks("Éléments de confiance", ["trust_item"]),
      image_style: option("Style de l'image", [
        ["card", "Carte : coins arrondis et ombre (défaut)"],
        ["seamless", "Sans cadre : fondu dans la page (illustration à fond blanc)"],
      ]),
      image_scale: number("Taille de l'image (%)", {
        description: "Taille de l'image de droite. 100 = actuelle, 70 = plus petite, 130 = plus grande (elle déborde alors un peu de sa colonne). Entre 30 et 150. Vide = taille d'origine.",
      }),
      content_spacing: number("Espacement entre les éléments (%)", {
        description: "Espace vertical entre le badge, le titre, le texte, les boutons et les points de confiance. 100 = actuel, 50 = deux fois moins d'espace. Entre 25 et 200.",
      }),
      image: asset("Image"),
      ...IMAGE_DIMS,
      "tab-typo": { type: "tab", display_name: "Typographie", keys: [...BADGE_KEYS(), "title_font", "title_size", "title_color", "subtitle_font", "subtitle_size", "subtitle_color"] },
      ...badgeFields(),
      ...typo("title", "Titre"),
      ...typo("subtitle", "Sous-titre"),
    },
  },
  {
    name: "part_hero",
    display_name: "Héros — Particuliers",
    group: "Sections",
    schema: {
      badge: text("Badge"),
      title: text("Titre"),
      subtitle: textarea("Sous-titre"),
      buttons: bloks("Boutons", ["button"]),
      image: asset("Image"),
      ...IMAGE_DIMS,
    },
  },
  {
    name: "chr_hero",
    display_name: "Héros — CHR",
    group: "Sections",
    schema: {
      badge: text("Badge"),
      title: text("Titre"),
      subtitle: textarea("Sous-titre (les numéros de téléphone deviennent des liens)"),
      buttons: bloks("Boutons", ["button"]),
      layout: option("Disposition", [
        ["cover", "Texte centré sur la photo de fond (défaut)"],
        ["split", "Texte à gauche, illustration à droite (comme la page Bureau & Entreprise)"],
      ], {
        default_value: "cover",
        description: "« Texte à gauche, illustration à droite » : fond clair, badge, titre, texte et boutons à gauche, image de l'onglet Illustration à droite. L'onglet Fond et la largeur du bloc de texte ne servent qu'à la disposition centrée.",
      }),
      content_width: number("Largeur du bloc de texte (px)", {
        description: "Disposition centrée. Largeur maximale du badge, du titre, du sous-titre et des boutons. Vide = 720. Augmenter, ex. 1100, pour que le titre tienne sur une seule ligne sur ordinateur. Entre 400 et 1400.",
      }),
      text_shift: number("Décaler le texte vers la gauche (px)", {
        description: "Disposition texte / illustration, sur ordinateur : le texte commence plus à gauche que le bord habituel du site, de cette valeur (limitée à la marge disponible, rien ne sort de l'écran). Vide = 0. Ex. 100 ; jusqu'à 400.",
      }),
      "tab-fond": { type: "tab", display_name: "Fond", keys: ["background_image", "background", "overlay_opacity"] },
      "tab-image": { type: "tab", display_name: "Illustration", keys: ["image", "image_style", "image_scale", "image_bleed", "content_spacing", "trust_items"] },
      image: asset("Illustration (à droite du texte)", {
        description: "Disposition « Texte à gauche, illustration à droite ». Vide = colonne de droite vide.",
      }),
      image_bleed: boolean("Illustration collée au bord droit de l'écran", {
        description: "Sur ordinateur, la colonne illustration s'étend jusqu'au bord droit de l'écran, sans marge ; l'illustration en profite pour s'agrandir. Décoché = dans la largeur du site.",
      }),
      image_style: option("Style de l'image", [
        ["card", "Carte : coins arrondis et ombre (défaut)"],
        ["seamless", "Sans cadre : fondu dans la page (illustration à fond blanc, affichée entière)"],
      ]),
      image_scale: number("Taille de l'image (%)", {
        description: "Largeur de l'illustration par rapport au texte, sur ordinateur. 100 = moitié / moitié, 150 = illustration une fois et demie plus large que le texte, 200 = deux fois plus large (le texte se resserre à gauche). Entre 30 et 300. Vide = moitié / moitié.",
      }),
      content_spacing: number("Espacement entre les éléments (%)", {
        description: "Espace vertical entre le badge, le titre, le texte, les boutons et les points de confiance. 100 = actuel, 50 = deux fois moins d'espace. Entre 25 et 200.",
      }),
      trust_items: bloks("Éléments de confiance (optionnel, sous les boutons)", ["trust_item"]),
      background_image: asset("Image de fond (vide = photo d'origine)"),
      background: text("Couleur de fond (code hex, vide = rouge foncé de la palette)", {
        regex: HEX_RE,
        description: "Couleur du voile posé sur l'image pour garder le texte lisible. Avec « Opacité du voile » à 100, l'image est cachée et cette couleur remplit tout le bandeau.",
      }),
      overlay_opacity: number("Opacité du voile (%)", {
        description: "0 = image telle quelle, sans voile. 100 = couleur pleine. Vide = 65 (voile d'origine). Entre 0 et 100.",
      }),
      "tab-typo": { type: "tab", display_name: "Typographie", keys: [...BADGE_KEYS(), "title_font", "title_size", "title_color", "subtitle_font", "subtitle_size", "subtitle_color"] },
      ...badgeFields(),
      ...typo("title", "Titre"),
      ...typo("subtitle", "Sous-titre"),
    },
  },
  {
    name: "stats_section",
    display_name: "Bandeau chiffres clés",
    group: "Sections",
    schema: {
      items: bloks("Chiffres", ["stat_item"]),
      ...ILLUSTRATION_FIELDS,
    },
  },
  {
    name: "universes_section",
    display_name: "Section univers (accueil)",
    group: "Sections",
    schema: {
      title: text("Titre"),
      subtitle: textarea("Sous-titre"),
      cards: bloks("Cartes", ["universe_card"]),
    },
  },
  {
    name: "products_home_section",
    display_name: "Section produits — Accueil",
    group: "Sections",
    schema: {
      badge: text("Badge"),
      title: text("Titre"),
      subtitle: textarea("Sous-titre"),
      ...ILLUSTRATION_FIELDS,
      products: bloks("Produits", ["product_card"]),
      image_scale: number("Taille des photos (%)", {
        description: "Hauteur de la zone photo des cartes. 100 = actuelle, 150 = photos une fois et demie plus grandes. Entre 50 et 250.",
      }),
      cta_label: text("Bouton bas — texte"),
      cta_link: text("Bouton bas — lien"),
      "tab-typo": { type: "tab", display_name: "Typographie", keys: [...BADGE_KEYS(), "title_font", "title_size", "subtitle_font", "subtitle_size", "cta_font", "cta_size"] },
      ...badgeFields(),
      ...typo("title", "Titre"),
      ...typo("subtitle", "Sous-titre"),
      ...typo("cta", "Bouton bas"),
    },
  },
  {
    name: "espresso_text_section",
    display_name: "Section texte fond espresso",
    group: "Sections",
    schema: {
      badge: text("Badge"),
      title: text("Titre"),
      text: textarea("Paragraphes (séparés par une ligne vide)"),
      buttons: bloks("Boutons", ["button"]),
      "tab-image": { type: "tab", display_name: "Image", keys: ["layout", "image_gap", "image", "image_style", "image_scale"] },
      layout: option("Disposition", [
        ["center", "Texte centré (défaut)"],
        ["split", "Texte à gauche, image à droite"],
      ]),
      image_gap: number("Espace entre le texte et l'image (px)", {
        description: "Écart entre la colonne de texte et l'image (disposition « Texte à gauche, image à droite », sur ordinateur). Vide = 64. Ex. 120 pour plus d'air. Entre 0 et 300.",
      }),
      image: asset("Image (colonne de droite)", {
        description: "Affichée à droite du texte avec la disposition « Texte à gauche, image à droite ». Sur ce fond rouge, une image PNG à fond transparent donne un rendu sans cadre blanc.",
      }),
      image_style: option("Style de l'image", [
        ["card", "Coins arrondis (défaut)"],
        ["seamless", "Sans cadre (image à fond transparent)"],
      ]),
      image_scale: number("Taille de l'image (%)", {
        description: "100 = actuelle, 70 = plus petite, 130 = plus grande. Entre 30 et 150. Vide = taille d'origine.",
      }),
      "tab-typo": { type: "tab", display_name: "Typographie", keys: [...BADGE_KEYS(), "title_font", "title_size", "text_font", "text_size"] },
      ...badgeFields(),
      ...typo("title", "Titre"),
      ...typo("text", "Paragraphes"),
    },
  },
  {
    name: "certifications_section",
    display_name: "Bandeau certifications (accueil)",
    group: "Sections",
    schema: {
      title: text("Titre"),
      items: bloks("Certifications", ["certification_badge"]),
      "tab-typo": { type: "tab", display_name: "Typographie", keys: ["title_font", "title_size"] },
      ...typo("title", "Titre"),
    },
  },
  {
    name: "reassurance_section",
    display_name: "Bandeau réassurance",
    group: "Sections",
    schema: { items: bloks("Éléments", ["reassurance_item"]) },
  },
  {
    name: "steps_section",
    display_name: "Section étapes (Comment ça marche)",
    group: "Sections",
    schema: {
      anchor_id: text("Ancre (id de section, ex. comment-ca-marche)"),
      badge: text("Badge"),
      title: text("Titre"),
      subtitle: textarea("Sous-titre"),
      ...ILLUSTRATION_FIELDS,
      steps: bloks("Étapes", ["step_item"]),
      "tab-typo": { type: "tab", display_name: "Typographie", keys: [...BADGE_KEYS(), "title_font", "title_size", "title_color", "subtitle_font", "subtitle_size", "subtitle_color"] },
      ...badgeFields(),
      ...typo("title", "Titre"),
      ...typo("subtitle", "Sous-titre"),
    },
  },
  {
    name: "pricing_section",
    display_name: "Section tarifs (tableau, page Bureau)",
    group: "Sections",
    schema: {
      anchor_id: text("Ancre"),
      badge: text("Badge"),
      title: text("Titre"),
      subtitle: textarea("Sous-titre"),
      ...ILLUSTRATION_FIELDS,
      products: bloks("Produits", ["product_card"]),
      note: text("Note sous le tableau"),
      cta_label: text("Bouton — texte"),
      cta_link: text("Bouton — lien"),
      "tab-typo": { type: "tab", display_name: "Typographie", keys: [...BADGE_KEYS(), "title_font", "title_size", "title_color", "subtitle_font", "subtitle_size", "subtitle_color"] },
      ...badgeFields(),
      ...typo("title", "Titre"),
      ...typo("subtitle", "Sous-titre"),
    },
  },
  {
    name: "b2b_section",
    display_name: "Section arguments (Pourquoi nous)",
    group: "Sections",
    schema: {
      background: option("Fond", [
        ["default", "Blanc cassé"],
        ["cream", "Crème"],
      ]),
      badge: text("Badge (optionnel)"),
      title: text("Titre"),
      grid_margin_top: boolean("Espace réduit sous le titre (variante particuliers)"),
      cards: bloks("Cartes", ["b2b_card"]),
      "tab-typo": { type: "tab", display_name: "Typographie", keys: [...BADGE_KEYS(), "title_font", "title_size", "title_color"] },
      ...badgeFields(),
      ...typo("title", "Titre"),
    },
  },
  {
    name: "cta_section",
    display_name: "Bandeau d'appel à l'action",
    group: "Sections",
    schema: {
      theme: option("Thème", [
        ["cream", "Crème"],
        ["espresso", "Espresso (foncé)"],
      ]),
      title: text("Titre"),
      text: textarea("Texte"),
      buttons: bloks("Boutons", ["button"]),
      "tab-typo": { type: "tab", display_name: "Typographie", keys: ["title_font", "title_size", "title_color", "text_font", "text_size", "text_color"] },
      ...typo("title", "Titre"),
      ...typo("text", "Texte"),
    },
  },
  {
    name: "quote_form_section",
    display_name: "Section formulaire (devis / dégustation)",
    group: "Sections",
    schema: {
      variant: option("Champs du formulaire", [
        ["contact_rapide", "Contact rapide (accueil)"],
        ["degustation_bureau", "Dégustation bureau"],
        ["degustation_chr", "Dégustation CHR"],
      ]),
      style_variant: option("Fond de section", [
        ["cream_home", "Crème (accueil)"],
        ["plain", "Blanc cassé (bureau)"],
        ["cream_chr", "Crème (CHR)"],
      ]),
      anchor_id: text("Ancre"),
      form_name: text("Nom technique du formulaire (tracking)"),
      title: text("Titre"),
      subtitle: textarea("Sous-titre"),
      phone_label: text("Libellé au-dessus du téléphone"),
      phone: text("Numéro de téléphone"),
      phone_location: text("Repère de tracking du téléphone"),
      phone_hours: text("Horaires sous le téléphone"),
      separator: text("Texte séparateur"),
      submit_label: text("Bouton d'envoi"),
      note: textarea("Note de consentement"),
      success_title: text("Message de succès — titre"),
      success_text: textarea("Message de succès — texte"),
      "tab-typo": { type: "tab", display_name: "Typographie", keys: ["title_font", "title_size", "subtitle_font", "subtitle_size"] },
      ...typo("title", "Titre"),
      ...typo("subtitle", "Sous-titre"),
    },
  },
  {
    name: "chr_products_section",
    display_name: "Section produits — CHR",
    group: "Sections",
    schema: {
      badge: text("Badge"),
      title: text("Titre"),
      subtitle: textarea("Sous-titre"),
      ...ILLUSTRATION_FIELDS,
      products: bloks("Produits", ["product_card"]),
      cta_label: text("Bouton bas — texte"),
      cta_link: text("Bouton bas — lien"),
      "tab-typo": { type: "tab", display_name: "Typographie", keys: [...BADGE_KEYS(), "title_font", "title_size", "title_color", "subtitle_font", "subtitle_size", "subtitle_color"] },
      ...badgeFields(),
      ...typo("title", "Titre"),
      ...typo("subtitle", "Sous-titre"),
    },
  },
  {
    name: "chr_extras_section",
    display_name: "Section compléments (CHR)",
    group: "Sections",
    schema: {
      title: text("Titre"),
      subtitle: textarea("Sous-titre"),
      cards: bloks("Cartes", ["extra_card"]),
      image_scale: number("Taille des photos (%)", {
        description: "Hauteur de la zone photo des cartes (tasses, pâtisseries…). 100 = actuelle, 150 = photos une fois et demie plus hautes, donc moins rognées. Entre 50 et 250. Vide = taille d'origine.",
      }),
      "tab-typo": { type: "tab", display_name: "Typographie", keys: ["title_font", "title_size", "title_color", "subtitle_font", "subtitle_size", "subtitle_color"] },
      ...typo("title", "Titre"),
      ...typo("subtitle", "Sous-titre"),
    },
  },
  {
    name: "gamme_filters",
    display_name: "Filtres de la gamme",
    group: "Sections",
    schema: { items: bloks("Filtres", ["filter_item"]) },
  },
  {
    name: "pricing_note",
    display_name: "Note de prix (bandeau)",
    group: "Sections",
    schema: { text: text("Texte") },
  },
  {
    name: "gamme_section",
    display_name: "Section de gamme (catalogue)",
    group: "Sections",
    schema: {
      anchor_id: text("Ancre (ex. grains)"),
      section_cat: text("Catégorie de filtre de la section"),
      title: text("Titre"),
      intro: textarea("Introduction"),
      products: bloks("Produits", ["product_card"]),
      image_scale: number("Taille des photos (%)", {
        description: "Hauteur de la zone photo des cartes de cette section. 100 = actuelle, 150 = photos une fois et demie plus grandes. Entre 50 et 250. Vide = taille d'origine.",
      }),
    },
  },
  {
    name: "part_products_section",
    display_name: "Section produits — Particuliers",
    group: "Sections",
    schema: {
      badge: text("Badge"),
      title: text("Titre"),
      subtitle: textarea("Sous-titre"),
      groups: bloks("Groupes de produits", ["product_group"]),
    },
  },
  {
    name: "pastries_section",
    display_name: "Section pâtisseries (particuliers)",
    group: "Sections",
    schema: {
      title: text("Titre"),
      subtitle: textarea("Sous-titre"),
      ...ILLUSTRATION_FIELDS,
      cards: bloks("Pâtisseries", ["product_card"]),
    },
  },
  {
    name: "part_contact_section",
    display_name: "Section contact — Particuliers",
    group: "Sections",
    schema: {
      anchor_id: text("Ancre"),
      title: text("Titre"),
      subtitle: textarea("Sous-titre"),
      phone_title: text("Titre du bloc téléphone"),
      phone: text("Numéro de téléphone"),
      phone_location: text("Repère de tracking"),
      hours_text: text("Ligne horaires"),
      advice_text: textarea("Ligne conseil"),
      email: text("Email"),
      submit_label: text("Bouton d'envoi"),
      note: textarea("Note de consentement"),
      success_title: text("Succès — titre"),
      success_text: textarea("Succès — texte"),
    },
  },
  {
    name: "contact_section",
    display_name: "Section contact (formulaire + infos)",
    group: "Sections",
    schema: {
      form_title: text("Formulaire — titre"),
      form_intro: textarea("Formulaire — introduction"),
      submit_label: text("Bouton d'envoi"),
      note: textarea("Note de consentement"),
      success_title: text("Succès — titre"),
      success_text: textarea("Succès — texte"),
      "tab-typo": { type: "tab", display_name: "Typographie", keys: ["form_title_font", "form_title_size", "form_title_color", "info_titles_font", "info_titles_size", "info_titles_color"] },
      "tab-infos": { type: "tab", display_name: "Colonne infos", keys: ["info_title", "address", "phone", "phone_location", "email", "hours", "zone_title", "zone_text", "degust_title", "degust_text", "degust_button_label", "degust_button_link", "map_heading", "map_url", "map_title"] },
      info_title: text("Titre coordonnées"),
      address: text("Adresse"),
      phone: text("Téléphone"),
      phone_location: text("Repère de tracking"),
      email: text("Email"),
      hours: text("Horaires"),
      zone_title: text("Titre zone de livraison"),
      zone_text: textarea("Texte zone de livraison"),
      degust_title: text("Titre dégustation"),
      degust_text: textarea("Texte dégustation"),
      degust_button_label: text("Bouton dégustation — texte"),
      degust_button_link: text("Bouton dégustation — lien"),
      map_heading: text("Titre carte"),
      map_url: textarea("URL d'intégration Google Maps"),
      map_title: text("Titre accessible de la carte"),
      ...typo("form_title", "Formulaire — titre"),
      ...typo("info_titles", "Titres de la colonne infos"),
    },
  },
  {
    name: "faq_section",
    display_name: "Section FAQ",
    group: "Sections",
    schema: {
      title: text("Titre"),
      ...ILLUSTRATION_FIELDS,
      items: bloks("Questions", ["faq_item"]),
      "tab-typo": { type: "tab", display_name: "Typographie", keys: ["title_font", "title_size", "title_color"] },
      ...typo("title", "Titre"),
    },
  },
  {
    name: "about_story_section",
    display_name: "Section histoire (à propos)",
    group: "Sections",
    schema: {
      title: text("Titre"),
      text: textarea("Paragraphes (séparés par une ligne vide)"),
      image: asset("Image"),
      image_style: option("Style de l'image", [
        ["card", "Carte : coins arrondis et ombre (défaut)"],
        ["seamless", "Sans cadre : fondu dans la page (illustration à fond blanc)"],
      ]),
      image_scale: number("Taille de l'image (%)", {
        description: "Largeur de la colonne image par rapport au texte, sur ordinateur. 100 = actuelle, 150 = une fois et demie plus large (le texte se resserre), 70 = plus petite. Entre 30 et 300. Vide = actuelle.",
      }),
      ...IMAGE_DIMS,
      quote: text("Citation"),
      quote_author: text("Auteur de la citation"),
      "tab-typo": { type: "tab", display_name: "Typographie", keys: ["title_font", "title_size", "title_color"] },
      ...typo("title", "Titre"),
    },
  },
  {
    name: "roasters_section",
    display_name: "Section torréfacteurs",
    group: "Sections",
    schema: {
      title: text("Titre"),
      subtitle: textarea("Sous-titre"),
      ...ILLUSTRATION_FIELDS,
      roasters: bloks("Torréfacteurs", ["roaster_card"]),
      image_scale: number("Taille des photos (%)", {
        description: "Hauteur de la zone image des cartes torréfacteurs. 100 = actuelle, 150 = une fois et demie plus haute. Entre 50 et 250. Vide = taille d'origine.",
      }),
      card_gap: number("Espace entre les cartes (px)", {
        description: "Écart entre les cartes torréfacteurs. Vide = 32. 0 = cartes collées, 64 = deux fois plus d'espace. Entre 0 et 200.",
      }),
      "tab-typo": { type: "tab", display_name: "Typographie", keys: ["title_font", "title_size", "title_color", "subtitle_font", "subtitle_size", "subtitle_color"] },
      ...typo("title", "Titre"),
      ...typo("subtitle", "Sous-titre"),
    },
  },
  {
    name: "cert_cards_section",
    display_name: "Section certifications / récompenses",
    group: "Sections",
    schema: {
      background: option("Fond", [
        ["default", "Blanc cassé"],
        ["cream", "Crème"],
      ]),
      title: text("Titre"),
      subtitle: textarea("Sous-titre"),
      cards: bloks("Cartes", ["cert_card"]),
      logo_scale: number("Taille des logos (%)", {
        description: "Taille de la zone logo des cartes. 100 = actuelle (96 × 72 px), 150 = une fois et demie plus grande. Entre 50 et 250. Vide = taille d'origine.",
      }),
      "tab-typo": { type: "tab", display_name: "Typographie", keys: ["title_font", "title_size", "title_color", "subtitle_font", "subtitle_size", "subtitle_color"] },
      ...typo("title", "Titre"),
      ...typo("subtitle", "Sous-titre"),
    },
  },
  {
    name: "airpur_section",
    display_name: "Section torréfaction Air Pur",
    group: "Sections",
    schema: {
      title: text("Titre"),
      text: textarea("Paragraphes (séparés par une ligne vide)"),
      traits: bloks("Caractéristiques", ["trait_item"]),
      "tab-typo": { type: "tab", display_name: "Typographie", keys: ["title_font", "title_size", "title_color"] },
      ...typo("title", "Titre"),
    },
  },
  {
    name: "legal_section",
    display_name: "Contenu mentions légales",
    group: "Sections",
    schema: {
      title: text("Titre de la page"),
      content_mentions: richtext("Mentions légales"),
      rgpd_title: text("Titre politique de confidentialité"),
      content_rgpd: richtext("Politique de confidentialité"),
      back_label: text("Lien retour — texte"),
      back_link: text("Lien retour — URL"),
      phone: text("Numéro affiché en image anti-spam"),
    },
  },
  {
    name: "sticky_cta",
    display_name: "Barre d'action mobile (bas d'écran)",
    group: "Sections",
    schema: {
      call_label: text("Bouton appel — texte"),
      call_link: text("Bouton appel — lien tel:"),
      contact_label: text("Bouton contact — texte"),
      contact_link: text("Bouton contact — lien"),
    },
  },
];

// Toute paire « police / taille » d'un onglet Typographie reçoit aussi une couleur (hex).
for (const c of COMPONENTS) {
  const tab = c.schema["tab-typo"];
  if (!tab) continue;
  for (const key of [...tab.keys]) {
    if (!key.endsWith("_font")) continue;
    const prefix = key.slice(0, -5);
    if (!c.schema[`${prefix}_color`]) {
      const label = (c.schema[key].display_name || prefix).replace(/ — police$/, "");
      c.schema[`${prefix}_color`] = text(`${label} — couleur`, { regex: HEX_RE, description: "Code hex, ex. #1C3559. Vide = couleur d'origine." });
    }
    if (!tab.keys.includes(`${prefix}_color`)) {
      const at = tab.keys.indexOf(`${prefix}_size`);
      tab.keys.splice(at >= 0 ? at + 1 : tab.keys.length, 0, `${prefix}_color`);
    }
  }
}

// Champ « Couleur de fond » sur toutes les sections de page (sauf le bouton flottant).
for (const c of COMPONENTS) {
  if (SECTION_WHITELIST.includes(c.name) && c.name !== "sticky_cta" && !c.schema.background) {
    c.schema.background = text("Couleur de fond (code hex, vide = fond par défaut)", {
      regex: HEX_RE,
      description: "Ex. #F6F1EA. Remplace le fond de cette section seulement. Pour une section à texte clair (fond foncé), choisir une couleur foncée. Vide = fond d'origine.",
    });
  }
  if (SECTION_WHITELIST.includes(c.name) && c.name !== "sticky_cta" && !c.schema.section_zoom) {
    c.schema.section_zoom = number("Taille de la section (%)", {
      description: "Réduit ou agrandit toute la section d'un coup : textes, espaces, boutons, images. 100 = actuelle, 50 = deux fois plus petite. Entre 30 et 150. Vide = taille d'origine.",
    });
  }
  if (SECTION_WHITELIST.includes(c.name) && c.name !== "sticky_cta" && !c.schema.section_spacing) {
    c.schema.section_spacing = number("Espacement haut/bas de la section (%)", {
      description: "100 = actuel. 50 = deux fois moins d'espace au-dessus et en dessous du contenu. Entre 25 et 200. Vide = espacement d'origine.",
    });
  }
}
