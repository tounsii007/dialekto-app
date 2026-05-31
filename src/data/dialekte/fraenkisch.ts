import type { Dialekt } from '../types';

const fraenkisch: Dialekt = {
  id: 'fraenkisch',
  name: 'Fränkisch',
  region: 'Franken (Nordbayern)',
  bundesland: 'Bayern',
  flag: '🍺',
  farbe: '#7209b7',
  gradient: ['#7209b7', '#b5179e'],
  beschreibung:
    'Fränkisch wird im Norden Bayerns gesprochen — in Nürnberg, Würzburg, Bamberg und Bayreuth. Es ist sprachlich näher mit dem Thüringischen verwandt als mit dem Bairischen. Charakteristisch: weiches „d" statt „t", „b" statt „p", melodischer Tonfall.',
  sprecher: 'ca. 4 Mio.',
  fact: 'Franken hat die höchste Brauereidichte der Welt — in Oberfranken kommt eine Brauerei auf 4.000 Einwohner.',
  ausdruecke: [
    {
      id: 'fr-001',
      ausdruck: 'Bassd scho',
      hochdeutsch: 'Passt schon',
      bedeutung:
        'Universale fränkische Zustimmung. Drückt Gelassenheit und Akzeptanz aus. Quasi: „ist okay so".',
      beispiel: 'Bassd scho, gell?',
      beispiel_hd: 'Passt schon, oder?',
      kategorie: 'redensart',
      schwierigkeit: 1,
    },
    {
      id: 'fr-002',
      ausdruck: 'Schäuferla',
      hochdeutsch: 'Schweineschulter',
      bedeutung:
        'Fränkische Spezialität: knusprig gebratene Schweineschulter mit Schwarte. Klassisch mit Klößen und Sauerkraut.',
      kategorie: 'essen',
      schwierigkeit: 2,
    },
    {
      id: 'fr-003',
      ausdruck: 'Klöß',
      hochdeutsch: 'Kartoffelklöße',
      bedeutung:
        'Im Fränkischen werden Kartoffelklöße als „Klöß" bezeichnet — halb roh, halb gekocht. Zur Schäuferla unverzichtbar.',
      kategorie: 'essen',
      schwierigkeit: 1,
    },
    {
      id: 'fr-004',
      ausdruck: 'Drei im Weggla',
      hochdeutsch: 'Drei Bratwürste im Brötchen',
      bedeutung:
        'Nürnberger Klassiker: drei kleine Nürnberger Bratwürste im Brötchen mit Senf. Imbiss-Tradition.',
      kategorie: 'essen',
      schwierigkeit: 2,
    },
    {
      id: 'fr-005',
      ausdruck: 'Karpfen blau',
      hochdeutsch: 'Karpfen blau gekocht',
      bedeutung:
        'Fränkische Spezialität in den „R"-Monaten (Sept-Apr): pochierter Karpfen in Essigsud. Mit Meerrettich serviert.',
      kategorie: 'essen',
      schwierigkeit: 2,
    },
    {
      id: 'fr-006',
      ausdruck: 'Bemberscher',
      hochdeutsch: 'Bamberger',
      bedeutung:
        'Einwohner Bambergs. Auch das berühmte Bamberger Rauchbier hat seinen Namen daher.',
      kategorie: 'menschen',
      schwierigkeit: 2,
    },
    {
      id: 'fr-007',
      ausdruck: 'Seidla',
      hochdeutsch: 'Halber Liter Bier',
      bedeutung:
        'Fränkisches Bierglas mit 0,5L Inhalt. Auf Bierkellern und in Brauereien Standard.',
      kategorie: 'essen',
      schwierigkeit: 2,
    },
    {
      id: 'fr-008',
      ausdruck: 'Bierkeller',
      hochdeutsch: 'Biergarten am Hang',
      bedeutung:
        'In Franken: Biergarten oft auf einem Berg, wo früher Bier gelagert wurde. Klassiker im Sommer.',
      kategorie: 'orte',
      schwierigkeit: 2,
    },
    {
      id: 'fr-009',
      ausdruck: 'Brassd a Watschn',
      hochdeutsch: 'Bekommst eine Ohrfeige',
      bedeutung: 'Scherzhafte (oder ernste) Androhung einer Ohrfeige. Sehr direkt fränkisch.',
      kategorie: 'schimpf',
      schwierigkeit: 3,
    },
    {
      id: 'fr-010',
      ausdruck: 'Lecker',
      hochdeutsch: 'Wirklich (Verstärkung)',
      bedeutung:
        'Im Fränkischen oft als Universal-Verstärker verwendet: „Des is lecker schee!" = „Das ist wirklich schön!".',
      kategorie: 'redensart',
      schwierigkeit: 3,
    },
    {
      id: 'fr-011',
      ausdruck: 'Hennala',
      hochdeutsch: 'Hühnchen',
      bedeutung: 'Verkleinerungsform von Henne. Klassisches Bratenbeilage oder Brotzeit.',
      kategorie: 'essen',
      schwierigkeit: 2,
    },
    {
      id: 'fr-012',
      ausdruck: 'Mädla',
      hochdeutsch: 'Mädchen',
      bedeutung: 'Fränkische Verkleinerung. Wird auch als Anrede für junge Frauen gebraucht.',
      kategorie: 'menschen',
      schwierigkeit: 1,
    },
    {
      id: 'fr-013',
      ausdruck: 'Bua',
      hochdeutsch: 'Junge',
      bedeutung: 'Wie im Bairischen. Anrede für junge Männer oder zwischen Freunden.',
      kategorie: 'menschen',
      schwierigkeit: 1,
    },
    {
      id: 'fr-014',
      ausdruck: 'gell',
      hochdeutsch: 'nicht wahr?',
      bedeutung: 'Vergewisserungsfrage. „Schee, gell?" = „Schön, oder?". Klassisches Satzende.',
      kategorie: 'redensart',
      schwierigkeit: 1,
    },
    {
      id: 'fr-015',
      ausdruck: 'a weng',
      hochdeutsch: 'ein bisschen',
      bedeutung: 'Fränkische Form für „ein wenig". „A weng" geht in fast jeden fränkischen Satz.',
      kategorie: 'alltag',
      schwierigkeit: 2,
    },
    {
      id: 'fr-016',
      ausdruck: 'Bambärchä',
      hochdeutsch: 'Bamberger',
      bedeutung:
        'Lokale Aussprache. „Bambärchä Bier" als Selbstbezeichnung im Bamberger Brauerwesen.',
      kategorie: 'orte',
      schwierigkeit: 3,
    },
    {
      id: 'fr-017',
      ausdruck: 'fei',
      hochdeutsch: 'wirklich',
      bedeutung:
        'Wie im Bairischen und Schwäbischen — Verstärkungspartikel ohne genaue Übersetzung.',
      beispiel: 'Des is fei wahr.',
      beispiel_hd: 'Das ist wirklich wahr.',
      kategorie: 'redensart',
      schwierigkeit: 2,
    },
    {
      id: 'fr-018',
      ausdruck: 'Schmankerl',
      hochdeutsch: 'Leckerei',
      bedeutung:
        'Auch in Franken verwendet. Für kulinarische Spezialitäten oder schöne Erlebnisse.',
      kategorie: 'essen',
      schwierigkeit: 2,
    },
    {
      id: 'fr-019',
      ausdruck: 'Stadla',
      hochdeutsch: 'Scheune',
      bedeutung:
        'Fränkisch für eine Scheune. Auf dem Land allgegenwärtig, oft umgebaut zu Veranstaltungsräumen.',
      kategorie: 'orte',
      schwierigkeit: 3,
    },
    {
      id: 'fr-020',
      ausdruck: 'rouwed',
      hochdeutsch: 'arbeiten',
      bedeutung:
        'Fränkische Form von „arbeiten" — weicher Vokal, gerundeter Klang. „I muss rouwen geh."',
      kategorie: 'arbeit',
      schwierigkeit: 3,
    },
    {
      id: 'fr-021',
      ausdruck: 'Schorle',
      hochdeutsch: 'Apfelsaftschorle',
      bedeutung:
        'In Franken oft die fränkische Variante: lokaler Apfelsaft mit Mineralwasser. Klassische Wirtshausbestellung.',
      kategorie: 'essen',
      schwierigkeit: 1,
    },
    {
      id: 'fr-022',
      ausdruck: 'Bratwurst',
      hochdeutsch: 'Bratwurst',
      bedeutung:
        'Nürnberger Bratwürste sind klein und feinwürzig, Coburger groß und grob. Beide haben eigene Tradition.',
      kategorie: 'essen',
      schwierigkeit: 1,
    },
    {
      id: 'fr-023',
      ausdruck: 'Lebkuchen',
      hochdeutsch: 'Nürnberger Lebkuchen',
      bedeutung:
        'Zur Weihnachtszeit Pflicht. Echte Nürnberger Elisenlebkuchen sind eine Spezialität mit hohem Mandelanteil.',
      kategorie: 'essen',
      schwierigkeit: 1,
    },
    {
      id: 'fr-024',
      ausdruck: 'gscheid',
      hochdeutsch: 'gescheit / klug',
      bedeutung: 'Wie im Bairischen, auch im Fränkischen. „A gscheida Bua" — ein kluger Bursche.',
      kategorie: 'menschen',
      schwierigkeit: 2,
    },
    {
      id: 'fr-025',
      ausdruck: 'Häärnä',
      hochdeutsch: 'Herrn',
      bedeutung: 'Fränkische Aussprache von „Herrn", mit charakteristischem rollendem „r".',
      kategorie: 'menschen',
      schwierigkeit: 3,
    },
  ],
};
export default fraenkisch;
