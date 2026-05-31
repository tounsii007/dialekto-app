import type { Dialekt } from '../types';

const pfaelzisch: Dialekt = {
  id: 'pfaelzisch',
  name: 'Pfälzisch',
  region: 'Pfalz, Vorderpfalz, Westpfalz',
  bundesland: 'Rheinland-Pfalz',
  flag: '🍷',
  farbe: '#06d6a0',
  gradient: ['#06d6a0', '#1b9aaa'],
  beschreibung:
    'Pfälzisch wird im Südwesten Deutschlands gesprochen — in Ludwigshafen, Speyer, Kaiserslautern, Landau. Verwandt mit Hessisch und Rheinfränkisch. Geprägt von Wein, Saumagen und unverwechselbarer Direktheit.',
  sprecher: 'ca. 1,5 Mio.',
  fact: 'Der größte deutsche Wein-Anbau ist in der Pfalz — der „Pfälzer Saumagen" wurde durch Helmut Kohl weltberühmt.',
  ausdruecke: [
    {
      id: 'pf-001',
      ausdruck: 'Saumagen',
      hochdeutsch: 'Pfälzer Spezialität',
      bedeutung:
        'Gefüllter Schweinemagen mit Hackfleisch, Kartoffeln, Zwiebeln, Maronen. Helmut Kohls Lieblingsgericht, daher international bekannt.',
      kategorie: 'essen',
      schwierigkeit: 2,
    },
    {
      id: 'pf-002',
      ausdruck: 'Schorle',
      hochdeutsch: 'Weinschorle',
      bedeutung:
        'In der Pfalz Pflicht: Riesling oder Müller-Thurgau mit Mineralwasser. Im Sommer das Volksgetränk.',
      kategorie: 'essen',
      schwierigkeit: 1,
    },
    {
      id: 'pf-003',
      ausdruck: 'Dubbeglas',
      hochdeutsch: 'Pfälzer Weinglas (0,5L)',
      bedeutung:
        'Charakteristisches Pfälzer Weinglas mit Dellen, fasst einen halben Liter Schorle. Auf jedem Weinfest dabei.',
      kategorie: 'essen',
      schwierigkeit: 3,
    },
    {
      id: 'pf-004',
      ausdruck: 'Riesling',
      hochdeutsch: 'Riesling-Wein',
      bedeutung:
        'Königin der weißen Weine. Pfälzer Riesling ist Weltklasse, oft mit Lagen wie Forster Jesuitengarten.',
      kategorie: 'essen',
      schwierigkeit: 1,
    },
    {
      id: 'pf-005',
      ausdruck: 'Grumbeer',
      hochdeutsch: 'Kartoffel',
      bedeutung:
        'Pfälzisch für Kartoffel. Wörtlich „Grundbirne" — wie auch das österreichische „Erdäpfel" gleicher Logik.',
      beispiel: 'Grumbeere mit Schorle und Saumagen!',
      beispiel_hd: 'Kartoffeln mit Schorle und Saumagen!',
      kategorie: 'essen',
      schwierigkeit: 2,
    },
    {
      id: 'pf-006',
      ausdruck: 'Leberknödel',
      hochdeutsch: 'Leberknödel',
      bedeutung:
        'In der klaren Suppe — Pfälzer Klassiker zum Sonntagsessen. Mit Petersilie, oft mit Saumagen kombiniert.',
      kategorie: 'essen',
      schwierigkeit: 1,
    },
    {
      id: 'pf-007',
      ausdruck: 'Wing',
      hochdeutsch: 'Wein',
      bedeutung:
        'Pfälzische Aussprache von „Wein" mit nasalem Klang. „Mer trinke a Wing" auf jedem Weinfest.',
      kategorie: 'essen',
      schwierigkeit: 2,
    },
    {
      id: 'pf-008',
      ausdruck: 'Worschtmacher',
      hochdeutsch: 'Metzger',
      bedeutung:
        'Pfälzisch für Metzger oder Wurstmacher. Tradition der Hausschlachtungen mit eigenen Wurstrezepten.',
      kategorie: 'arbeit',
      schwierigkeit: 3,
    },
    {
      id: 'pf-009',
      ausdruck: 'Buwe',
      hochdeutsch: 'Bub / Junge',
      bedeutung: 'Pfälzische Form für Junge. „Pälzer Buwe" sind die Stolzen der Region.',
      kategorie: 'menschen',
      schwierigkeit: 1,
    },
    {
      id: 'pf-010',
      ausdruck: 'Maad',
      hochdeutsch: 'Mädchen',
      bedeutung: 'Pfälzisches Mädchen. „A schee Maad" als Kompliment.',
      kategorie: 'menschen',
      schwierigkeit: 2,
    },
    {
      id: 'pf-011',
      ausdruck: 'gleich',
      hochdeutsch: 'sofort',
      bedeutung:
        'Wie in vielen süddeutschen Dialekten — gleich heißt nicht erst später, sondern jetzt.',
      kategorie: 'zahlen',
      schwierigkeit: 1,
    },
    {
      id: 'pf-012',
      ausdruck: 'gell',
      hochdeutsch: 'nicht wahr?',
      bedeutung: 'Satzendung zur Bestätigung. Klassisches südwestdeutsches Element.',
      kategorie: 'redensart',
      schwierigkeit: 1,
    },
    {
      id: 'pf-013',
      ausdruck: 'Pälzer',
      hochdeutsch: 'Pfälzer',
      bedeutung: 'Selbstbezeichnung der Pfälzer. Stolz, lebensfroh, weinfreudig.',
      kategorie: 'menschen',
      schwierigkeit: 1,
    },
    {
      id: 'pf-014',
      ausdruck: 'Wurschtsalat',
      hochdeutsch: 'Wurstsalat',
      bedeutung: 'Schweizer-Wurst-Salat mit Essig, Öl, Zwiebeln. Klassisches Pfälzer Vesper.',
      kategorie: 'essen',
      schwierigkeit: 1,
    },
    {
      id: 'pf-015',
      ausdruck: 'mer',
      hochdeutsch: 'wir / man',
      bedeutung: 'Pfälzisches „wir" und auch „man". „Mer is do!" = „Wir sind da!".',
      kategorie: 'alltag',
      schwierigkeit: 2,
    },
    {
      id: 'pf-016',
      ausdruck: 'Hänkele',
      hochdeutsch: 'kleines Haus / Schuppen',
      bedeutung:
        'Verkleinerungsform für ein kleines Gebäude. Liebevoll für Garten- oder Weinberghäuschen.',
      kategorie: 'orte',
      schwierigkeit: 3,
    },
    {
      id: 'pf-017',
      ausdruck: 'Quetschekuche',
      hochdeutsch: 'Zwetschgenkuchen',
      bedeutung:
        'Pfälzer Blechkuchen mit Quetschen (Zwetschgen). Im Spätsommer Klassiker bei Kaffee und Schlagsahne.',
      kategorie: 'essen',
      schwierigkeit: 2,
    },
    {
      id: 'pf-018',
      ausdruck: 'Worschdebrot',
      hochdeutsch: 'Wurstbrot',
      bedeutung: 'Pfälzer Vesper schlechthin: Brot mit Wurst, dazu Schorle. Einfach, ehrlich, gut.',
      kategorie: 'essen',
      schwierigkeit: 1,
    },
    {
      id: 'pf-019',
      ausdruck: 'Hänsje',
      hochdeutsch: 'Hänschen / kleiner Hans',
      bedeutung: 'Verniedlichung des Namens Hans. Auch liebevolle Anrede für junge Männer.',
      kategorie: 'menschen',
      schwierigkeit: 2,
    },
    {
      id: 'pf-020',
      ausdruck: 'sodala',
      hochdeutsch: 'so / na gut',
      bedeutung: 'Übergangswort, fast wie ein Seufzer der Akzeptanz. „Sodala, machen mer weiter."',
      kategorie: 'redensart',
      schwierigkeit: 3,
    },
    {
      id: 'pf-021',
      ausdruck: 'Wurstmarkt',
      hochdeutsch: 'Bad Dürkheimer Wurstmarkt',
      bedeutung:
        'Das größte Weinfest der Welt in Bad Dürkheim — über 600.000 Besucher trotz des irreführenden Namens.',
      kategorie: 'feiern',
      schwierigkeit: 2,
    },
    {
      id: 'pf-022',
      ausdruck: 'Hambach',
      hochdeutsch: 'Hambacher Schloss',
      bedeutung:
        'Wiege der deutschen Demokratie. 1832 fand hier das Hambacher Fest statt — politische Geburt Deutschlands.',
      kategorie: 'orte',
      schwierigkeit: 2,
    },
    {
      id: 'pf-023',
      ausdruck: 'Weiwer',
      hochdeutsch: 'Frauen',
      bedeutung:
        'Pfälzisch für Frauen, meist die eigenen oder die Stammtischrunde. Kann liebevoll oder genervt sein.',
      kategorie: 'menschen',
      schwierigkeit: 2,
    },
    {
      id: 'pf-024',
      ausdruck: 'Hannes',
      hochdeutsch: 'Hannes / Johannes',
      bedeutung:
        'Klassischer Pfälzer Männername. Oft verwendet im Volkslied „De Hannes vum Annes".',
      kategorie: 'menschen',
      schwierigkeit: 2,
    },
    {
      id: 'pf-025',
      ausdruck: 'Schiffche',
      hochdeutsch: 'Schiffchen',
      bedeutung:
        'Verkleinerungsform. Kann auch ein Stück Brot in der Schorlebowle bezeichnen (zum Eintauchen).',
      kategorie: 'essen',
      schwierigkeit: 3,
    },
  ],
};
export default pfaelzisch;
