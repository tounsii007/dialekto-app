// Leichtgewichtige i18n-Strings für die App-Oberfläche.
// Die Dialekt-INHALTE (Ausdrücke, Bedeutungen, Beispiele) bleiben bewusst
// deutsch — übersetzt wird nur die UI-Chrome.

const de = {
  'nav.start': 'Start',
  'nav.discover': 'Entdecken',
  'nav.learn': 'Lernen',
  'nav.quiz': 'Quiz',
  'nav.favorites': 'Favoriten',

  'header.tagline': 'Deutsche Mundarten',
  'header.search': 'Suche…',
  'header.toggleTheme': 'Theme wechseln',
  'header.toggleLang': 'Sprache wechseln (DE/EN)',
  'header.openPalette': 'Command Palette öffnen',
  'header.openSearch': 'Suche',

  'action.listen': 'Anhören',
  'action.addFavorite': 'Zu Favoriten hinzufügen',
  'action.removeFavorite': 'Aus Favoriten entfernen',
  'action.markLearned': 'Als gelernt markieren',
  'action.unmarkLearned': 'Als nicht gelernt markieren',
  'common.loading': 'Lädt…',

  'discover.title': 'Dialekte entdecken',
  'discover.subtitle':
    '{regions} Regionen mit zusammen {count} Ausdrücken. Filtere nach Region oder Bundesland.',
  'discover.search': 'Suche nach Dialekt, Region, Bundesland…',
  'discover.noResults': 'Keine Dialekte für „{query}" gefunden.',

  'detail.notFound': 'Dialekt nicht gefunden.',
  'detail.backToOverview': 'Zur Übersicht',

  'quiz.title': '🎯 Quiz',
  'quiz.subtitle': '{length} Fragen pro Quiz · Genauigkeit gesamt: {accuracy}%',
  'quiz.chooseMode': 'Spielmodus wählen',
  'quiz.orByDialect': 'Oder zu einem Dialekt',
  'quiz.questionsPossible': '{count} Fragen möglich',
  'quiz.mode.dialToHd.title': 'Dialekt → Hochdeutsch',
  'quiz.mode.dialToHd.desc': 'Was bedeutet der Dialekt-Ausdruck?',
  'quiz.mode.hdToDial.title': 'Hochdeutsch → Dialekt',
  'quiz.mode.hdToDial.desc': 'Welcher Dialekt-Ausdruck passt zur Bedeutung?',
  'quiz.mode.guessRegion.title': 'Region erraten',
  'quiz.mode.guessRegion.desc': 'Aus welcher Region stammt dieser Ausdruck?',

  'favorites.badge': 'Dein Fortschritt',
  'favorites.title': 'Dein Profil',
  'favorites.subtitle':
    'Lernfortschritt, Streak-Kalender, Quiz-Verlauf, Achievements und gespeicherte Ausdrücke — alles auf einen Blick.',
  'favorites.stat.learned': 'Gelernt',
  'favorites.stat.inProgress': 'In Arbeit',
  'favorites.stat.accuracy': 'Genauigkeit',
  'favorites.stat.streak': 'Tage Streak',
  'favorites.stat.favorites': 'Favoriten',
  'favorites.achievements': 'Achievements',
  'favorites.achievementsSubtitle':
    'Schalte Erfolge frei beim Lernen, Quiz spielen und Streak halten.',
  'favorites.savedTitle': 'Favoriten',
  'favorites.emptyTitle': 'Noch keine Favoriten markiert',
  'favorites.emptyDesc': 'Klicke auf das ♡ Symbol bei einem Ausdruck, um ihn hier zu speichern.',
  'favorites.explore': 'Dialekte erkunden',
} as const;

type Dict = Record<keyof typeof de, string>;

const en: Dict = {
  'nav.start': 'Home',
  'nav.discover': 'Discover',
  'nav.learn': 'Learn',
  'nav.quiz': 'Quiz',
  'nav.favorites': 'Favorites',

  'header.tagline': 'German dialects',
  'header.search': 'Search…',
  'header.toggleTheme': 'Switch theme',
  'header.toggleLang': 'Switch language (DE/EN)',
  'header.openPalette': 'Open command palette',
  'header.openSearch': 'Search',

  'action.listen': 'Listen',
  'action.addFavorite': 'Add to favorites',
  'action.removeFavorite': 'Remove from favorites',
  'action.markLearned': 'Mark as learned',
  'action.unmarkLearned': 'Mark as not learned',
  'common.loading': 'Loading…',

  'discover.title': 'Discover dialects',
  'discover.subtitle':
    '{regions} regions with {count} expressions in total. Filter by region or federal state.',
  'discover.search': 'Search for dialect, region, federal state…',
  'discover.noResults': 'No dialects found for “{query}”.',

  'detail.notFound': 'Dialect not found.',
  'detail.backToOverview': 'Back to overview',

  'quiz.title': '🎯 Quiz',
  'quiz.subtitle': '{length} questions per quiz · overall accuracy: {accuracy}%',
  'quiz.chooseMode': 'Choose a game mode',
  'quiz.orByDialect': 'Or pick a dialect',
  'quiz.questionsPossible': '{count} questions available',
  'quiz.mode.dialToHd.title': 'Dialect → Standard German',
  'quiz.mode.dialToHd.desc': 'What does the dialect expression mean?',
  'quiz.mode.hdToDial.title': 'Standard German → Dialect',
  'quiz.mode.hdToDial.desc': 'Which dialect expression matches the meaning?',
  'quiz.mode.guessRegion.title': 'Guess the region',
  'quiz.mode.guessRegion.desc': 'Which region does this expression come from?',

  'favorites.badge': 'Your progress',
  'favorites.title': 'Your profile',
  'favorites.subtitle':
    'Learning progress, streak calendar, quiz history, achievements and saved expressions — all at a glance.',
  'favorites.stat.learned': 'Learned',
  'favorites.stat.inProgress': 'In progress',
  'favorites.stat.accuracy': 'Accuracy',
  'favorites.stat.streak': 'Day streak',
  'favorites.stat.favorites': 'Favorites',
  'favorites.achievements': 'Achievements',
  'favorites.achievementsSubtitle':
    'Unlock achievements by learning, playing quizzes and keeping your streak.',
  'favorites.savedTitle': 'Favorites',
  'favorites.emptyTitle': 'No favorites yet',
  'favorites.emptyDesc': 'Tap the ♡ icon on an expression to save it here.',
  'favorites.explore': 'Explore dialects',
};

export type TranslationKey = keyof typeof de;
export const translations = { de, en } as const;
