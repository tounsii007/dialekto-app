import type { Dialekt } from '../types';

const plattdeutsch: Dialekt = {
  id: 'plattdeutsch',
  name: 'Plattdeutsch',
  region: 'Norddeutschland (Niedersachsen, Schleswig-Holstein, Mecklenburg-Vorpommern)',
  bundesland: 'Niedersachsen',
  flag: '⚓',
  farbe: '#1d3557',
  gradient: ['#1d3557', '#457b9d'],
  beschreibung:
    'Plattdeutsch (Niederdeutsch) ist die historische Sprache Norddeutschlands. Sie hat eigene Grammatik und Wortschatz, ist mit Niederländisch und Englisch näher verwandt als mit Hochdeutsch. Offiziell als Regionalsprache anerkannt.',
  sprecher: 'ca. 2,6 Mio.',
  fact: 'Plattdeutsch ist als Regionalsprache durch die EU-Sprachencharta geschützt — Hochdeutsch hat diesen Status nicht.',
  ausdruecke: [
    {
      id: 'p-001',
      ausdruck: 'Moin',
      hochdeutsch: 'Hallo (zu jeder Tageszeit)',
      bedeutung:
        'Norddeutscher Universalgruß — morgens, mittags, abends, nachts. Stammt von „mooi" (= „schön"), nicht von „Morgen".',
      kategorie: 'begruessung',
      schwierigkeit: 1,
    },
    {
      id: 'p-002',
      ausdruck: 'Schietwedder',
      hochdeutsch: 'Mistwetter',
      bedeutung:
        'Wörtlich „Scheißwetter". Sachliche, ehrliche Beschreibung von Regen, Wind und grauem Himmel.',
      beispiel: "Wat'n Schietwedder hüüt!",
      beispiel_hd: 'Was für ein Mistwetter heute!',
      kategorie: 'natur',
      schwierigkeit: 1,
    },
    {
      id: 'p-003',
      ausdruck: 'Klönschnack',
      hochdeutsch: 'Plauderei',
      bedeutung:
        'Eine gemütliche, lockere Unterhaltung — beim Bäcker, am Gartenzaun, im Kaffeeklatsch. Wichtiger Bestandteil norddeutscher Geselligkeit.',
      kategorie: 'alltag',
      schwierigkeit: 2,
    },
    {
      id: 'p-004',
      ausdruck: 'Lütt',
      hochdeutsch: 'Klein',
      bedeutung:
        'Plattdeutsches „klein". Auch im Hamburger Hafenarbeitergetränk „Lütt un Lütt" (Bier + Korn). Verwandt mit englisch „little".',
      beispiel: 'Een lütt Beer, bitte!',
      beispiel_hd: 'Ein kleines Bier, bitte!',
      kategorie: 'alltag',
      schwierigkeit: 1,
    },
    {
      id: 'p-005',
      ausdruck: 'Deern',
      hochdeutsch: 'Mädchen',
      bedeutung:
        'Plattdeutsch für ein junges Mädchen oder eine junge Frau. „Lütte Deern" = „kleines Mädchen". Wird liebevoll verwendet.',
      kategorie: 'menschen',
      schwierigkeit: 1,
    },
    {
      id: 'p-006',
      ausdruck: 'Jung',
      hochdeutsch: 'Junge',
      bedeutung: 'Plattdeutsch für „Junge", parallel zum „Deern". „Lütte Jung" = „kleiner Junge".',
      kategorie: 'menschen',
      schwierigkeit: 1,
    },
    {
      id: 'p-007',
      ausdruck: 'Plietsch',
      hochdeutsch: 'Schlau / pfiffig',
      bedeutung:
        'Beschreibung für eine clevere, gewitzte Person. Kein Genie, aber jemand, der Lebenslagen klug meistert.',
      kategorie: 'menschen',
      schwierigkeit: 2,
    },
    {
      id: 'p-008',
      ausdruck: 'Tschüss',
      hochdeutsch: 'Tschüss',
      bedeutung:
        'Stammt aus dem Norddeutschen, vom spanischen „adiós" über das Plattdeutsche „atschüs".',
      kategorie: 'begruessung',
      schwierigkeit: 1,
    },
    {
      id: 'p-009',
      ausdruck: 'Fischbrötchen',
      hochdeutsch: 'Fischbrötchen',
      bedeutung:
        'Norddeutsche Spezialität: frisches Brötchen mit Bismarck-, Brat- oder Räucherfisch, Zwiebeln und Remoulade. Pflicht im Hafen.',
      kategorie: 'essen',
      schwierigkeit: 1,
    },
    {
      id: 'p-010',
      ausdruck: 'Snack',
      hochdeutsch: 'Gespräch',
      bedeutung:
        'Im Plattdeutschen kein Essens-Snack, sondern eine Unterhaltung. „En lütten Snack" = ein kurzes Gespräch.',
      kategorie: 'alltag',
      schwierigkeit: 2,
    },
    {
      id: 'p-011',
      ausdruck: 'Kööken',
      hochdeutsch: 'Küche',
      bedeutung: 'Plattdeutsches „Küche". Vergleichbar mit englisch „kitchen", dänisch „køkken".',
      kategorie: 'orte',
      schwierigkeit: 2,
    },
    {
      id: 'p-012',
      ausdruck: 'Hus',
      hochdeutsch: 'Haus',
      bedeutung:
        'Plattdeutsches „Haus" — fast wie englisch „house" ausgesprochen. „Rin in\'t Hus!" = „Rein ins Haus!".',
      kategorie: 'orte',
      schwierigkeit: 2,
    },
    {
      id: 'p-013',
      ausdruck: 'Buddel',
      hochdeutsch: 'Flasche',
      bedeutung:
        'Norddeutsch für eine Flasche. „Buddelschiff" — Schiff in der Flasche, traditionelles Seemannskunsthandwerk.',
      kategorie: 'essen',
      schwierigkeit: 2,
    },
    {
      id: 'p-014',
      ausdruck: 'Sünn',
      hochdeutsch: 'Sonne',
      bedeutung:
        'Plattdeutsches „Sonne" — wenn sie denn mal scheint. „Wenn de Sünn lacht, lacht ok de Norden."',
      kategorie: 'natur',
      schwierigkeit: 2,
    },
    {
      id: 'p-015',
      ausdruck: 'Pütt',
      hochdeutsch: 'Eimer / Bergwerk',
      bedeutung:
        'Norddeutsch für einen Eimer oder ein Loch. Im Ruhrgebiet bezeichnet „Pütt" auch eine Zeche.',
      kategorie: 'alltag',
      schwierigkeit: 2,
    },
    {
      id: 'p-016',
      ausdruck: 'Hummel Hummel — Mors Mors',
      hochdeutsch: 'Hamburger Gruß-Antwort',
      bedeutung:
        'Hamburger Stadtruf. Spielt auf den Wasserträger Hummel an, von Kindern verspottet; Antwort: „Mors!" (Hintern).',
      kategorie: 'redensart',
      schwierigkeit: 3,
    },
    {
      id: 'p-017',
      ausdruck: 'Tüddelkram',
      hochdeutsch: 'Kleinkram',
      bedeutung:
        'Unnötiger Kleinkram, Krimskrams. „Bring dien Tüddelkram weg!" = „Räum deinen Kram weg!".',
      kategorie: 'alltag',
      schwierigkeit: 3,
    },
    {
      id: 'p-018',
      ausdruck: 'Kröger',
      hochdeutsch: 'Gastwirt',
      bedeutung:
        'Plattdeutsch für den Wirt einer Gaststätte („Krog"). Auch ein häufiger Familienname im Norden.',
      kategorie: 'menschen',
      schwierigkeit: 3,
    },
    {
      id: 'p-019',
      ausdruck: 'Köm',
      hochdeutsch: 'Kümmelschnaps',
      bedeutung:
        'Klarer Kümmel-Schnaps, klassischer norddeutscher Verdauungsschnaps. Zur Fischmahlzeit Pflicht.',
      kategorie: 'essen',
      schwierigkeit: 2,
    },
    {
      id: 'p-020',
      ausdruck: 'Pannfisch',
      hochdeutsch: 'Pfannenfisch',
      bedeutung:
        'Norddeutsche Spezialität: gebratene Fischreste mit Bratkartoffeln, Senfsoße und Gewürzgurken. Klassisches Hafenarbeitergericht.',
      kategorie: 'essen',
      schwierigkeit: 2,
    },
    {
      id: 'p-021',
      ausdruck: 'Labskaus',
      hochdeutsch: 'Seemannsgericht',
      bedeutung:
        'Traditionelles Seemannsgericht aus Pökelfleisch, Kartoffeln, Rote Bete und Heringen, gekrönt mit Spiegelei. Polarisiert.',
      kategorie: 'essen',
      schwierigkeit: 2,
    },
    {
      id: 'p-022',
      ausdruck: 'op Platt',
      hochdeutsch: 'auf Plattdeutsch',
      bedeutung:
        '„Op Platt snacken" = Plattdeutsch sprechen. Wird vor allem in ländlichen Gegenden noch alltäglich gesprochen.',
      kategorie: 'redensart',
      schwierigkeit: 2,
    },
    {
      id: 'p-023',
      ausdruck: 'Heimatfilm',
      hochdeutsch: 'Heimatfilm',
      bedeutung:
        'Filmgenre der Nachkriegszeit mit ländlichen Idyllen, oft im norddeutschen Raum gedreht. Klischee aber kultig.',
      kategorie: 'feiern',
      schwierigkeit: 2,
    },
    {
      id: 'p-024',
      ausdruck: 'Reeperbahn',
      hochdeutsch: 'Hamburger Vergnügungsmeile',
      bedeutung:
        'Berühmte Hamburger Straße auf St. Pauli, früher für Hanf-Seile (Reep) bekannt. Heute Touristenmagnet.',
      kategorie: 'orte',
      schwierigkeit: 1,
    },
    {
      id: 'p-025',
      ausdruck: 'Watt',
      hochdeutsch: 'Watt (Meeresboden)',
      bedeutung:
        'Trockenfallender Meeresboden zwischen Festland und Inseln, UNESCO-Welterbe. „Wattwandern" beliebt im Sommer.',
      kategorie: 'natur',
      schwierigkeit: 1,
    },
    {
      id: 'p-026',
      ausdruck: 'Strandkorb',
      hochdeutsch: 'Strandkorb',
      bedeutung:
        'Erfindung der Nord- und Ostseeküste: ein überdachter, gepolsterter Korb zum Schutz vor Wind am Strand.',
      kategorie: 'natur',
      schwierigkeit: 1,
    },
    {
      id: 'p-027',
      ausdruck: 'Deich',
      hochdeutsch: 'Deich (Hochwasserschutz)',
      bedeutung:
        'Wall an Küsten zum Schutz vor Hochwasser. „Wer nicht will deichen, der muss weichen."',
      kategorie: 'natur',
      schwierigkeit: 1,
    },
    {
      id: 'p-028',
      ausdruck: 'Klabautermann',
      hochdeutsch: 'Schiffsgeist',
      bedeutung:
        'Norddeutscher Schiffsgeist, der bei Sturm hilft oder Unglück ankündigt. Folkloristisches Wesen.',
      kategorie: 'feiern',
      schwierigkeit: 3,
    },
    {
      id: 'p-029',
      ausdruck: 'Krabbenpulen',
      hochdeutsch: 'Krabben entschalen',
      bedeutung:
        'Mühsame Arbeit, Krabbenfleisch aus den Schalen zu lösen. Klassische Familienbeschäftigung an der Küste.',
      kategorie: 'arbeit',
      schwierigkeit: 2,
    },
    {
      id: 'p-030',
      ausdruck: 'Sturmflut',
      hochdeutsch: 'Sturmflut',
      bedeutung:
        'Außergewöhnlich hohe Tidewelle bei Sturm. „Die große Flut" von 1962 prägt die Hamburger Geschichte.',
      kategorie: 'natur',
      schwierigkeit: 1,
    },
    {
      id: 'p-031',
      ausdruck: 'Plattmaker',
      hochdeutsch: 'Plattdeutsch-Sprecher',
      bedeutung:
        'Jemand, der Plattdeutsch spricht und pflegt. „Plattdeutsch-Werkstatt" zur Erhaltung der Sprache.',
      kategorie: 'menschen',
      schwierigkeit: 3,
    },
    {
      id: 'p-032',
      ausdruck: 'Ostfriesen-Tee',
      hochdeutsch: 'Ostfriesischer Tee',
      bedeutung:
        'Schwarzer Mischtee, stark und intensiv. Zur Teezeremonie mit Kluntje (Kandiszucker) und Sahne.',
      kategorie: 'essen',
      schwierigkeit: 1,
    },
    {
      id: 'p-033',
      ausdruck: 'Snut',
      hochdeutsch: 'Schnauze / Mund',
      bedeutung: 'Der Mund, die Schnauze. „Holl de Snut!" = Halt den Mund!',
      kategorie: 'alltag',
      schwierigkeit: 1,
    },
    {
      id: 'p-034',
      ausdruck: 'Buer',
      hochdeutsch: 'Bauer',
      bedeutung: 'Der Bauer, Landwirt — prägend für die norddeutsche Landschaft.',
      kategorie: 'menschen',
      schwierigkeit: 1,
    },
    {
      id: 'p-035',
      ausdruck: 'Wief',
      hochdeutsch: 'Frau',
      bedeutung: 'Die Frau, das Weib. „Mien Wief" = meine Frau.',
      kategorie: 'menschen',
      schwierigkeit: 2,
    },
    {
      id: 'p-036',
      ausdruck: 'klönen',
      hochdeutsch: 'gemütlich plaudern',
      bedeutung: 'Sich in Ruhe und gemütlich unterhalten — der „Klönschnack".',
      kategorie: 'alltag',
      schwierigkeit: 1,
    },
    {
      id: 'p-037',
      ausdruck: 'dröög',
      hochdeutsch: 'trocken',
      bedeutung: 'Trocken — vom Wetter wie auch vom Humor („dröger Humor").',
      kategorie: 'natur',
      schwierigkeit: 2,
    },
    {
      id: 'p-038',
      ausdruck: 'Köpp',
      hochdeutsch: 'Kopf',
      bedeutung: 'Der Kopf. „En dicken Köpp hebben" = stur sein.',
      kategorie: 'alltag',
      schwierigkeit: 1,
    },
  ],
};
export default plattdeutsch;
