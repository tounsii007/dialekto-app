import type { Dialekt } from '../types';

const wienerisch: Dialekt = {
  id: 'wienerisch',
  name: 'Wienerisch',
  region: 'Wien & Ostösterreich',
  bundesland: 'Österreich',
  flag: '🎻',
  farbe: '#9d4edd',
  gradient: ['#9d4edd', '#c77dff'],
  beschreibung:
    'Wienerisch ist die Stadtmundart der österreichischen Hauptstadt. Geprägt von Kaffeehauskultur, Operette und dem berühmten „Schmäh" — Mix aus Charme, Witz und Ironie. Gehört zum mittelbairischen Sprachraum.',
  sprecher: 'ca. 2 Mio.',
  fact: 'Der „Wiener Schmäh" ist eine eigene Kommunikationsform: Aussage und Gegenteil zugleich, mit Augenzwinkern.',
  ausdruecke: [
    {
      id: 'w-001',
      ausdruck: 'Servus / Grüß Gott',
      hochdeutsch: 'Hallo',
      bedeutung:
        'Servus ist universal, formell wie informell. „Grüß Gott" ist höflicher und traditioneller.',
      kategorie: 'begruessung',
      schwierigkeit: 1,
    },
    {
      id: 'w-002',
      ausdruck: 'Baba',
      hochdeutsch: 'Tschüss',
      bedeutung:
        'Wiener Abschiedsformel. Lässig, freundschaftlich. Wird auch verlängert: „Bababa".',
      kategorie: 'begruessung',
      schwierigkeit: 1,
    },
    {
      id: 'w-003',
      ausdruck: 'Schmäh',
      hochdeutsch: 'Witz / Charme',
      bedeutung:
        'Legendär: Mix aus Witz, Charme, leichter Manipulation, tiefer Ironie. „Hot a Schmäh, der Bua!" = „Hat einen Charme!".',
      kategorie: 'redensart',
      schwierigkeit: 2,
    },
    {
      id: 'w-004',
      ausdruck: 'Beisl',
      hochdeutsch: 'Kneipe',
      bedeutung:
        'Traditionelle Wiener Kneipe — einfach, gemütlich, mit Schnitzel, Bier und Wirtshaus-Atmosphäre.',
      kategorie: 'orte',
      schwierigkeit: 2,
    },
    {
      id: 'w-005',
      ausdruck: 'Eierspeis',
      hochdeutsch: 'Rührei',
      bedeutung:
        'Österreichisch für Rührei. Traditionell mit Schnittlauch und Schwarzbrot serviert.',
      kategorie: 'essen',
      schwierigkeit: 2,
    },
    {
      id: 'w-006',
      ausdruck: 'Marillen',
      hochdeutsch: 'Aprikosen',
      bedeutung:
        'Aprikosen heißen in Österreich Marillen. „Marillenknödel" und „Marillenmarmelade" gehören zur Wiener Küche.',
      kategorie: 'essen',
      schwierigkeit: 2,
    },
    {
      id: 'w-007',
      ausdruck: 'Erdäpfel',
      hochdeutsch: 'Kartoffeln',
      bedeutung:
        'Wörtlich „Erdäpfel" — die treffende österreichische Bezeichnung. Wer „Kartoffel" sagt, ist Tourist.',
      kategorie: 'essen',
      schwierigkeit: 1,
    },
    {
      id: 'w-008',
      ausdruck: 'Sackerl',
      hochdeutsch: 'Tüte',
      bedeutung: 'Verkleinerungsform von „Sack". „A Sackerl Semmeln, bitte.".',
      kategorie: 'alltag',
      schwierigkeit: 2,
    },
    {
      id: 'w-009',
      ausdruck: 'Häferl',
      hochdeutsch: 'Tasse',
      bedeutung:
        'Eine Tasse — meist groß. „A Häferl Kaffee" ist eine Tasse Kaffee. Synonym auch für „Großmaul".',
      kategorie: 'essen',
      schwierigkeit: 2,
    },
    {
      id: 'w-010',
      ausdruck: 'Tschick',
      hochdeutsch: 'Zigarette',
      bedeutung:
        'Wiener Slang für eine Zigarette. Auch ein berühmter österreichischer Roman von Wolfgang Herrndorf.',
      kategorie: 'alltag',
      schwierigkeit: 2,
    },
    {
      id: 'w-011',
      ausdruck: 'Heuriger',
      hochdeutsch: 'Junger Wein / Weinlokal',
      bedeutung:
        'Sowohl der junge Wein als auch das Lokal beim Winzer. „Heurigen-Besuch" ist Wiener Lebensart.',
      kategorie: 'orte',
      schwierigkeit: 1,
    },
    {
      id: 'w-012',
      ausdruck: 'Oasch',
      hochdeutsch: 'Arsch (vulgär)',
      bedeutung:
        'Wienerisch für „Arsch". „Oasch g\'hobt!" = „Glück gehabt!" (wörtlich: „Hintern gehabt!").',
      kategorie: 'schimpf',
      schwierigkeit: 3,
    },
    {
      id: 'w-013',
      ausdruck: 'Wuchtl',
      hochdeutsch: 'Brötchen / lustiger Spruch',
      bedeutung:
        'Doppeldeutig: süßes Hefebrötchen ODER ein guter Spruch/Witz. „A Wuchtl reißen" = einen Witz machen.',
      kategorie: 'redensart',
      schwierigkeit: 3,
    },
    {
      id: 'w-014',
      ausdruck: 'leiwand',
      hochdeutsch: 'super / toll',
      bedeutung:
        'Wiener Slang für „toll" oder „großartig". „Des is leiwand!" — höchste Zustimmung.',
      kategorie: 'gefuehle',
      schwierigkeit: 2,
    },
    {
      id: 'w-015',
      ausdruck: 'Trafik',
      hochdeutsch: 'Tabakladen',
      bedeutung: 'Kiosk mit Tabakwaren, Lotto und Zeitungen. Meist winzig. Wiener Institution.',
      kategorie: 'orte',
      schwierigkeit: 2,
    },
    {
      id: 'w-016',
      ausdruck: 'Powidl',
      hochdeutsch: 'Pflaumenmus',
      bedeutung:
        'Eingedickte Zwetschken (Pflaumen) als Fruchtaufstrich. In Powidltatschkerl oder Powidlbuchteln verarbeitet.',
      kategorie: 'essen',
      schwierigkeit: 3,
    },
    {
      id: 'w-017',
      ausdruck: 'Jause',
      hochdeutsch: 'Brotzeit',
      bedeutung:
        'Eine Zwischenmahlzeit — vergleichbar mit der bayerischen Brotzeit. Wurst, Käse, Brot, oft mit Bier.',
      kategorie: 'essen',
      schwierigkeit: 1,
    },
    {
      id: 'w-018',
      ausdruck: 'Hawara',
      hochdeutsch: 'Kumpel',
      bedeutung: 'Wienerische Anrede unter Freunden. „Hawara, geh weida!" = „Komm schon, Kumpel!".',
      kategorie: 'menschen',
      schwierigkeit: 3,
    },
    {
      id: 'w-019',
      ausdruck: 'Wiener Schnitzel',
      hochdeutsch: 'Wiener Schnitzel',
      bedeutung:
        'Klassisches Wiener Gericht: paniertes Kalbsschnitzel, in viel Butterschmalz gebraten. Mit Zitrone serviert.',
      kategorie: 'essen',
      schwierigkeit: 1,
    },
    {
      id: 'w-020',
      ausdruck: 'Sachertorte',
      hochdeutsch: 'Schokoladentorte',
      bedeutung:
        'Wiener Schokoladentorte mit Aprikosenkonfitüre. Originalrezept geheim im Hotel Sacher.',
      kategorie: 'essen',
      schwierigkeit: 1,
    },
    {
      id: 'w-021',
      ausdruck: 'Walzer',
      hochdeutsch: 'Wiener Walzer',
      bedeutung:
        'Tanzform im 3/4-Takt, in Wien zur Hochkultur erhoben. Neujahrskonzert weltweites TV-Ereignis.',
      kategorie: 'feiern',
      schwierigkeit: 1,
    },
    {
      id: 'w-022',
      ausdruck: 'Fiaker',
      hochdeutsch: 'Pferdekutsche',
      bedeutung:
        'Wiener Pferdekutsche für Touristen. Klischee und Realität zugleich, besonders an Karlskirche und Stephansplatz.',
      kategorie: 'orte',
      schwierigkeit: 2,
    },
    {
      id: 'w-023',
      ausdruck: 'Café Hawelka',
      hochdeutsch: 'berühmtes Kaffeehaus',
      bedeutung:
        'Wiener Kaffeehausklassiker, Treffpunkt von Künstlern. „Mokka mit Schlagobers" gehört dazu.',
      kategorie: 'orte',
      schwierigkeit: 2,
    },
    {
      id: 'w-024',
      ausdruck: 'Melange',
      hochdeutsch: 'Wiener Milchkaffee',
      bedeutung:
        'Wiener Kaffeespezialität: Mokka mit aufgeschäumter Milch. Klassisches Kaffeehausgetränk.',
      kategorie: 'essen',
      schwierigkeit: 1,
    },
    {
      id: 'w-025',
      ausdruck: 'Schlagobers',
      hochdeutsch: 'Schlagsahne',
      bedeutung: 'Österreichisch für Schlagsahne. „A Melange mit Schlagobers, bitte!".',
      kategorie: 'essen',
      schwierigkeit: 2,
    },
    {
      id: 'w-026',
      ausdruck: 'Tafelspitz',
      hochdeutsch: 'gekochtes Rindfleisch',
      bedeutung:
        'Edles Wiener Gericht: gekochtes Rindfleisch in klarer Brühe mit Apfelkren und Schnittlauchsoße. Kaiser-Favorit.',
      kategorie: 'essen',
      schwierigkeit: 2,
    },
    {
      id: 'w-027',
      ausdruck: 'Würstelstand',
      hochdeutsch: 'Wurststand',
      bedeutung:
        'Wiener Imbiss-Klassiker: Würstel mit Senf, Semmel und Bier. Über Jahrzehnte gewachsene Institution.',
      kategorie: 'orte',
      schwierigkeit: 1,
    },
    {
      id: 'w-028',
      ausdruck: 'Schani',
      hochdeutsch: 'Kellner / Schani(garten)',
      bedeutung:
        'Doppeldeutig: ein Kellner (Kurzform von „Johann") oder „Schanigarten" — Außenbereich eines Cafés.',
      kategorie: 'menschen',
      schwierigkeit: 3,
    },
    {
      id: 'w-029',
      ausdruck: 'Grant',
      hochdeutsch: 'schlechte Laune',
      bedeutung: 'Mürrische Verdrossenheit. „An Grant haben" = schlecht gelaunt sein.',
      kategorie: 'gefuehle',
      schwierigkeit: 2,
    },
    {
      id: 'w-030',
      ausdruck: 'Bim',
      hochdeutsch: 'Straßenbahn',
      bedeutung: 'Die Wiener Straßenbahn — nach ihrem klingelnden „Bim-Bim" benannt.',
      kategorie: 'alltag',
      schwierigkeit: 2,
    },
    {
      id: 'w-031',
      ausdruck: 'ur',
      hochdeutsch: 'sehr',
      bedeutung: 'Verstärkendes Wort der Jugendsprache. „Ur leiwand" = total super.',
      kategorie: 'redensart',
      schwierigkeit: 2,
    },
    {
      id: 'w-032',
      ausdruck: 'deppert',
      hochdeutsch: 'dumm',
      bedeutung: 'Dumm, einfältig. „Sei net so deppert!" — milder Tadel.',
      kategorie: 'schimpf',
      schwierigkeit: 2,
    },
    {
      id: 'w-033',
      ausdruck: 'Sandler',
      hochdeutsch: 'Obdachloser',
      bedeutung: 'Ein Obdachloser oder Tagedieb. Wiener Bezeichnung.',
      kategorie: 'menschen',
      schwierigkeit: 3,
    },
    {
      id: 'w-034',
      ausdruck: 'Strizzi',
      hochdeutsch: 'Gauner',
      bedeutung: 'Ein kleiner Ganove oder Tunichtgut — oft halb augenzwinkernd gemeint.',
      kategorie: 'menschen',
      schwierigkeit: 3,
    },
    {
      id: 'w-035',
      ausdruck: 'Häusl',
      hochdeutsch: 'Toilette',
      bedeutung: 'Das stille Örtchen, die Toilette. „Aufs Häusl gehen."',
      kategorie: 'alltag',
      schwierigkeit: 2,
    },
    {
      id: 'w-036',
      ausdruck: 'fladern',
      hochdeutsch: 'stehlen',
      bedeutung: 'Etwas (kleineres) stibitzen oder stehlen. Wiener Umgangssprache.',
      kategorie: 'alltag',
      schwierigkeit: 3,
    },
  ],
};
export default wienerisch;
