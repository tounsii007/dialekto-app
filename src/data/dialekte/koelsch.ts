import type { Dialekt } from '../types';

const koelsch: Dialekt = {
  id: 'koelsch',
  name: 'Kölsch',
  region: 'Köln & Umgebung (Rheinland)',
  bundesland: 'Nordrhein-Westfalen',
  flag: '🎭',
  farbe: '#ef476f',
  gradient: ['#ef476f', '#ff8fa3'],
  beschreibung:
    'Kölsch ist sowohl ein Dialekt als auch ein Bier — und die Lebensphilosophie der Kölner gleich dazu. Sprachlich gehört Kölsch zum Ripuarischen. Geprägt von Karneval, Dom und tief verwurzelter Gelassenheit.',
  sprecher: 'ca. 250.000 aktive Sprecher',
  fact: 'Das „Kölsche Grundgesetz" hat 11 Artikel, darunter „Et hätt noch immer jot jejange" — die Quintessenz rheinischer Gelassenheit.',
  ausdruecke: [
    {
      id: 'k-001',
      ausdruck: 'Tach',
      hochdeutsch: 'Hallo',
      bedeutung:
        'Kurzform von „Tag" als Begrüßung. Tonal absteigend gesprochen, locker und herzlich.',
      kategorie: 'begruessung',
      schwierigkeit: 1,
    },
    {
      id: 'k-002',
      ausdruck: 'Alaaf!',
      hochdeutsch: 'Karnevalsruf',
      bedeutung:
        'Traditioneller Karnevalsruf Kölns („Kölle Alaaf!"). Sinngemäß „Köln über alles". In Düsseldorf gilt „Helau".',
      kategorie: 'feiern',
      schwierigkeit: 1,
    },
    {
      id: 'k-003',
      ausdruck: 'Jeck',
      hochdeutsch: 'Verrückter / Karnevalist',
      bedeutung:
        'Im engeren Sinne ein Karnevalist, im weiteren ein „Verrückter". „Jeder Jeck es anders" ist Lebensprinzip.',
      beispiel: 'Jeder Jeck es anders.',
      beispiel_hd: 'Jeder Mensch ist anders.',
      kategorie: 'menschen',
      schwierigkeit: 2,
    },
    {
      id: 'k-004',
      ausdruck: 'Bützje',
      hochdeutsch: 'Küsschen',
      bedeutung:
        'Ein „Bützje" wird im Karneval reichlich verteilt — auf die Wange, ohne Hintergedanken. „Bützen" ist Volkssport.',
      kategorie: 'gefuehle',
      schwierigkeit: 2,
    },
    {
      id: 'k-005',
      ausdruck: 'Et hätt noch immer jot jejange',
      hochdeutsch: 'Es ist noch immer gut gegangen',
      bedeutung: 'Artikel 3 des Kölschen Grundgesetzes — die kölsche Gelassenheitsphilosophie.',
      kategorie: 'redensart',
      schwierigkeit: 2,
    },
    {
      id: 'k-006',
      ausdruck: 'Wat fott es, es fott',
      hochdeutsch: 'Was weg ist, ist weg',
      bedeutung:
        'Artikel 2 des Kölschen Grundgesetzes. Ratschlag zur Akzeptanz: Was verloren ist, kommt nicht wieder.',
      kategorie: 'redensart',
      schwierigkeit: 2,
    },
    {
      id: 'k-007',
      ausdruck: 'Halve Hahn',
      hochdeutsch: 'Roggenbrötchen mit Käse',
      bedeutung:
        'Achtung Falle! Kein halbes Hähnchen, sondern ein Roggenbrötchen mit Holländer Käse, Senf und Gewürzgurken.',
      kategorie: 'essen',
      schwierigkeit: 2,
    },
    {
      id: 'k-008',
      ausdruck: 'Kölsch',
      hochdeutsch: 'Kölner Bier / Dialekt',
      bedeutung:
        'Obergäriges Kölner Bier in der schmalen 0,2-L-Stange. Auch der Dialekt. „Kölsch is dat einzige Bier, dat man trinken un sprechen kann."',
      kategorie: 'essen',
      schwierigkeit: 1,
    },
    {
      id: 'k-009',
      ausdruck: 'Köbes',
      hochdeutsch: 'Bedienung im Brauhaus',
      bedeutung:
        'Der typische Kellner im Kölner Brauhaus — meist mürrisch-charmant, mit blauer Schürze und stets gefüllt mit frischem Kölsch.',
      kategorie: 'menschen',
      schwierigkeit: 2,
    },
    {
      id: 'k-010',
      ausdruck: 'Mädsche',
      hochdeutsch: 'Mädchen',
      bedeutung:
        'Kölsche Form von „Mädchen". Wird oft auch für junge Frauen verwendet — freundlich, niemals abwertend.',
      kategorie: 'menschen',
      schwierigkeit: 1,
    },
    {
      id: 'k-011',
      ausdruck: 'Pänz',
      hochdeutsch: 'Kinder',
      bedeutung: 'Liebevolle kölsche Bezeichnung für Kinder. „De Pänz sin am Spillen."',
      kategorie: 'menschen',
      schwierigkeit: 2,
    },
    {
      id: 'k-012',
      ausdruck: 'Drink doch eine met',
      hochdeutsch: 'Trink doch einen mit',
      bedeutung:
        'Titel eines Bläck-Fööss-Liedes und kölsche Lebensphilosophie: Niemand soll alleine bleiben — komm her, trink mit, gehör dazu.',
      kategorie: 'redensart',
      schwierigkeit: 2,
    },
    {
      id: 'k-013',
      ausdruck: 'Hennes',
      hochdeutsch: 'Geißbock (FC Köln)',
      bedeutung:
        'Lebendes Maskottchen des 1. FC Köln — ein Geißbock (aktuell Hennes IX.). Benannt nach Trainer Hennes Weisweiler.',
      kategorie: 'feiern',
      schwierigkeit: 2,
    },
    {
      id: 'k-014',
      ausdruck: 'Jung',
      hochdeutsch: 'Junge',
      bedeutung: 'Kölsche Form von „Junge", auch als Anrede unter Freunden.',
      kategorie: 'menschen',
      schwierigkeit: 1,
    },
    {
      id: 'k-015',
      ausdruck: 'op de Stroß',
      hochdeutsch: 'auf der Straße',
      bedeutung:
        'Klassische kölsche Aussprache. „Stroß" für „Straße" — typisches ripuarisches Lautmuster.',
      kategorie: 'orte',
      schwierigkeit: 2,
    },
    {
      id: 'k-016',
      ausdruck: 'Hück',
      hochdeutsch: 'Heute',
      bedeutung:
        'Kölsche Form für „heute". „Wat maach mer hück Ovend?" = „Was machen wir heute Abend?".',
      kategorie: 'zahlen',
      schwierigkeit: 2,
    },
    {
      id: 'k-017',
      ausdruck: 'Funken',
      hochdeutsch: 'Karnevalsgesellschaft',
      bedeutung:
        'Traditionelle Karnevalsuniform-Gesellschaft. „Rote Funken" sind die ältesten und bekanntesten Kölns.',
      kategorie: 'feiern',
      schwierigkeit: 2,
    },
    {
      id: 'k-018',
      ausdruck: 'Mer losse de Dom in Kölle',
      hochdeutsch: 'Wir lassen den Dom in Köln',
      bedeutung:
        'Klassiker der Bläck Fööss — Liebeserklärung an Köln und Spruch gegen alle, die Kölner Wahrzeichen anderswohin haben wollten.',
      kategorie: 'feiern',
      schwierigkeit: 3,
    },
    {
      id: 'k-019',
      ausdruck: 'Veedel',
      hochdeutsch: 'Stadtviertel',
      bedeutung:
        'Kölsch für „Viertel". Stadtteile mit eigener Identität: „Et Veedel" — eine Schicksalsgemeinschaft.',
      kategorie: 'orte',
      schwierigkeit: 2,
    },
    {
      id: 'k-020',
      ausdruck: 'Karneval',
      hochdeutsch: 'Karneval / Fastnacht',
      bedeutung:
        'Die fünfte Jahreszeit in Köln. Zwischen 11.11. und Aschermittwoch ist die Stadt im Ausnahmezustand.',
      kategorie: 'feiern',
      schwierigkeit: 1,
    },
    {
      id: 'k-021',
      ausdruck: 'Reibekuchen',
      hochdeutsch: 'Reibekuchen',
      bedeutung:
        'Geriebene Kartoffeln in Fett gebacken. In Köln klassisch mit Apfelmus oder Schwarzbrot.',
      kategorie: 'essen',
      schwierigkeit: 1,
    },
    {
      id: 'k-022',
      ausdruck: 'Himmel un Ääd',
      hochdeutsch: 'Himmel und Erde',
      bedeutung:
        'Klassisches kölsches Gericht: Kartoffelpüree mit Apfelmus und Blutwurst. Symbolisch „oben und unten".',
      kategorie: 'essen',
      schwierigkeit: 2,
    },
    {
      id: 'k-023',
      ausdruck: 'Sauerbroten',
      hochdeutsch: 'Sauerbraten',
      bedeutung:
        'Rheinischer Sauerbraten, klassisch mit Rosinen, Lebkuchen und Apfelkraut — typisch rheinländisch süßlich.',
      kategorie: 'essen',
      schwierigkeit: 1,
    },
    {
      id: 'k-024',
      ausdruck: 'Knubbel',
      hochdeutsch: 'Knoten / kleiner Bub',
      bedeutung: 'Doppeldeutig: ein Knoten/Klumpen, aber auch liebevoll für einen kleinen Jungen.',
      kategorie: 'menschen',
      schwierigkeit: 3,
    },
    {
      id: 'k-025',
      ausdruck: 'op kölsch',
      hochdeutsch: 'auf kölsche Art',
      bedeutung:
        '„Op kölsch jesäht" leitet eine kölsche Redewendung ein. Auch ein Lebensgefühl: locker, herzlich, mit Augenzwinkern.',
      kategorie: 'redensart',
      schwierigkeit: 2,
    },
    {
      id: 'k-026',
      ausdruck: 'Pittermännchen',
      hochdeutsch: 'Kölsch-Fass (10 L)',
      bedeutung:
        'Kleines Bierfass mit 10 Litern. Wird beim Geburtstag oder Junggesellenabschied angezapft.',
      kategorie: 'feiern',
      schwierigkeit: 3,
    },
    {
      id: 'k-027',
      ausdruck: 'Mer kenne uns!',
      hochdeutsch: 'Wir kennen uns!',
      bedeutung:
        'Kölsche Lebensphilosophie: Im Karneval und im Veedel sind alle Brüder und Schwestern.',
      kategorie: 'redensart',
      schwierigkeit: 2,
    },
    {
      id: 'k-028',
      ausdruck: 'Watt soll dä Quatsch?',
      hochdeutsch: 'Was soll der Quatsch?',
      bedeutung: 'Kölsche Ermahnung mit milder Genervtheit. Wird oft am Stammtisch ausgesprochen.',
      kategorie: 'gefuehle',
      schwierigkeit: 2,
    },
    {
      id: 'k-029',
      ausdruck: 'Stippeföttche',
      hochdeutsch: 'Kindertanz im Karneval',
      bedeutung:
        'Karnevalstanz, bei dem Paare gegeneinander Po an Po stoßen — humorvoll, harmlos, Klassiker des Sitzungskarnevals.',
      kategorie: 'feiern',
      schwierigkeit: 3,
    },
    {
      id: 'k-030',
      ausdruck: 'Stänker',
      hochdeutsch: 'Streithahn',
      bedeutung:
        'Jemand, der ständig Streit sucht oder unzufrieden ist. „Du Stänker!" ist eine milde Ermahnung.',
      kategorie: 'schimpf',
      schwierigkeit: 2,
    },
    {
      id: 'k-031',
      ausdruck: 'Klüngel',
      hochdeutsch: 'Kungelei',
      bedeutung:
        'Der berühmte „kölsche Klüngel" — Vetternwirtschaft und Beziehungsgeflecht. „Man kennt sich, man hilft sich."',
      kategorie: 'arbeit',
      schwierigkeit: 2,
    },
    {
      id: 'k-032',
      ausdruck: 'Fott',
      hochdeutsch: 'Hintern',
      bedeutung: 'Der Po, das Hinterteil. Auch in vielen Redensarten zu hören.',
      kategorie: 'alltag',
      schwierigkeit: 2,
    },
    {
      id: 'k-033',
      ausdruck: 'Lappes',
      hochdeutsch: 'Tölpel',
      bedeutung: 'Ein ungeschickter oder einfältiger Mensch. Milder Tadel.',
      kategorie: 'schimpf',
      schwierigkeit: 2,
    },
    {
      id: 'k-034',
      ausdruck: 'Kappes',
      hochdeutsch: 'Weißkohl / Unsinn',
      bedeutung: 'Wörtlich Weißkohl. Übertragen: „Red kei Kappes!" = Red keinen Unsinn!',
      kategorie: 'essen',
      schwierigkeit: 2,
    },
    {
      id: 'k-035',
      ausdruck: 'Kabänes',
      hochdeutsch: 'großer Brocken',
      bedeutung: 'Ein besonders großes Exemplar — ein stattlicher Kerl oder ein dicker Klumpen.',
      kategorie: 'alltag',
      schwierigkeit: 3,
    },
    {
      id: 'k-036',
      ausdruck: 'Strüßjer',
      hochdeutsch: 'Sträußchen',
      bedeutung:
        'Kleine Blumensträuße — im Karneval von den Wagen geworfenes „Kamelle un Strüßjer".',
      kategorie: 'natur',
      schwierigkeit: 2,
    },
    {
      id: 'k-037',
      ausdruck: 'Dröppche',
      hochdeutsch: 'Schnäpschen',
      bedeutung: 'Ein kleines Gläschen Schnaps („Tröpfchen"). Gehört zum geselligen Abend dazu.',
      kategorie: 'essen',
      schwierigkeit: 2,
    },
    {
      id: 'k-038',
      ausdruck: 'Schmackes',
      hochdeutsch: 'Schwung / Wucht',
      bedeutung: 'Mit Kraft und Elan. „Met Schmackes" = mit ordentlich Schwung.',
      kategorie: 'alltag',
      schwierigkeit: 2,
    },
    {
      id: 'k-039',
      ausdruck: 'Knöllchen',
      hochdeutsch: 'Strafzettel',
      bedeutung: 'Ein Strafzettel fürs Falschparken. Rheinische Verkleinerung.',
      kategorie: 'alltag',
      schwierigkeit: 2,
    },
    {
      id: 'k-040',
      ausdruck: 'Fisternöllche',
      hochdeutsch: 'heimliche Liebelei',
      bedeutung: 'Eine kleine, heimliche Liebschaft oder Techtelmechtel.',
      kategorie: 'gefuehle',
      schwierigkeit: 3,
    },
  ],
};
export default koelsch;
