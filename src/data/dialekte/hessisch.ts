import type { Dialekt } from '../types';

const hessisch: Dialekt = {
  id: 'hessisch',
  name: 'Hessisch',
  region: 'Hessen (Frankfurt, Wiesbaden, Darmstadt)',
  bundesland: 'Hessen',
  flag: '🦁',
  farbe: '#e63946',
  gradient: ['#e63946', '#f77f00'],
  beschreibung:
    'Hessisch wird in weiten Teilen des Bundeslandes Hessen gesprochen. Bekannt ist vor allem das Frankfurter Stadtmundart („Frankfurterisch") sowie das Mittelhessische rund um Gießen und Marburg. Charakteristisch sind das gerollte „R", weiche Konsonanten und der herzlich-rustikale Tonfall.',
  sprecher: 'ca. 4 Mio.',
  fact: 'Das Wort „Babbelwasser" für Apfelwein zeigt: Hessen redet gern und gerne übers Trinken.',
  ausdruecke: [
    {
      id: 'h-001',
      ausdruck: 'Ei guude!',
      hochdeutsch: "Hallo! / Wie geht's?",
      bedeutung:
        'Die berühmteste hessische Begrüßung. „Guude" kommt von „guten Tag", das „Ei" ist eine charakteristische Verstärkungspartikel. Wird zu jeder Tageszeit verwendet.',
      beispiel: 'Ei guude, wie?',
      beispiel_hd: "Hallo, wie geht's?",
      kategorie: 'begruessung',
      schwierigkeit: 1,
    },
    {
      id: 'h-002',
      ausdruck: 'Bembel',
      hochdeutsch: 'Apfelweinkrug',
      bedeutung:
        'Der ikonische blau-graue Steinzeugkrug für Frankfurter Apfelwein (Ebbelwoi). Symbol hessischer Trinkkultur, traditionell mit Salzgebäck und Handkäs.',
      beispiel: 'Bring emol en Bembel mit fünf Schoppe!',
      beispiel_hd: 'Bring mal einen Bembel mit fünf Gläsern!',
      kategorie: 'essen',
      schwierigkeit: 2,
    },
    {
      id: 'h-003',
      ausdruck: 'Babbel net!',
      hochdeutsch: 'Rede keinen Unsinn!',
      bedeutung:
        '„Babbeln" heißt im Hessischen reden oder plappern. „Babbel net" ist die freundlich-direkte Aufforderung, Unsinn zu lassen.',
      beispiel: 'Babbel net, des is doch unmöglich!',
      beispiel_hd: 'Rede keinen Unsinn, das ist doch unmöglich!',
      kategorie: 'gefuehle',
      schwierigkeit: 2,
    },
    {
      id: 'h-004',
      ausdruck: 'Bobbelsche',
      hochdeutsch: 'Baby / Kleinkind',
      bedeutung:
        'Liebevolle Bezeichnung für ein kleines Kind. Die Endung „-sche" ist die hessische Verkleinerungsform (entspricht „-chen").',
      kategorie: 'menschen',
      schwierigkeit: 2,
    },
    {
      id: 'h-005',
      ausdruck: 'Allmächt!',
      hochdeutsch: 'Mein Gott!',
      bedeutung:
        'Ausruf der Überraschung, abgeleitet von „allmächtiger Gott". Wird in allen alltäglichen Situationen geäußert — von begeistert bis genervt.',
      beispiel: 'Allmächt, der Bembel is leer!',
      beispiel_hd: 'Allmächtiger, der Krug ist leer!',
      kategorie: 'gefuehle',
      schwierigkeit: 1,
    },
    {
      id: 'h-006',
      ausdruck: 'Hibbdebach un Dribbdebach',
      hochdeutsch: 'Diesseits und jenseits des Mains',
      bedeutung:
        'In Frankfurt unterscheidet man zwischen „Hibbdebach" (nördliches Mainufer) und „Dribbdebach" (südliches Ufer / Sachsenhausen).',
      kategorie: 'orte',
      schwierigkeit: 3,
    },
    {
      id: 'h-007',
      ausdruck: 'Handkäs mit Musik',
      hochdeutsch: 'Sauermilchkäse mit Zwiebelmarinade',
      bedeutung:
        'Hessische Spezialität: ein reifer Sauermilchkäse mit einer Marinade aus Essig, Öl, Zwiebeln und Kümmel. Die „Musik" sind die Zwiebeln.',
      kategorie: 'essen',
      schwierigkeit: 2,
    },
    {
      id: 'h-008',
      ausdruck: 'Schoppe',
      hochdeutsch: 'Apfelweinglas (0,25 L)',
      bedeutung:
        'Das traditionelle geriffelte Glas für Apfelwein. Die Riffelung hilft, das Glas mit fettigen Händen sicher zu halten.',
      beispiel: 'Noch en Schoppe, bidde!',
      beispiel_hd: 'Noch ein Glas Apfelwein, bitte!',
      kategorie: 'essen',
      schwierigkeit: 2,
    },
    {
      id: 'h-009',
      ausdruck: 'Worschd',
      hochdeutsch: 'Wurst',
      bedeutung:
        'Klassische hessische Aussprache mit weichem „r" und „d" statt „t". Auch als Redensart: „Des is mer worschd" = „Das ist mir egal".',
      beispiel: 'Des is mer doch alles worschd!',
      beispiel_hd: 'Das ist mir alles egal!',
      kategorie: 'redensart',
      schwierigkeit: 1,
    },
    {
      id: 'h-010',
      ausdruck: 'Daddrich',
      hochdeutsch: 'Tollpatschig',
      bedeutung:
        'Beschreibung für jemanden, der ungeschickt oder verträumt ist. Nicht böse gemeint, eher amüsiert-mitfühlend.',
      kategorie: 'menschen',
      schwierigkeit: 3,
    },
    {
      id: 'h-011',
      ausdruck: 'gell',
      hochdeutsch: 'nicht wahr?',
      bedeutung:
        'Vergewisserungsfrage am Satzende, vergleichbar mit „ne?". Im südhessischen Raum sehr typisch.',
      beispiel: 'Des Wedder is herrlich, gell?',
      beispiel_hd: 'Das Wetter ist herrlich, nicht wahr?',
      kategorie: 'redensart',
      schwierigkeit: 1,
    },
    {
      id: 'h-012',
      ausdruck: 'Krätsche',
      hochdeutsch: 'Krähe / freches Mädchen',
      bedeutung:
        'Wörtlich eine Krähe; übertragen ein freches, vorlautes Mädchen. Liebevoll-spöttisch.',
      kategorie: 'menschen',
      schwierigkeit: 3,
    },
    {
      id: 'h-013',
      ausdruck: 'aach',
      hochdeutsch: 'auch',
      bedeutung:
        'Hessische Aussprache von „auch". Wird breit und gedehnt gesprochen — ein verlässliches Merkmal des Akzents.',
      beispiel: 'Ich kumm aach mit!',
      beispiel_hd: 'Ich komme auch mit!',
      kategorie: 'alltag',
      schwierigkeit: 1,
    },
    {
      id: 'h-014',
      ausdruck: 'Frankforder Grie Soß',
      hochdeutsch: 'Frankfurter Grüne Soße',
      bedeutung:
        'Kalte Kräutersoße mit sieben Kräutern (Borretsch, Kerbel, Kresse, Petersilie, Pimpinelle, Sauerampfer, Schnittlauch), serviert zu Eiern und Kartoffeln. Geschützt als regionale Spezialität.',
      kategorie: 'essen',
      schwierigkeit: 2,
    },
    {
      id: 'h-015',
      ausdruck: 'rumeiern',
      hochdeutsch: 'sich ziellos bewegen',
      bedeutung:
        'Bedeutet umherirren, herumtrödeln, ohne klares Ziel agieren. Klassisches deutsches Wort, aber im Hessischen besonders verbreitet.',
      kategorie: 'alltag',
      schwierigkeit: 2,
    },
    {
      id: 'h-016',
      ausdruck: 'Schmu',
      hochdeutsch: 'Quatsch / Betrug',
      bedeutung:
        'Bezeichnet leichte Mogeleien, Unfug oder Mist. „Mach kaan Schmu!" = „Mach kein Theater!".',
      kategorie: 'gefuehle',
      schwierigkeit: 2,
    },
    {
      id: 'h-017',
      ausdruck: 'Gickelche',
      hochdeutsch: 'kleines Glas Schnaps',
      bedeutung:
        'Ein winziges Schnapsglas, oft beim Apfelwein als Beigabe. Wörtlich „Hähnchen", weil das Glas früher mit Hahnenmotiv verziert war.',
      kategorie: 'essen',
      schwierigkeit: 3,
    },
    {
      id: 'h-018',
      ausdruck: 'Schorle',
      hochdeutsch: 'Apfelweinschorle',
      bedeutung:
        'Hessen sind sehr puristisch: Apfelwein wird traditionell pur getrunken, allenfalls als „sauergespritzt" mit Mineralwasser.',
      kategorie: 'essen',
      schwierigkeit: 1,
    },
    {
      id: 'h-019',
      ausdruck: 'Hibbdewald',
      hochdeutsch: 'verschlafen / unaufmerksam',
      bedeutung:
        '„Im Hibbdewald sein" = geistig abwesend, träumerisch. Bildhafte hessische Wendung.',
      kategorie: 'menschen',
      schwierigkeit: 3,
    },
    {
      id: 'h-020',
      ausdruck: 'Heunervieh',
      hochdeutsch: 'aufgeregte Person',
      bedeutung:
        'Wörtlich „Hühnervieh", übertragen eine quirlige, hektische Person. Liebevoll spöttisch.',
      kategorie: 'menschen',
      schwierigkeit: 3,
    },
    {
      id: 'h-021',
      ausdruck: 'Klobbsche',
      hochdeutsch: 'Klops / Frikadelle',
      bedeutung:
        'Hessisch verniedlichte Form von „Klops". Gefüllt mit Hackfleisch, Brot, Zwiebel, Ei.',
      kategorie: 'essen',
      schwierigkeit: 2,
    },
    {
      id: 'h-022',
      ausdruck: 'Riewekooche',
      hochdeutsch: 'Reibekuchen / Kartoffelpuffer',
      bedeutung:
        'Klassische hessische Kartoffelspezialität: geriebene Kartoffeln in Fett ausgebacken, dazu Apfelmus.',
      kategorie: 'essen',
      schwierigkeit: 2,
    },
    {
      id: 'h-023',
      ausdruck: 'Heude',
      hochdeutsch: 'heute',
      bedeutung:
        'Hessische Aussprache von „heute" mit gedehntem „eu" und weichem „d". Klassisches Merkmal.',
      beispiel: 'Heude is Sonndaach!',
      beispiel_hd: 'Heute ist Sonntag!',
      kategorie: 'zahlen',
      schwierigkeit: 1,
    },
    {
      id: 'h-024',
      ausdruck: 'Klabbergaul',
      hochdeutsch: 'klappriger Mensch / altes Pferd',
      bedeutung:
        'Wörtlich ein klapperndes Pferd, übertragen eine wackelige Person oder Sache. Auch als liebevolle Selbstbezeichnung.',
      kategorie: 'menschen',
      schwierigkeit: 3,
    },
    {
      id: 'h-025',
      ausdruck: 'Geeb mir mol',
      hochdeutsch: 'Gib mir mal',
      bedeutung:
        'Hessische Imperativ-Form mit typisch gedehntem Vokal. Höflichkeitspartikel „mol" („mal") gehört dazu.',
      beispiel: 'Geeb mir mol de Bembel!',
      beispiel_hd: 'Gib mir mal den Bembel!',
      kategorie: 'alltag',
      schwierigkeit: 2,
    },
    {
      id: 'h-026',
      ausdruck: 'aller, hopp!',
      hochdeutsch: "Auf geht's!",
      bedeutung:
        'Aufmunternde Ermunterung zum Aufbruch oder Anfangen. Typisch hessisch flott und freundlich.',
      kategorie: 'redensart',
      schwierigkeit: 2,
    },
    {
      id: 'h-027',
      ausdruck: 'gefriergebrennt',
      hochdeutsch: 'gefriergetrocknet',
      bedeutung: 'Hessische Aussprache mit charakteristischem „nn" statt „nt".',
      kategorie: 'essen',
      schwierigkeit: 3,
    },
    {
      id: 'h-028',
      ausdruck: 'Schnodder',
      hochdeutsch: 'Quatsch / Nasenschleim',
      bedeutung:
        'Doppeldeutig: einerseits Nasenschleim, andererseits Unsinn. „Mach kaan Schnodder!" = „Mach kein Theater!".',
      kategorie: 'schimpf',
      schwierigkeit: 2,
    },
    {
      id: 'h-029',
      ausdruck: 'mol',
      hochdeutsch: 'mal',
      bedeutung:
        'Hessische Aussprache der höflichen Partikel „mal". Im Süden Deutschlands weit verbreitet.',
      beispiel: 'Schau mol her!',
      beispiel_hd: 'Schau mal her!',
      kategorie: 'alltag',
      schwierigkeit: 1,
    },
    {
      id: 'h-030',
      ausdruck: 'Lottche',
      hochdeutsch: 'Charlotte / liebes Mädchen',
      bedeutung:
        'Verniedlichung von Charlotte, oft als Kosename für eine vertraute, sympathische Frau verwendet.',
      kategorie: 'menschen',
      schwierigkeit: 3,
    },
    {
      id: 'h-031',
      ausdruck: 'Hessisch Sibirien',
      hochdeutsch: 'Nordhessen',
      bedeutung:
        'Liebevoll-spöttische Bezeichnung für Nordhessen (Waldhessen, Knüllgebirge), wegen kalter Winter und ländlicher Lage.',
      kategorie: 'orte',
      schwierigkeit: 3,
    },
    {
      id: 'h-032',
      ausdruck: 'Päärchen',
      hochdeutsch: 'Pärchen',
      bedeutung:
        'Hessische Verkleinerung. Auch als Kosewort für ein junges, frisch verliebtes Paar.',
      kategorie: 'menschen',
      schwierigkeit: 1,
    },
    {
      id: 'h-033',
      ausdruck: 'glei',
      hochdeutsch: 'gleich / sofort',
      bedeutung: 'Hessisch verkürzt, weicher Vokal. Bedeutet „in einem Moment".',
      beispiel: 'Ich kumm glei!',
      beispiel_hd: 'Ich komme gleich!',
      kategorie: 'zahlen',
      schwierigkeit: 1,
    },
    {
      id: 'h-034',
      ausdruck: 'Pellekartoffel',
      hochdeutsch: 'Pellkartoffel',
      bedeutung:
        'In der Schale gekochte Kartoffel, klassische hessische Beilage zu Grie Soß oder Quark.',
      kategorie: 'essen',
      schwierigkeit: 2,
    },
    {
      id: 'h-035',
      ausdruck: 'Eppelwoi',
      hochdeutsch: 'Apfelwein',
      bedeutung:
        'Frankfurter Aussprache des Wortes „Apfelwein". Die Volksdroge der Hessen, leicht prickelnd, herb.',
      kategorie: 'essen',
      schwierigkeit: 1,
    },
    {
      id: 'h-036',
      ausdruck: 'Dibbe',
      hochdeutsch: 'Topf',
      bedeutung: 'Ein Topf oder Tontopf. „Dibbemädsche" ist ein Topfgericht.',
      kategorie: 'alltag',
      schwierigkeit: 2,
    },
    {
      id: 'h-037',
      ausdruck: 'Knerzje',
      hochdeutsch: 'Brotanschnitt',
      bedeutung: 'Das knusprige Endstück vom Brotlaib. Heiß begehrt am Frühstückstisch.',
      kategorie: 'essen',
      schwierigkeit: 2,
    },
    {
      id: 'h-038',
      ausdruck: 'ebbes',
      hochdeutsch: 'etwas',
      bedeutung: 'Hessisch für „etwas". „Host du ebbes?" = Hast du etwas?',
      kategorie: 'redensart',
      schwierigkeit: 1,
    },
    {
      id: 'h-039',
      ausdruck: 'Schlappe',
      hochdeutsch: 'Hausschuhe',
      bedeutung: 'Pantoffeln, Hausschuhe. „Zieh dei Schlappe aa!"',
      kategorie: 'alltag',
      schwierigkeit: 1,
    },
    {
      id: 'h-040',
      ausdruck: 'Kerb',
      hochdeutsch: 'Kirchweihfest',
      bedeutung: 'Das örtliche Kirchweihfest mit Musik, Essen und Apfelwein.',
      kategorie: 'feiern',
      schwierigkeit: 2,
    },
    {
      id: 'h-041',
      ausdruck: 'Kreppel',
      hochdeutsch: 'Krapfen',
      bedeutung: 'Ein in Fett gebackener Berliner/Krapfen, besonders zur Fastnacht.',
      kategorie: 'essen',
      schwierigkeit: 2,
    },
    {
      id: 'h-042',
      ausdruck: 'Schnut',
      hochdeutsch: 'Mund',
      bedeutung: 'Der Mund, die Schnute. „Halt dei Schnut!" = Sei still!',
      kategorie: 'alltag',
      schwierigkeit: 1,
    },
    {
      id: 'h-043',
      ausdruck: 'Bub',
      hochdeutsch: 'Junge',
      bedeutung: 'Ein Junge, Bursche. „Der Bub" ist im Hessischen allgegenwärtig.',
      kategorie: 'menschen',
      schwierigkeit: 1,
    },
  ],
};
export default hessisch;
