import type { Dialekt } from '../types';

const bayerisch: Dialekt = {
  id: 'bayerisch',
  name: 'Bayerisch',
  region: 'Altbayern (Oberbayern, Niederbayern, Oberpfalz)',
  bundesland: 'Bayern',
  flag: '🥨',
  farbe: '#0077b6',
  gradient: ['#0077b6', '#00b4d8'],
  beschreibung:
    'Bayerisch (eigentlich „Bairisch") ist eine eigene Dialektgruppe im Süden Deutschlands und in Österreich. Charakteristisch sind das gedehnte „a", umlautstarke Vokale und ein reicher Wortschatz aus Brauchtum, Bier und Bergland.',
  sprecher: 'ca. 12 Mio. (mit Österreich)',
  fact: 'Auf dem Oktoberfest werden jährlich ca. 7 Millionen Maß Bier ausgeschenkt — fast 1 Maß pro Besucher.',
  ausdruecke: [
    {
      id: 'by-001',
      ausdruck: 'Servus',
      hochdeutsch: 'Hallo / Tschüss',
      bedeutung:
        'Universalgruß im bairisch-österreichischen Raum, zum Hallo wie zum Abschied. Von lateinisch „servus" („Diener").',
      beispiel: "Servus, wia geht's da?",
      beispiel_hd: "Hallo, wie geht's dir?",
      kategorie: 'begruessung',
      schwierigkeit: 1,
    },
    {
      id: 'by-002',
      ausdruck: 'Griaß Gott',
      hochdeutsch: 'Grüß Gott',
      bedeutung:
        'Die formellere, traditionelle Begrüßung im katholischen Bayern. Höflichkeitsformel zu jeder Tageszeit.',
      kategorie: 'begruessung',
      schwierigkeit: 1,
    },
    {
      id: 'by-003',
      ausdruck: 'Pfiat di',
      hochdeutsch: 'Tschüss',
      bedeutung:
        'Bairische Abschiedsformel, verkürzt aus „behüt\' dich Gott". „Pfiat eich" für mehrere.',
      kategorie: 'begruessung',
      schwierigkeit: 2,
    },
    {
      id: 'by-004',
      ausdruck: 'Brotzeit',
      hochdeutsch: 'Zwischenmahlzeit',
      bedeutung:
        'Eine kalte Zwischenmahlzeit mit Wurst, Käse, Brot, Radi und Bier. Mehr als ein Snack — ein bayerisches Kulturgut.',
      beispiel: "Bei der Brotzeit kummt ma z'samm.",
      beispiel_hd: 'Bei der Vesper kommt man zusammen.',
      kategorie: 'essen',
      schwierigkeit: 1,
    },
    {
      id: 'by-005',
      ausdruck: 'Mei!',
      hochdeutsch: 'Mein Gott!',
      bedeutung:
        'Universaler bairischer Ausruf — kann Bewunderung, Mitgefühl oder leichten Ärger ausdrücken, je nach Tonfall.',
      kategorie: 'gefuehle',
      schwierigkeit: 1,
    },
    {
      id: 'by-006',
      ausdruck: 'Schmankerl',
      hochdeutsch: 'Leckerei',
      bedeutung:
        'Eine kulinarische Köstlichkeit oder besondere Annehmlichkeit. Auch übertragen für Erlebnisse.',
      kategorie: 'essen',
      schwierigkeit: 2,
    },
    {
      id: 'by-007',
      ausdruck: 'Bua',
      hochdeutsch: 'Junge',
      bedeutung: 'Bairische Form für einen jungen Mann oder Sohn. Auch als Anrede unter Freunden.',
      kategorie: 'menschen',
      schwierigkeit: 1,
    },
    {
      id: 'by-008',
      ausdruck: 'Madl',
      hochdeutsch: 'Mädchen',
      bedeutung:
        'Bairische Form für ein Mädchen oder eine junge Frau. Verniedlichend und freundlich.',
      kategorie: 'menschen',
      schwierigkeit: 1,
    },
    {
      id: 'by-009',
      ausdruck: 'Damischer',
      hochdeutsch: 'Dummkopf',
      bedeutung:
        'Halb scherzhaft, halb tadelnd: ein Mensch, der etwas Dummes tut. „Du Damischer!" ist eher liebevoll.',
      kategorie: 'schimpf',
      schwierigkeit: 2,
    },
    {
      id: 'by-010',
      ausdruck: 'Watschn',
      hochdeutsch: 'Ohrfeige',
      bedeutung:
        'Ein Schlag mit der flachen Hand ins Gesicht. „Watschnbaum" = jemand, der schnell Ohrfeigen verteilt.',
      kategorie: 'gefuehle',
      schwierigkeit: 2,
    },
    {
      id: 'by-011',
      ausdruck: 'Habedere',
      hochdeutsch: "Hab' die Ehre",
      bedeutung:
        'Sehr traditionelle, leicht altmodische Grußformel. Verkürzt aus „Habe die Ehre". Wirkt charmant.',
      kategorie: 'begruessung',
      schwierigkeit: 2,
    },
    {
      id: 'by-012',
      ausdruck: 'Wammerl',
      hochdeutsch: 'Bauchspeck',
      bedeutung:
        'Eine bayerische Bauchspeck-Spezialität, gewürzt und im Ganzen geräuchert oder gebraten.',
      kategorie: 'essen',
      schwierigkeit: 2,
    },
    {
      id: 'by-013',
      ausdruck: 'Maß',
      hochdeutsch: '1-Liter-Bierkrug',
      bedeutung:
        'Das ikonische Litergefäß für Bier, vor allem auf dem Oktoberfest. „A Mass", eine Maß.',
      beispiel: 'Zwoa Maß, bitte!',
      beispiel_hd: 'Zwei Maß, bitte!',
      kategorie: 'essen',
      schwierigkeit: 1,
    },
    {
      id: 'by-014',
      ausdruck: 'Dirndl',
      hochdeutsch: 'Tracht / Mädchen',
      bedeutung:
        'Doppeldeutig: das traditionelle Trachtenkleid, aber auch ein Mädchen — die Wörter sind verwandt.',
      kategorie: 'feiern',
      schwierigkeit: 1,
    },
    {
      id: 'by-015',
      ausdruck: 'Spezi',
      hochdeutsch: 'Freund / Cola-Mix',
      bedeutung:
        'Doppeldeutig! „Mei Spezi" = bester Freund. Aber „a Spezi" trinken = ein Cola-Orangenlimonaden-Mix.',
      kategorie: 'menschen',
      schwierigkeit: 2,
    },
    {
      id: 'by-016',
      ausdruck: 'fei',
      hochdeutsch: 'wirklich / aber',
      bedeutung:
        'Schwer übersetzbare Verstärkungspartikel. „Des is fei wahr!" = „Das ist wirklich wahr!". Verleiht Aussagen Nachdruck.',
      beispiel: "I sog's dir fei!",
      beispiel_hd: "Ich sag's dir wirklich!",
      kategorie: 'redensart',
      schwierigkeit: 2,
    },
    {
      id: 'by-017',
      ausdruck: 'Hoibe',
      hochdeutsch: 'Halbes Bier',
      bedeutung: 'Ein halber Liter Bier, im Glas serviert. Die kleinere Schwester der Maß.',
      kategorie: 'essen',
      schwierigkeit: 2,
    },
    {
      id: 'by-018',
      ausdruck: 'Lederhosn',
      hochdeutsch: 'Lederhose',
      bedeutung:
        'Klassische bayerische Männertracht aus Hirsch- oder Ziegenleder. Wird zum Oktoberfest und zu Festen getragen.',
      kategorie: 'feiern',
      schwierigkeit: 1,
    },
    {
      id: 'by-019',
      ausdruck: 'Wiesn',
      hochdeutsch: 'Oktoberfest',
      bedeutung:
        'Liebevoller Name für das Oktoberfest auf der Theresienwiese in München. Größtes Volksfest der Welt.',
      kategorie: 'feiern',
      schwierigkeit: 1,
    },
    {
      id: 'by-020',
      ausdruck: "Hax'n",
      hochdeutsch: 'Schweinshaxe',
      bedeutung:
        'Knusprige Schweinshaxe, klassisches Wirtshausgericht. Auch Bezeichnung für Beine („Hax\'n weg!").',
      kategorie: 'essen',
      schwierigkeit: 2,
    },
    {
      id: 'by-021',
      ausdruck: 'Goaßmaß',
      hochdeutsch: 'Bier-Cola-Korn-Mix',
      bedeutung:
        'Eine Maß mit Bier, Cola und Kirschlikör. Sehr stark — nicht ohne Grund nach Geißen benannt.',
      kategorie: 'essen',
      schwierigkeit: 3,
    },
    {
      id: 'by-022',
      ausdruck: 'Lebkuchenherz',
      hochdeutsch: 'Lebkuchenherz',
      bedeutung:
        'Süßes Geschenk auf Volksfesten, oft mit Liebesbotschaften. „Mei Schatz" ist Klassiker.',
      kategorie: 'feiern',
      schwierigkeit: 1,
    },
    {
      id: 'by-023',
      ausdruck: 'Schuhplattler',
      hochdeutsch: 'bayerischer Volkstanz',
      bedeutung:
        'Traditioneller Werbungstanz für die Madln, bei dem Männer rhythmisch auf Schuhe und Lederhose schlagen.',
      kategorie: 'feiern',
      schwierigkeit: 2,
    },
    {
      id: 'by-024',
      ausdruck: 'Resi',
      hochdeutsch: 'Theresia',
      bedeutung:
        'Kurzform für Theresia — Namensgeberin der Theresienwiese in München (Oktoberfest seit 1810).',
      kategorie: 'menschen',
      schwierigkeit: 2,
    },
    {
      id: 'by-025',
      ausdruck: 'a bissl',
      hochdeutsch: 'ein bisschen',
      bedeutung: 'Bairische Verkleinerung. Universal verwendbar für „etwas".',
      beispiel: 'A bissl mehr, bitte!',
      beispiel_hd: 'Ein bisschen mehr, bitte!',
      kategorie: 'alltag',
      schwierigkeit: 1,
    },
    {
      id: 'by-026',
      ausdruck: 'gscheit',
      hochdeutsch: 'richtig / klug',
      bedeutung:
        'Verstärkungswort, kann auch „intelligent" bedeuten. „A gscheite Brotzeit" = eine ordentliche Brotzeit.',
      kategorie: 'alltag',
      schwierigkeit: 2,
    },
    {
      id: 'by-027',
      ausdruck: 'Bürscherl',
      hochdeutsch: 'Bursche',
      bedeutung:
        'Verniedlichung von „Bursche", ein junger Mann. „Junges Bürscherl" zeigt Wohlwollen oder Spott.',
      kategorie: 'menschen',
      schwierigkeit: 3,
    },
    {
      id: 'by-028',
      ausdruck: 'Schmarrn',
      hochdeutsch: 'Unsinn',
      bedeutung:
        'Doppeldeutig: süßer Mehlschmarrn (Kaiserschmarrn) oder Unsinn. „Schmarrn red\'n" = Quatsch reden.',
      kategorie: 'gefuehle',
      schwierigkeit: 2,
    },
    {
      id: 'by-029',
      ausdruck: 'Sauwetter',
      hochdeutsch: 'schlechtes Wetter',
      bedeutung: 'Bayerische Direktheit beim Wetter. „Sau-" als Verstärkung für negative Dinge.',
      kategorie: 'natur',
      schwierigkeit: 1,
    },
    {
      id: 'by-030',
      ausdruck: 'Föhn',
      hochdeutsch: 'warmer Fallwind',
      bedeutung:
        'Berühmter Alpenwind, der Kopfschmerzen bringen kann. „Heut ist Föhn" = Erklärung für jede schlechte Laune.',
      kategorie: 'natur',
      schwierigkeit: 1,
    },
    {
      id: 'by-031',
      ausdruck: 'Wirtshaus',
      hochdeutsch: 'Gasthaus',
      bedeutung:
        'Klassisches bayerisches Lokal mit Biergarten, oft seit Jahrhunderten in Familienbesitz. Lebensmittelpunkt im Dorf.',
      kategorie: 'orte',
      schwierigkeit: 1,
    },
    {
      id: 'by-032',
      ausdruck: 'Stamperl',
      hochdeutsch: 'Schnapsglas',
      bedeutung: 'Kleines Glas für Schnaps, meist 2 cl. „A Stamperl Obstler" gehört zur Brotzeit.',
      kategorie: 'essen',
      schwierigkeit: 2,
    },
    {
      id: 'by-033',
      ausdruck: 'Maultaschen',
      hochdeutsch: 'Teigtaschen',
      bedeutung:
        'Auch in Bayern beliebt, ursprünglich schwäbisch. Mönche versteckten Fleisch in der Fastenzeit darin.',
      kategorie: 'essen',
      schwierigkeit: 1,
    },
    {
      id: 'by-034',
      ausdruck: 'Weißwurst',
      hochdeutsch: 'Bayerische Brühwurst',
      bedeutung:
        'Klassisches Münchner Frühstück: Weißwurst, Brezn, süßer Senf, Weißbier — und niemals nach 12 Uhr.',
      kategorie: 'essen',
      schwierigkeit: 1,
    },
    {
      id: 'by-035',
      ausdruck: 'Obatzda',
      hochdeutsch: 'Brotaufstrich mit Camembert',
      bedeutung:
        'Bayerischer Brotaufstrich aus reifem Camembert, Butter, Zwiebeln und Paprika. Klassische Biergartenbestellung.',
      kategorie: 'essen',
      schwierigkeit: 2,
    },
    {
      id: 'by-036',
      ausdruck: 'Zwetschgendatschi',
      hochdeutsch: 'Pflaumenkuchen',
      bedeutung:
        'Bayerischer Blechkuchen mit Zwetschgen, oft mit Streuseln. Klassiker im Spätsommer.',
      kategorie: 'essen',
      schwierigkeit: 2,
    },
    {
      id: 'by-037',
      ausdruck: 'i mog di',
      hochdeutsch: 'ich mag dich',
      bedeutung:
        'Bayerische Liebesbekundung — oft mehr wert als ein dramatisches „Ich liebe dich". „Mög\'n" ist tiefes Wohlwollen.',
      beispiel: 'I mog di, woaßt scho!',
      beispiel_hd: 'Ich mag dich, weißt du schon!',
      kategorie: 'gefuehle',
      schwierigkeit: 1,
    },
    {
      id: 'by-038',
      ausdruck: 'Hawaras',
      hochdeutsch: 'Freunde / Kollegen',
      bedeutung: 'Plural für Kumpels, Stammtischfreunde. Häufig im Wirtshauskontext.',
      kategorie: 'menschen',
      schwierigkeit: 3,
    },
    {
      id: 'by-039',
      ausdruck: 'zwoa',
      hochdeutsch: 'zwei',
      bedeutung:
        'Bairische Aussprache von „zwei". Auch in „zwoa Maß" zu hören. Beim Zählen oft hörbar.',
      kategorie: 'zahlen',
      schwierigkeit: 1,
    },
    {
      id: 'by-040',
      ausdruck: 'Wadlbeißer',
      hochdeutsch: 'streitbarer Mensch',
      bedeutung:
        'Wörtlich „Wadenbeißer". Bezeichnet jemanden, der gerne und konstant nervt oder kritisiert.',
      kategorie: 'menschen',
      schwierigkeit: 3,
    },
  ],
};
export default bayerisch;
