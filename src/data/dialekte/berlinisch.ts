import type { Dialekt } from '../types';

const berlinisch: Dialekt = {
  id: 'berlinisch',
  name: 'Berlinisch',
  region: 'Berlin & Brandenburg',
  bundesland: 'Berlin',
  flag: '🐻',
  farbe: '#f4a261',
  gradient: ['#f4a261', '#e76f51'],
  beschreibung:
    'Berlinisch ist die Stadtmundart der deutschen Hauptstadt. Bekannt für die „Berliner Schnauze" — direkt, frech, schlagfertig. Typisch sind „ick" für „ich", „wat" für „was", „jut" für „gut" und das harte „j" statt „g".',
  sprecher: 'ca. 3 Mio.',
  fact: 'Berliner verwenden den Dativ statt des Akkusativs: „Ick liebe dir" statt „Ich liebe dich".',
  ausdruecke: [
    {
      id: 'b-001',
      ausdruck: 'Icke',
      hochdeutsch: 'Ich',
      bedeutung:
        'Längere, betonte Form von „ick". „Icke, dette, kieke mal" gilt als Inbegriff des Berlinerischen.',
      beispiel: 'Icke bin Berliner, ditt ick dir saare!',
      beispiel_hd: 'Ich bin Berliner, das sage ich dir!',
      kategorie: 'menschen',
      schwierigkeit: 1,
    },
    {
      id: 'b-002',
      ausdruck: 'Knorke',
      hochdeutsch: 'Toll / super',
      bedeutung:
        'Klassisch berlinerisches Wort für „großartig". Schon Mitte des 20. Jahrhunderts populär, heute charmant-altmodisch.',
      beispiel: 'Ditt is ja knorke!',
      beispiel_hd: 'Das ist ja großartig!',
      kategorie: 'gefuehle',
      schwierigkeit: 2,
    },
    {
      id: 'b-003',
      ausdruck: 'Schrippe',
      hochdeutsch: 'Brötchen',
      bedeutung:
        'Das typische Berliner Weizenbrötchen — länglich, knusprig, mit charakteristischem Einschnitt.',
      beispiel: 'Sechs Schrippen, bitte!',
      beispiel_hd: 'Sechs Brötchen, bitte!',
      kategorie: 'essen',
      schwierigkeit: 1,
    },
    {
      id: 'b-004',
      ausdruck: 'Pfannkuchen',
      hochdeutsch: 'Berliner / Krapfen',
      bedeutung:
        'Achtung Verwechslungsgefahr! In Berlin ist ein Pfannkuchen das, was sonst „Berliner" heißt — ein süßes Hefegebäck mit Marmeladenfüllung.',
      kategorie: 'essen',
      schwierigkeit: 2,
    },
    {
      id: 'b-005',
      ausdruck: 'Bulette',
      hochdeutsch: 'Frikadelle',
      bedeutung:
        'Berlinerisch für gebratene Hackfleischmasse. Stammt vom französischen „boulette" („Kügelchen"). Klassiker am Imbiss.',
      kategorie: 'essen',
      schwierigkeit: 1,
    },
    {
      id: 'b-006',
      ausdruck: 'Janz',
      hochdeutsch: 'Ganz',
      bedeutung:
        'Der berlinerische Tausch von „g" gegen „j" ist legendär. „Janz" für „ganz", „jut" für „gut", „Jurke" für „Gurke".',
      beispiel: 'Det is mir janz ejal.',
      beispiel_hd: 'Das ist mir ganz egal.',
      kategorie: 'alltag',
      schwierigkeit: 1,
    },
    {
      id: 'b-007',
      ausdruck: 'Mensch Meier!',
      hochdeutsch: 'Mein Gott!',
      bedeutung:
        'Ausruf der Überraschung. „Meier" steht für „irgendjemand" — ein weit verbreiteter Familienname.',
      kategorie: 'gefuehle',
      schwierigkeit: 1,
    },
    {
      id: 'b-008',
      ausdruck: 'Ick liebe dir',
      hochdeutsch: 'Ich liebe dich',
      bedeutung:
        'Berliner verwenden den Dativ. Klassiker: „Ick liebe dir, ick liebe dich, wie\'t richtig is, dit weeß ick nich."',
      kategorie: 'redensart',
      schwierigkeit: 2,
    },
    {
      id: 'b-009',
      ausdruck: 'Det / Ditt',
      hochdeutsch: 'Das',
      bedeutung:
        'Berlinerische Form von „das". Oft mit „icke" und „kieke" zur Trias „icke, dette, kieke mal" kombiniert.',
      beispiel: 'Det jeht so nich!',
      beispiel_hd: 'Das geht so nicht!',
      kategorie: 'alltag',
      schwierigkeit: 1,
    },
    {
      id: 'b-010',
      ausdruck: 'Kiez',
      hochdeutsch: 'Stadtviertel',
      bedeutung:
        'Der eigene Wohnbezirk mit allem, was dazugehört — Kneipe, Späti, Bäcker. In Berlin identitätsstiftend.',
      kategorie: 'orte',
      schwierigkeit: 1,
    },
    {
      id: 'b-011',
      ausdruck: 'Späti',
      hochdeutsch: 'Spätkauf',
      bedeutung:
        'Ein Kiosk, der auch abends und nachts geöffnet hat. Berliner Institution für vergessene Einkäufe.',
      beispiel: 'Ick jeh ma kurz zum Späti.',
      beispiel_hd: 'Ich gehe mal kurz zum Spätkauf.',
      kategorie: 'orte',
      schwierigkeit: 1,
    },
    {
      id: 'b-012',
      ausdruck: 'Atze',
      hochdeutsch: 'Kumpel',
      bedeutung:
        'Berlinerische Anrede unter Freunden oder Geschwistern. Stammt aus dem Rotwelschen.',
      beispiel: 'Hey Atze, wat machste?',
      beispiel_hd: 'Hey Kumpel, was machst du?',
      kategorie: 'menschen',
      schwierigkeit: 2,
    },
    {
      id: 'b-013',
      ausdruck: 'Pulle',
      hochdeutsch: 'Flasche',
      bedeutung:
        'Berlinerisch für eine Flasche, vor allem Bier oder Schnaps. „Volle Pulle" heißt „mit voller Kraft".',
      kategorie: 'essen',
      schwierigkeit: 2,
    },
    {
      id: 'b-014',
      ausdruck: 'Schnauze halten!',
      hochdeutsch: 'Sei still!',
      bedeutung:
        'Die „Berliner Schnauze" ist legendär. „Schnauze!" alleine reicht als Aufforderung.',
      kategorie: 'gefuehle',
      schwierigkeit: 1,
    },
    {
      id: 'b-015',
      ausdruck: 'kieken',
      hochdeutsch: 'gucken',
      bedeutung:
        'Norddeutsch-berlinerisch für „schauen". Aus dem Niederdeutschen ins Berlinerische gewandert.',
      beispiel: 'Kiek ma einer an!',
      beispiel_hd: 'Schau einer an!',
      kategorie: 'alltag',
      schwierigkeit: 1,
    },
    {
      id: 'b-016',
      ausdruck: 'Bockwurst',
      hochdeutsch: 'Bockwurst',
      bedeutung:
        'Klassiker am Berliner Imbiss: heiße Brühwurst, scharfer Senf, knusprige Schrippe — einfach, günstig, perfekt.',
      kategorie: 'essen',
      schwierigkeit: 1,
    },
    {
      id: 'b-017',
      ausdruck: 'Berliner Luft',
      hochdeutsch: 'Pfefferminzschnaps',
      bedeutung:
        'Pfefferminzgrüner Schnaps — und gleichzeitig ein Operettenschlager. Symbol berlinerischer Lebensart.',
      kategorie: 'essen',
      schwierigkeit: 2,
    },
    {
      id: 'b-018',
      ausdruck: 'wat',
      hochdeutsch: 'was',
      bedeutung:
        'Berlinerisches „was". Ohne das „s" am Ende, charakteristisches Lautmerkmal der Berliner Schnauze.',
      beispiel: 'Wat willste denn?',
      beispiel_hd: 'Was willst du denn?',
      kategorie: 'alltag',
      schwierigkeit: 1,
    },
    {
      id: 'b-019',
      ausdruck: 'na klar doch',
      hochdeutsch: 'selbstverständlich',
      bedeutung: 'Bestätigung mit berlinerischer Lakonik. Wird trocken-gelassen ausgesprochen.',
      kategorie: 'redensart',
      schwierigkeit: 1,
    },
    {
      id: 'b-020',
      ausdruck: 'Molle',
      hochdeutsch: 'Bier vom Fass',
      bedeutung: 'Berlinerisches Wort für ein Glas Bier, meist vom Fass. „Eine Molle, bitte!".',
      kategorie: 'essen',
      schwierigkeit: 2,
    },
    {
      id: 'b-021',
      ausdruck: 'Korn',
      hochdeutsch: 'Klarer Schnaps',
      bedeutung:
        'Klassische Berliner Begleitung zum Bier. „Molle und Korn" ist die Berliner Variante zum Bier mit Verdauungsschnaps.',
      kategorie: 'essen',
      schwierigkeit: 1,
    },
    {
      id: 'b-022',
      ausdruck: 'jut',
      hochdeutsch: 'gut',
      bedeutung: 'Berlinerisches „gut". Das „g" zu „j" ist eines der markantesten Merkmale.',
      beispiel: 'Det is ja jut!',
      beispiel_hd: 'Das ist ja gut!',
      kategorie: 'alltag',
      schwierigkeit: 1,
    },
    {
      id: 'b-023',
      ausdruck: 'Plinse',
      hochdeutsch: 'Pfannkuchen / Eierkuchen',
      bedeutung:
        'Ostdeutsch-berlinerisches Wort für einen dünnen Pfannkuchen aus Mehl, Milch, Ei. Anders als der süße „Pfannkuchen".',
      kategorie: 'essen',
      schwierigkeit: 2,
    },
    {
      id: 'b-024',
      ausdruck: 'Otze',
      hochdeutsch: 'liebe Frau / Kumpeline',
      bedeutung: 'Weibliche Form von „Atze". Berliner Slang unter Frauen für eine Freundin.',
      kategorie: 'menschen',
      schwierigkeit: 3,
    },
    {
      id: 'b-025',
      ausdruck: 'Pfeife',
      hochdeutsch: 'Versager',
      bedeutung:
        'Spöttische Berliner Bezeichnung für einen Trottel oder Versager. „Du Pfeife!" ist eine milde Beleidigung.',
      kategorie: 'schimpf',
      schwierigkeit: 2,
    },
    {
      id: 'b-026',
      ausdruck: 'Kotzbrocken',
      hochdeutsch: 'unsympathischer Mensch',
      bedeutung:
        'Drastisch-berlinerisches Schimpfwort für jemanden, der einem auf die Nerven geht.',
      kategorie: 'schimpf',
      schwierigkeit: 2,
    },
    {
      id: 'b-027',
      ausdruck: 'Bredouille',
      hochdeutsch: 'Schwierigkeiten',
      bedeutung:
        'Vom Französischen entlehnt, in Berlin populär: „in der Bredouille sein" = in der Klemme stecken.',
      kategorie: 'gefuehle',
      schwierigkeit: 3,
    },
    {
      id: 'b-028',
      ausdruck: 'jenuch',
      hochdeutsch: 'genug',
      bedeutung:
        'Berlinerisches „genug" — wieder das „j" statt „g". „Jenuch is jenuch!" als typische Ermahnung.',
      kategorie: 'alltag',
      schwierigkeit: 2,
    },
    {
      id: 'b-029',
      ausdruck: 'rumeiern',
      hochdeutsch: 'sich zieren',
      bedeutung:
        'Klassisches Berliner Wort: keine klare Entscheidung treffen, lange überlegen. „Eier nich rum!".',
      kategorie: 'alltag',
      schwierigkeit: 2,
    },
    {
      id: 'b-030',
      ausdruck: 'pennen',
      hochdeutsch: 'schlafen',
      bedeutung:
        'Berliner Slang für schlafen, aber auch obdachlos sein. „Penne mal kurz" = ein Nickerchen machen.',
      kategorie: 'alltag',
      schwierigkeit: 1,
    },
    {
      id: 'b-031',
      ausdruck: 'Stulle',
      hochdeutsch: 'belegtes Brot',
      bedeutung:
        'Norddeutsch-berlinerisches Wort für eine Brotscheibe mit Belag. „Ne Stulle mit Wurscht."',
      kategorie: 'essen',
      schwierigkeit: 1,
    },
    {
      id: 'b-032',
      ausdruck: 'Hauptstadt',
      hochdeutsch: 'Berlin',
      bedeutung:
        'Wenn Berliner von „der Hauptstadt" sprechen, meinen sie sich selbst — egal wer zuhört.',
      kategorie: 'orte',
      schwierigkeit: 1,
    },
    {
      id: 'b-033',
      ausdruck: 'Hertha BSC',
      hochdeutsch: 'Berliner Fußballclub',
      bedeutung: 'Traditionsverein der Hauptstadt. „Hertha-Schal" gehört zum Berliner Stadtbild.',
      kategorie: 'feiern',
      schwierigkeit: 1,
    },
    {
      id: 'b-034',
      ausdruck: 'Trolleybus',
      hochdeutsch: 'Oberleitungsbus',
      bedeutung:
        'In Berlin fast ausgestorben, aber das Wort wird gelegentlich noch verwendet für historische Verkehrsmittel.',
      kategorie: 'orte',
      schwierigkeit: 3,
    },
    {
      id: 'b-035',
      ausdruck: 'Trabi',
      hochdeutsch: 'Trabant (DDR-Auto)',
      bedeutung:
        'Kultauto der ehemaligen DDR. In Ostberlin oft noch zu sehen — als Symbol oder echt fahrbar.',
      kategorie: 'orte',
      schwierigkeit: 1,
    },
  ],
};
export default berlinisch;
