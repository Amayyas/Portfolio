/** Every text of the interface. A new language is one more entry here, and in `astro.config.mjs`. */
const texts = {
  fr: {
    siteName: 'Amayyas Aouadene',
    skipLink: 'Aller au contenu',
    navigation: 'Navigation principale',
    darkTheme: 'Thème sombre',
    version: 'Version',
    home: {
      title: 'Amayyas Aouadene',
      description: 'Le portfolio d’Amayyas Aouadene, bientôt en ligne.',
      heading: 'Amayyas Aouadene',
      text: 'Mon portfolio arrive bientôt ici.',
    },
    notFound: {
      title: 'Page introuvable – Amayyas Aouadene',
      description: 'Cette page n’existe pas.',
      heading: 'Cet arrêt n’existe pas',
      text: 'La page que vous cherchez a changé d’adresse, ou n’a jamais existé.',
      backHome: 'Revenir à l’accueil',
    },
  },
};

/** Takes `Astro.currentLocale`, which is always one of the locales of `astro.config.mjs`. */
export const getTexts = (locale: string | undefined) =>
  texts[locale as keyof typeof texts];
