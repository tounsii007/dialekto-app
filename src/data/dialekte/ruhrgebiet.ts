import type { Dialekt } from '../types';

const ruhrgebiet: Dialekt = {
  id: 'ruhrgebiet',
  name: 'Ruhrdeutsch',
  region: 'Ruhrgebiet (Essen, Dortmund, Bochum, Duisburg)',
  bundesland: 'Nordrhein-Westfalen',
  flag: '⛏️',
  farbe: '#fb5607',
  gradient: ['#fb5607', '#ffbe0b'],
  beschreibung:
    'Das Ruhrdeutsche (auch „Pott-Sprache") entstand im Industrierevier durch das Zusammentreffen vieler Dialekte und der polnischen Einwanderer. Direkt, herzlich, schlagfertig — die Sprache der Kumpels.',
  sprecher: 'ca. 5 Mio.',
  fact: 'Im Ruhrgebiet sind Menschen „Kumpels" — egal ob im Bergwerk oder beim Fußball.',
  ausdruecke: [
    {
      id: 'r-001',
      ausdruck: 'Glück Auf!',
      hochdeutsch: 'Bergmannsgruß',
      bedeutung:
        'Traditioneller Bergmannsgruß. Wunsch, dass die Stollen halten und alle gesund heimkommen. Heute Identitätssymbol des Reviers.',
      kategorie: 'begruessung',
      schwierigkeit: 1,
    },
    {
      id: 'r-002',
      ausdruck: 'Kumpel',
      hochdeutsch: 'Freund / Bergmann',
      bedeutung:
        'Doppeldeutig: Bergmann unter Tage oder bester Freund. Im Ruhrgebiet ist beides eng verknüpft.',
      kategorie: 'menschen',
      schwierigkeit: 1,
    },
    {
      id: 'r-003',
      ausdruck: 'Pott',
      hochdeutsch: 'Ruhrgebiet',
      bedeutung:
        'Liebevolle Selbstbezeichnung der Region. „Im Pott geboren" ist Stolz und Heimatgefühl.',
      kategorie: 'orte',
      schwierigkeit: 1,
    },
    {
      id: 'r-004',
      ausdruck: 'Zeche',
      hochdeutsch: 'Bergwerk',
      bedeutung:
        'Steinkohlebergwerk. Die letzten Zechen schlossen 2018. Heute Industriedenkmäler wie Zollverein (UNESCO).',
      kategorie: 'arbeit',
      schwierigkeit: 1,
    },
    {
      id: 'r-005',
      ausdruck: 'Currywurst',
      hochdeutsch: 'Currywurst',
      bedeutung:
        'Klassiker am Imbiss: Bratwurst in Tomatensoße mit Currypulver. Im Ruhrgebiet Streit um den Ursprung mit Berlin.',
      kategorie: 'essen',
      schwierigkeit: 1,
    },
    {
      id: 'r-006',
      ausdruck: 'Pommes Schranke',
      hochdeutsch: 'Pommes mit Mayo & Ketchup',
      bedeutung:
        'Pommes mit roter UND weißer Soße — Streifen sehen aus wie eine Bahnschranke. Imbiss-Klassiker.',
      kategorie: 'essen',
      schwierigkeit: 2,
    },
    {
      id: 'r-007',
      ausdruck: 'datt',
      hochdeutsch: 'das',
      bedeutung:
        'Ruhrdeutsche Form von „das" — beeinflusst vom Niederfränkischen. „Dattse mir nich sehn!".',
      kategorie: 'alltag',
      schwierigkeit: 1,
    },
    {
      id: 'r-008',
      ausdruck: 'watt',
      hochdeutsch: 'was',
      bedeutung:
        'Wie auch berlinisch „wat", aber mit doppeltem „t". „Watt willze?" = „Was willst du?".',
      kategorie: 'alltag',
      schwierigkeit: 1,
    },
    {
      id: 'r-009',
      ausdruck: 'Bude',
      hochdeutsch: 'Kiosk / Trinkhalle',
      bedeutung:
        'Trinkhalle an der Ecke. Verkauft Bier, Zeitung, Süßigkeiten. Soziale Institution im Ruhrgebiet.',
      kategorie: 'orte',
      schwierigkeit: 1,
    },
    {
      id: 'r-010',
      ausdruck: 'Malocher',
      hochdeutsch: 'harter Arbeiter',
      bedeutung:
        'Jemand, der hart körperlich arbeitet. Ehrentitel im Pott. „Malochen" = schwer schuften.',
      kategorie: 'arbeit',
      schwierigkeit: 2,
    },
    {
      id: 'r-011',
      ausdruck: 'malochen',
      hochdeutsch: 'schwer arbeiten',
      bedeutung:
        'Vom Jiddischen „melocho" (Arbeit). Bedeutet körperlich hart schuften. „Ich war am Malochen!".',
      kategorie: 'arbeit',
      schwierigkeit: 2,
    },
    {
      id: 'r-012',
      ausdruck: 'Hömma!',
      hochdeutsch: 'Hör mal!',
      bedeutung:
        'Aufforderung zum Zuhören. „Hömma, datt geht so nich!" = „Hör mal, das geht so nicht!".',
      kategorie: 'alltag',
      schwierigkeit: 2,
    },
    {
      id: 'r-013',
      ausdruck: 'Tach',
      hochdeutsch: 'Hallo / Guten Tag',
      bedeutung: 'Kurz und knackig. Norddeutsch und im Ruhrgebiet verbreitet.',
      kategorie: 'begruessung',
      schwierigkeit: 1,
    },
    {
      id: 'r-014',
      ausdruck: 'Tschö',
      hochdeutsch: 'Tschüss',
      bedeutung: 'Ruhrgebiet-Abschied. Kurz, locker. „Tschö mit ö" auch häufig hörbar.',
      kategorie: 'begruessung',
      schwierigkeit: 1,
    },
    {
      id: 'r-015',
      ausdruck: 'tot lachen',
      hochdeutsch: 'sehr lachen',
      bedeutung:
        'Direkt-bildlich: „Ich hab mich tot gelacht!" = „Ich habe sehr gelacht!". Klassische Ruhrgebiet-Hyperbel.',
      kategorie: 'gefuehle',
      schwierigkeit: 1,
    },
    {
      id: 'r-016',
      ausdruck: 'Schwiegermutter',
      hochdeutsch: 'Schwiegermutter',
      bedeutung:
        'Im Ruhrgebiet oft ein Stehbier mit langem Hals. Schwierige Beziehung wird zur Trinkkulturmetapher.',
      kategorie: 'essen',
      schwierigkeit: 3,
    },
    {
      id: 'r-017',
      ausdruck: 'Schalker',
      hochdeutsch: 'FC Schalke 04 Fan',
      bedeutung:
        'Anhänger des Traditionsvereins aus Gelsenkirchen. „Knappen", blaue Vereinsfarbe, „Steigerlied" als Hymne.',
      kategorie: 'feiern',
      schwierigkeit: 1,
    },
    {
      id: 'r-018',
      ausdruck: 'Borussia',
      hochdeutsch: 'Borussia Dortmund',
      bedeutung:
        'BVB — Erzfeind von Schalke. „Heja BVB!" als Schlachtruf. Schwarz-gelb, „Echte Liebe".',
      kategorie: 'feiern',
      schwierigkeit: 1,
    },
    {
      id: 'r-019',
      ausdruck: 'Trinkhalle',
      hochdeutsch: 'Kiosk',
      bedeutung:
        'Im Pott die Bude. Sonntags geöffnet, oft seit Generationen in Familienhand. Treff der Nachbarschaft.',
      kategorie: 'orte',
      schwierigkeit: 1,
    },
    {
      id: 'r-020',
      ausdruck: 'Pinneken',
      hochdeutsch: 'Schnapsglas',
      bedeutung:
        'Kleines Schnapsglas. „A Pinneken Korn" zum Bier ist klassische Ruhrgebiets-Kombi.',
      kategorie: 'essen',
      schwierigkeit: 3,
    },
    {
      id: 'r-021',
      ausdruck: 'Spielomat',
      hochdeutsch: 'Spielautomat',
      bedeutung:
        'Geldspielautomat in Kneipen und Spielhallen. Klassische Freizeitbeschäftigung im Pott.',
      kategorie: 'alltag',
      schwierigkeit: 2,
    },
    {
      id: 'r-022',
      ausdruck: 'Pille',
      hochdeutsch: 'Fußball',
      bedeutung:
        'Spitzname für den Fußball. „Lass uns ne Pille kicken" = „Lass uns Fußball spielen".',
      kategorie: 'feiern',
      schwierigkeit: 2,
    },
    {
      id: 'r-023',
      ausdruck: 'Maloche',
      hochdeutsch: 'harte Arbeit',
      bedeutung: 'Die harte körperliche Arbeit. Ehrenwert, aber anstrengend. „Voll die Maloche!".',
      kategorie: 'arbeit',
      schwierigkeit: 2,
    },
    {
      id: 'r-024',
      ausdruck: 'Heisterkamp',
      hochdeutsch: 'verworrene Situation',
      bedeutung: 'Im Heisterkamp sein = ohne Plan oder Übersicht. Auch ein Ortsname im Ruhrgebiet.',
      kategorie: 'redensart',
      schwierigkeit: 3,
    },
    {
      id: 'r-025',
      ausdruck: 'Knappschaft',
      hochdeutsch: 'Bergmanns-Sozialkasse',
      bedeutung:
        'Älteste Sozialversicherung Deutschlands (seit 1260). Heute Krankenkasse für Bergleute und Eisenbahner.',
      kategorie: 'arbeit',
      schwierigkeit: 2,
    },
    {
      id: 'r-026',
      ausdruck: 'Steiger',
      hochdeutsch: 'Bergmannsvorgesetzter',
      bedeutung:
        'Leitender Bergmann. „Das Steigerlied" („Glück auf, der Steiger kommt") ist Hymne des Bergbaus.',
      kategorie: 'arbeit',
      schwierigkeit: 2,
    },
    {
      id: 'r-027',
      ausdruck: 'Pillemann',
      hochdeutsch: 'Penis (Kindersprache)',
      bedeutung:
        'Direktes, harmloses Wort für den Penis. Wird unter Kindern und in Kneipen verwendet.',
      kategorie: 'menschen',
      schwierigkeit: 3,
    },
    {
      id: 'r-028',
      ausdruck: 'Asi-Toaster',
      hochdeutsch: 'Solarium-Sonnenbank',
      bedeutung: 'Spöttisch-direkter Ruhrgebiet-Ausdruck. „Brauner als asi-getoastet."',
      kategorie: 'schimpf',
      schwierigkeit: 3,
    },
    {
      id: 'r-029',
      ausdruck: 'Pütt',
      hochdeutsch: 'Zeche / Bergwerk',
      bedeutung: 'Das Bergwerk, die Zeche. „Auf’m Pütt schaffen" = im Bergbau arbeiten.',
      kategorie: 'arbeit',
      schwierigkeit: 2,
    },
    {
      id: 'r-030',
      ausdruck: 'Kabuff',
      hochdeutsch: 'kleiner Raum',
      bedeutung: 'Eine winzige Kammer oder Abstellraum. „Datt enge Kabuff."',
      kategorie: 'orte',
      schwierigkeit: 2,
    },
    {
      id: 'r-031',
      ausdruck: 'Plörre',
      hochdeutsch: 'dünnes Gesöff',
      bedeutung: 'Ein dünnes, fades Getränk — meist abwertend für schlechten Kaffee.',
      kategorie: 'essen',
      schwierigkeit: 2,
    },
    {
      id: 'r-032',
      ausdruck: 'Bömskes',
      hochdeutsch: 'Bonbons',
      bedeutung: 'Bonbons, Süßigkeiten. Typische Ruhrgebiets-Verkleinerung.',
      kategorie: 'essen',
      schwierigkeit: 2,
    },
    {
      id: 'r-033',
      ausdruck: 'Mottek',
      hochdeutsch: 'Hammer',
      bedeutung: 'Ein Hammer (aus dem Polnischen „młotek") — Erbe der Bergbau-Migration.',
      kategorie: 'arbeit',
      schwierigkeit: 3,
    },
    {
      id: 'r-034',
      ausdruck: 'Schicht',
      hochdeutsch: 'Arbeitsschicht',
      bedeutung: 'Die Arbeitsschicht. „Schicht im Schacht" = Feierabend, Schluss.',
      kategorie: 'arbeit',
      schwierigkeit: 1,
    },
    {
      id: 'r-035',
      ausdruck: 'Buxe',
      hochdeutsch: 'Hose',
      bedeutung: 'Die Hose. „Treck dir die Buxe an!" = Zieh die Hose an!',
      kategorie: 'alltag',
      schwierigkeit: 1,
    },
  ],
};
export default ruhrgebiet;
