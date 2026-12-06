import type { UIStrings } from "../types";

export default {
  nav: {
    home: "Start",
    posts: "Beiträge",
    tags: "Tags",
    projects: "Projekte",
    about: "Über mich",
    archives: "Archiv",
    search: "Suche",
  },
  post: {
    publishedAt: "Veröffentlicht am",
    updatedAt: "Aktualisiert",
    sharePostIntro: "Beitrag teilen:",
    sharePostOn: "Beitrag auf {{platform}} teilen",
    sharePostViaEmail: "Beitrag per E-Mail teilen",
    tagLabel: "Tags",
    backToTop: "Nach oben",
    tableOfContents: "Inhaltsverzeichnis",
    goBack: "Zurück",
    editPage: "Seite bearbeiten",
    previousPost: "Vorheriger Beitrag",
    nextPost: "Nächster Beitrag",
  },
  pagination: {
    prev: "Zurück",
    next: "Weiter",
    page: "Seite",
  },
  home: {
    socialLinks: "Social Links",
    featured: "Empfohlen",
    recentPosts: "Neueste Beiträge",
    allPosts: "Alle Beiträge",
  },
  footer: {
    copyright: "Copyright",
    allRightsReserved: "Alle Rechte vorbehalten.",
  },
  pages: {
    tagTitle: "Tag",
    tagDesc: "Alle Beiträge mit dem Tag",

    tagsTitle: "Tags",
    tagsDesc: "Alle Tags, die in Beiträgen vorkommen.",

    postsTitle: "Beiträge",
    postsDesc: "Alle Beiträge, die ich veröffentlicht habe.",

    projectsTitle: "Projekte",
    projectsDesc: "Dinge, die ich gebaut, programmiert und geschrieben habe.",

    archivesTitle: "Archiv",
    archivesDesc: "Alle Beiträge nach Datum.",

    searchTitle: "Suche",
    searchDesc: "Beiträge durchsuchen ...",
  },
  a11y: {
    skipToContent: "Zum Inhalt springen",
    skipTableOfContents: "Inhaltsverzeichnis überspringen",
    openMenu: "Menü öffnen",
    closeMenu: "Menü schließen",
    toggleTheme: "Farbschema wechseln",
    searchPlaceholder: "Beiträge durchsuchen...",
    noResults: "Keine Ergebnisse gefunden",
    goToPreviousPage: "Zur vorherigen Seite",
    goToNextPage: "Zur nächsten Seite",
  },
  notFound: {
    title: "404 Nicht gefunden",
    message: "Seite nicht gefunden",
    goHome: "Zurück zur Startseite",
  },
  i18n: {
    switchLanguage: "Diese Seite auf Deutsch lesen",
    notTranslated: "Dieser Beitrag ist bisher nur auf {{language}} verfügbar.",
  },
  projects: {
    comingSoon: "Demnächst",
    codeTitle: "Arduino & Code",
    codeDesc:
      "Sketches, Schaltungsnotizen und Quellcode aus meinen Hardware-Basteleien.",
    codeBadge: "Code",
    papersTitle: "Paper",
    papersDesc:
      "Paper zum Herunterladen, mit Zitationen zum Kopieren (BibTeX und mehr).",
    papersBadge: "Forschung",
  },
} satisfies UIStrings;
