import type { Dialekt } from '../types';

const schwaebisch: Dialekt = {
  id: 'schwaebisch',
  name: 'Schwäbisch',
  region: 'Württemberg, Bayerisch Schwaben',
  bundesland: 'Baden-Württemberg',
  flag: '🦌',
  farbe: '#264653',
  gradient: ['#264653', '#3a7d5a'],
  beschreibung:
    'Schwäbisch wird im Südwesten Deutschlands gesprochen — in Stuttgart, Tübingen, Reutlingen, dem Schwarzwald und der Schwäbischen Alb. Typisch sind die Endung „-le", das gedehnte „a" und ein Hang zur Ordnungsliebe.',
  sprecher: 'ca. 8 Mio.',
  fact: 'Die Schwäbische Endung „-le" ist die kleinste Verkleinerungsform Deutschlands — kleiner als „-chen" oder „-lein".',
  ausdruecke: [
    {
      id: 'sw-001',
      ausdruck: 'Grüß Gott',
      hochdeutsch: 'Hallo (formell)',
      bedeutung:
        'Klassische süddeutsche Begrüßung, oft formell. Im Schwäbischen auch häufig zu „Grüß Gott\'le" verniedlicht.',
      kategorie: 'begruessung',
      schwierigkeit: 1,
    },
    {
      id: 'sw-002',
      ausdruck: 'Schaffe, schaffe, Häusle baue',
      hochdeutsch: 'Arbeiten und ein Haus bauen',
      bedeutung:
        'Der schwäbische Lebensspruch — fleißig sein, sparen, ein eigenes Häuschen bauen. Selbstironischer Stereotyp.',
      kategorie: 'redensart',
      schwierigkeit: 2,
    },
    {
      id: 'sw-003',
      ausdruck: 'Häusle',
      hochdeutsch: 'Häuschen',
      bedeutung:
        'Verkleinerungsform von „Haus" mit typischer Endung „-le". Das eigene kleine Haus, oft selbst gebaut.',
      kategorie: 'orte',
      schwierigkeit: 1,
    },
    {
      id: 'sw-004',
      ausdruck: 'Spätzle',
      hochdeutsch: 'Schwäbische Nudeln',
      bedeutung:
        'Frische Eiernudeln, vom Brett geschabt oder gepresst. „Käsespätzle" mit Bergkäse und Röstzwiebeln sind Nationalgericht.',
      kategorie: 'essen',
      schwierigkeit: 1,
    },
    {
      id: 'sw-005',
      ausdruck: 'Maultaschen',
      hochdeutsch: 'Teigtaschen',
      bedeutung:
        'Schwäbische Teigtaschen mit Fleisch- oder Spinatfüllung. Legende: Mönche versteckten Fleisch zur Fastenzeit darin — daher „Herrgottsbscheißerle".',
      kategorie: 'essen',
      schwierigkeit: 1,
    },
    {
      id: 'sw-006',
      ausdruck: 'Kehrwoche',
      hochdeutsch: 'Reinigungspflicht',
      bedeutung:
        'Im Mehrfamilienhaus wechselt die Pflicht zum Putzen wöchentlich. Wer die Kehrwoche schwänzt, hat im Schwobenland verloren.',
      kategorie: 'alltag',
      schwierigkeit: 2,
    },
    {
      id: 'sw-007',
      ausdruck: 'Schwätza',
      hochdeutsch: 'Reden / schwätzen',
      bedeutung:
        'Schwäbisch für reden, plaudern. „Mer dud bloß a bissle schwätza!" = „Wir reden bloß ein bisschen!".',
      kategorie: 'alltag',
      schwierigkeit: 1,
    },
    {
      id: 'sw-008',
      ausdruck: 'Hudelig',
      hochdeutsch: 'Hektisch / schlampig',
      bedeutung:
        'Schwäbisch für überstürzt, schlampig, hektisch. „Hudla net so!" = „Mach nicht so eine Hektik!".',
      kategorie: 'menschen',
      schwierigkeit: 3,
    },
    {
      id: 'sw-009',
      ausdruck: 'Sau guad',
      hochdeutsch: 'Sehr gut',
      bedeutung:
        'Verstärkende schwäbische Wendung. Eigentlich „saumäßig gut" — also wirklich exzellent.',
      kategorie: 'gefuehle',
      schwierigkeit: 1,
    },
    {
      id: 'sw-010',
      ausdruck: 'Pfui Deifel',
      hochdeutsch: 'Pfui Teufel',
      bedeutung:
        'Ausruf des Ekels oder der Empörung. „Deifel" = „Teufel". Wird mit kräftigem Ton ausgesprochen.',
      kategorie: 'gefuehle',
      schwierigkeit: 1,
    },
    {
      id: 'sw-011',
      ausdruck: 'Mädle',
      hochdeutsch: 'Mädchen',
      bedeutung:
        'Schwäbisch verniedlichte Form von „Mädchen". Klingt freundlich und ist die Standardanrede.',
      kategorie: 'menschen',
      schwierigkeit: 1,
    },
    {
      id: 'sw-012',
      ausdruck: 'Heidanei!',
      hochdeutsch: 'Donnerwetter!',
      bedeutung: 'Klassischer schwäbischer Ausruf der Überraschung. Mild, aber ausdrucksstark.',
      kategorie: 'gefuehle',
      schwierigkeit: 2,
    },
    {
      id: 'sw-013',
      ausdruck: 'Brezel',
      hochdeutsch: 'Brezel',
      bedeutung:
        'Im Schwäbischen oft als „Brezg" gesprochen. Die schwäbische Laugenbrezel ist Weltklasse.',
      kategorie: 'essen',
      schwierigkeit: 1,
    },
    {
      id: 'sw-014',
      ausdruck: 'Gosch',
      hochdeutsch: 'Mund / Maul',
      bedeutung: 'Schwäbisch für Mund — meist abwertend. „Halt dei Gosch!" = „Halt deinen Mund!".',
      kategorie: 'schimpf',
      schwierigkeit: 2,
    },
    {
      id: 'sw-015',
      ausdruck: 'Schwob',
      hochdeutsch: 'Schwabe',
      bedeutung: 'Die schwäbische Eigenbezeichnung. „A echter Schwob spart bis zum Schluss."',
      kategorie: 'menschen',
      schwierigkeit: 1,
    },
    {
      id: 'sw-016',
      ausdruck: 'Trottoir',
      hochdeutsch: 'Bürgersteig',
      bedeutung:
        'Aus dem Französischen entlehnt — wird im Schwäbischen wie auch in der Schweiz für den Gehweg verwendet.',
      kategorie: 'orte',
      schwierigkeit: 2,
    },
    {
      id: 'sw-017',
      ausdruck: 'Henn ond Hahn',
      hochdeutsch: 'Mann und Frau',
      bedeutung:
        'Schwäbisch-augenzwinkernd für ein Paar — „Henne und Hahn". Auch ein Wirtshausname-Klassiker.',
      kategorie: 'menschen',
      schwierigkeit: 3,
    },
    {
      id: 'sw-018',
      ausdruck: 'gugg',
      hochdeutsch: 'guck / schau',
      bedeutung: 'Schwäbische Form. „Gugg do!" als Aufmerksamkeitsruf.',
      beispiel: 'Gugg do, was des isch!',
      beispiel_hd: 'Schau mal, was das ist!',
      kategorie: 'alltag',
      schwierigkeit: 2,
    },
    {
      id: 'sw-019',
      ausdruck: 'Schmotz',
      hochdeutsch: 'Schmutz',
      bedeutung: 'Schwäbisch für Dreck oder Schmutz. „Schmotzig" = dreckig.',
      kategorie: 'alltag',
      schwierigkeit: 2,
    },
    {
      id: 'sw-020',
      ausdruck: 'Verschuckt',
      hochdeutsch: 'Verschluckt',
      bedeutung: 'Wenn man sich verschluckt. „I hob mi verschuckt!"',
      kategorie: 'alltag',
      schwierigkeit: 2,
    },
    {
      id: 'sw-021',
      ausdruck: 'Linsa mit Spätzle',
      hochdeutsch: 'Linsen mit Spätzle',
      bedeutung:
        'Klassisches schwäbisches Gericht: braune Linsen mit Spätzle und Saitenwürstchen. Echte Hausmannskost.',
      kategorie: 'essen',
      schwierigkeit: 2,
    },
    {
      id: 'sw-022',
      ausdruck: 'Trollinger',
      hochdeutsch: 'Rotwein aus Württemberg',
      bedeutung:
        'Leichter, fruchtiger Rotwein, der nur in Württemberg angebaut wird. Schwabens Volksgetränk.',
      kategorie: 'essen',
      schwierigkeit: 2,
    },
    {
      id: 'sw-023',
      ausdruck: 'Schwarzwälder',
      hochdeutsch: 'Schwarzwald-Bewohner',
      bedeutung:
        'Bewohner des Schwarzwalds, oft mit eigener Mundart. Tracht: Bollenhut bei Frauen.',
      kategorie: 'menschen',
      schwierigkeit: 2,
    },
    {
      id: 'sw-024',
      ausdruck: 'Schultes',
      hochdeutsch: 'Bürgermeister',
      bedeutung:
        'Veraltetes schwäbisches Wort für den Bürgermeister, noch in ländlichen Gegenden zu hören.',
      kategorie: 'menschen',
      schwierigkeit: 3,
    },
    {
      id: 'sw-025',
      ausdruck: 'gell',
      hochdeutsch: 'nicht wahr?',
      bedeutung: 'Schwäbische Vergewisserungsfrage, vergleichbar mit „oder?" am Satzende.',
      beispiel: 'Des isch schee, gell?',
      beispiel_hd: 'Das ist schön, oder?',
      kategorie: 'redensart',
      schwierigkeit: 1,
    },
    {
      id: 'sw-026',
      ausdruck: 'Kachle',
      hochdeutsch: 'kleiner Topf',
      bedeutung:
        'Schwäbische Verkleinerung von „Kachel". Auch als Schimpfwort für jemanden mit „Holzkopf".',
      kategorie: 'alltag',
      schwierigkeit: 3,
    },
    {
      id: 'sw-027',
      ausdruck: 'Sembl',
      hochdeutsch: 'Semmel / Brötchen',
      bedeutung: 'Schwäbisch für Brötchen. Süddeutsche Variante von „Semmel".',
      kategorie: 'essen',
      schwierigkeit: 1,
    },
    {
      id: 'sw-028',
      ausdruck: 'Pfannekuche',
      hochdeutsch: 'Eierkuchen',
      bedeutung:
        'Im Schwäbischen ein Eierkuchen, nicht ein süßes Hefegebäck wie in Berlin. Achtung Verwechslung!',
      kategorie: 'essen',
      schwierigkeit: 2,
    },
    {
      id: 'sw-029',
      ausdruck: 'a echter Reigschmeggder',
      hochdeutsch: 'ein Zugezogener',
      bedeutung:
        'Liebevoll-spöttisch für jemanden, der nicht Schwabe ist, sondern „reingeschmeckt" hat. Zugezogene haben es nicht leicht im Schwobenland.',
      kategorie: 'menschen',
      schwierigkeit: 3,
    },
    {
      id: 'sw-030',
      ausdruck: 'Hocketse',
      hochdeutsch: 'Straßenfest',
      bedeutung:
        'Klassisches Stuttgarter Straßenfest mit Trollinger, Maultaschen und Live-Musik. Sommerlich entspannt.',
      kategorie: 'feiern',
      schwierigkeit: 2,
    },
    {
      id: 'sw-031',
      ausdruck: 'Henke und Sägle',
      hochdeutsch: 'Hacke und Säge / Arbeitsgerät',
      bedeutung:
        'Symbol für schwäbische Arbeitstugend. Wer mit Henke und Sägle umgehen kann, kann was.',
      kategorie: 'arbeit',
      schwierigkeit: 3,
    },
    {
      id: 'sw-032',
      ausdruck: 'Buaba',
      hochdeutsch: 'Buben / Jungs',
      bedeutung: 'Schwäbischer Plural von „Bua" (Junge). Anrede an eine Gruppe Männer/Burschen.',
      kategorie: 'menschen',
      schwierigkeit: 2,
    },
  ],
};
export default schwaebisch;
