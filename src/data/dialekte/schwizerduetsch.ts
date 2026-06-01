import type { Dialekt } from '../types';

const schwizerduetsch: Dialekt = {
  id: 'schwizerduetsch',
  name: 'Schwizerdütsch',
  region: 'Deutschschweiz (Zürich, Bern, Basel, Luzern)',
  bundesland: 'Schweiz',
  flag: '🏔️',
  farbe: '#d62828',
  gradient: ['#d62828', '#f77f00'],
  beschreibung:
    'Schweizerdeutsch ist keine einheitliche Sprache, sondern eine Sammlung alemannischer Mundarten. Im Schweizer Alltag dominant — Hochdeutsch wird nur geschrieben oder mit Ausländern gesprochen. Typisch: Kehlkopflaut „ch", weiche Konsonanten, singender Tonfall.',
  sprecher: 'ca. 5 Mio.',
  fact: '„Chuchichäschtli" (Küchenschrank) hat drei Kehlkopflaute hintereinander — der berühmteste Aussprachetest der Welt.',
  ausdruecke: [
    {
      id: 'ch-001',
      ausdruck: 'Grüezi',
      hochdeutsch: 'Hallo (formell)',
      bedeutung:
        'Schweizerische Höflichkeitsbegrüßung. Im Plural: „Grüezi mitenand!". In Bern auch „Grüessech".',
      kategorie: 'begruessung',
      schwierigkeit: 1,
    },
    {
      id: 'ch-002',
      ausdruck: 'Merci vielmal',
      hochdeutsch: 'Vielen Dank',
      bedeutung:
        'Schweizerdeutsche Dankesformel — französisches „merci" plus deutsches „vielmal". Typisch für den frankophonen Einfluss.',
      kategorie: 'begruessung',
      schwierigkeit: 1,
    },
    {
      id: 'ch-003',
      ausdruck: 'Velo',
      hochdeutsch: 'Fahrrad',
      bedeutung:
        'Schweizerdeutsch für Fahrrad (vom französischen „vélo"). In der ganzen Deutschschweiz Standard.',
      kategorie: 'alltag',
      schwierigkeit: 1,
    },
    {
      id: 'ch-004',
      ausdruck: 'Znüni',
      hochdeutsch: 'Vormittagssnack',
      bedeutung:
        'Zwischenmahlzeit um 9 Uhr — ein Brötchen, Apfel oder Müsli. Wichtig im Schweizer Tagesablauf.',
      kategorie: 'essen',
      schwierigkeit: 2,
    },
    {
      id: 'ch-005',
      ausdruck: 'Zvieri',
      hochdeutsch: 'Nachmittagssnack',
      bedeutung:
        'Zwischenmahlzeit um 16 Uhr. Schwester des „Znüni". Klassisch: Brot mit Käse oder Schokolade.',
      kategorie: 'essen',
      schwierigkeit: 2,
    },
    {
      id: 'ch-006',
      ausdruck: 'Müesli',
      hochdeutsch: 'Müsli',
      bedeutung:
        'Erfunden um 1900 vom Schweizer Arzt Bircher-Benner: Haferflocken, Milch, Apfel, Nüsse. Heute weltweites Frühstück.',
      kategorie: 'essen',
      schwierigkeit: 1,
    },
    {
      id: 'ch-007',
      ausdruck: 'Coiffeur',
      hochdeutsch: 'Friseur',
      bedeutung:
        'Schweizerdeutsch (aus dem Französischen) für den Friseur. Klassischer Helvetismus.',
      kategorie: 'menschen',
      schwierigkeit: 2,
    },
    {
      id: 'ch-008',
      ausdruck: 'Trottoir',
      hochdeutsch: 'Bürgersteig',
      bedeutung: 'Aus dem Französischen — in der Schweiz Standardwort für den Gehweg.',
      kategorie: 'orte',
      schwierigkeit: 2,
    },
    {
      id: 'ch-009',
      ausdruck: 'Chuchichäschtli',
      hochdeutsch: 'Küchenschrank',
      bedeutung:
        'Das berühmte „Stolper-Wort". Drei Kehlkopflaute hintereinander. Wer das aussprechen kann, gehört dazu.',
      kategorie: 'orte',
      schwierigkeit: 3,
    },
    {
      id: 'ch-010',
      ausdruck: 'Es Bitzli',
      hochdeutsch: 'Ein bisschen',
      bedeutung: 'Schweizerdeutsch für „ein wenig". Wird oft mit anderen Diminutiven kombiniert.',
      beispiel: 'Es Bitzli Salz, bitte.',
      beispiel_hd: 'Ein bisschen Salz, bitte.',
      kategorie: 'alltag',
      schwierigkeit: 2,
    },
    {
      id: 'ch-011',
      ausdruck: 'Rüebli',
      hochdeutsch: 'Karotte',
      bedeutung:
        'Schweizerdeutsch für die Karotte. Auch in der „Rüeblitorte" — einer Schweizer Karottenkuchen-Spezialität.',
      kategorie: 'essen',
      schwierigkeit: 2,
    },
    {
      id: 'ch-012',
      ausdruck: 'Gipfeli',
      hochdeutsch: 'Croissant',
      bedeutung:
        'Schweizerdeutsches Wort für Croissant (= „Hörnchen"). Klassisches Frühstücksgebäck.',
      kategorie: 'essen',
      schwierigkeit: 2,
    },
    {
      id: 'ch-013',
      ausdruck: 'Schoggi',
      hochdeutsch: 'Schokolade',
      bedeutung:
        'Schweizer Schokolade ist weltberühmt — Lindt, Toblerone, Cailler. „Schoggi" ist tägliches Vergnügen.',
      kategorie: 'essen',
      schwierigkeit: 2,
    },
    {
      id: 'ch-014',
      ausdruck: 'es chunt scho guet',
      hochdeutsch: 'es wird schon gut',
      bedeutung:
        'Schweizerische Beruhigungsphrase — gelassene Lebenshaltung. „Chunt scho!" = „Wird schon!".',
      kategorie: 'redensart',
      schwierigkeit: 2,
    },
    {
      id: 'ch-015',
      ausdruck: 'Stübli',
      hochdeutsch: 'Gaststube',
      bedeutung:
        'Gemütliche Gaststube oder kleines Wirtshaus. Klein, persönlich, mit Stammtisch und regionaler Küche.',
      kategorie: 'orte',
      schwierigkeit: 2,
    },
    {
      id: 'ch-016',
      ausdruck: 'Hoi',
      hochdeutsch: 'Hallo (informell)',
      bedeutung: 'Lockere schweizerdeutsche Begrüßung unter Freunden. „Hoi zäme!" für eine Gruppe.',
      kategorie: 'begruessung',
      schwierigkeit: 1,
    },
    {
      id: 'ch-017',
      ausdruck: 'Fondue',
      hochdeutsch: 'Käsefondue',
      bedeutung:
        'Geschmolzener Käse mit Wein und Knoblauch, in den man Brot tunkt. Schweizer Nationalgericht im Winter.',
      kategorie: 'essen',
      schwierigkeit: 1,
    },
    {
      id: 'ch-018',
      ausdruck: 'Raclette',
      hochdeutsch: 'Schmelzkäse',
      bedeutung:
        'Schweizer Käse, der auf speziellen Geräten geschmolzen und über Kartoffeln serviert wird. Familiengeschäft.',
      kategorie: 'essen',
      schwierigkeit: 1,
    },
    {
      id: 'ch-019',
      ausdruck: 'Rösti',
      hochdeutsch: 'Bratkartoffeln',
      bedeutung:
        'Geriebene und in der Pfanne gebackene Kartoffelmasse. Schweizer Nationalbeilage. „Röstigraben" trennt Sprachregionen.',
      kategorie: 'essen',
      schwierigkeit: 1,
    },
    {
      id: 'ch-020',
      ausdruck: 'Mutschli',
      hochdeutsch: 'kleiner Käselaib',
      bedeutung: 'Kleiner runder Käselaib, oft als Geschenk. Auch eine Vesper-Spezialität.',
      kategorie: 'essen',
      schwierigkeit: 3,
    },
    {
      id: 'ch-021',
      ausdruck: 'Bisi',
      hochdeutsch: 'Pipi (Kindersprache)',
      bedeutung:
        'Schweizerische Kindersprache für „Wasserlassen". Auch unter Erwachsenen scherzhaft gebraucht.',
      kategorie: 'alltag',
      schwierigkeit: 3,
    },
    {
      id: 'ch-022',
      ausdruck: 'Putzfimmel',
      hochdeutsch: 'Putzwahn',
      bedeutung:
        'Die berühmte schweizerische Sauberkeit. Klischee, aber kulturell stark verankert.',
      kategorie: 'alltag',
      schwierigkeit: 2,
    },
    {
      id: 'ch-023',
      ausdruck: 'Glace',
      hochdeutsch: 'Eis (Speiseeis)',
      bedeutung: 'Schweizerisch (französisch) für Speiseeis. „Es Glacé bitte" am Stand.',
      kategorie: 'essen',
      schwierigkeit: 2,
    },
    {
      id: 'ch-024',
      ausdruck: 'Pneu',
      hochdeutsch: 'Autoreifen',
      bedeutung:
        'Französisch entlehnt, in der Schweiz Standard für Autoreifen. „Pneuwechsel" zweimal jährlich.',
      kategorie: 'alltag',
      schwierigkeit: 2,
    },
    {
      id: 'ch-025',
      ausdruck: 'Pendler',
      hochdeutsch: 'Pendler',
      bedeutung:
        'Berufstätige, die täglich zwischen Wohnort und Arbeit hin- und herfahren. In der Schweiz sehr verbreitet.',
      kategorie: 'arbeit',
      schwierigkeit: 1,
    },
    {
      id: 'ch-026',
      ausdruck: 'Jass',
      hochdeutsch: 'Schweizer Kartenspiel',
      bedeutung:
        'Schweizer Nationalkartenspiel, gespielt mit speziellen Karten. Trumpf, Stich, Wyse — Familientradition.',
      kategorie: 'feiern',
      schwierigkeit: 2,
    },
    {
      id: 'ch-027',
      ausdruck: 'Helvetismus',
      hochdeutsch: 'Schweizer Sprachbesonderheit',
      bedeutung:
        'Sprachliche Eigenheit der Schweiz, die im Deutschland nicht verwendet wird. „Velo" und „Trottoir" sind Klassiker.',
      kategorie: 'redensart',
      schwierigkeit: 3,
    },
    {
      id: 'ch-028',
      ausdruck: 'Sackmesser',
      hochdeutsch: 'Taschenmesser',
      bedeutung:
        'Schweizer Sackmesser (Victorinox/Wenger) — weltberühmt. Symbol der Schweizer Präzision.',
      kategorie: 'alltag',
      schwierigkeit: 2,
    },
    {
      id: 'ch-029',
      ausdruck: 'Cervelat',
      hochdeutsch: 'Schweizer Brühwurst',
      bedeutung:
        'Klassische Schweizer Wurstspezialität, ähnlich Bockwurst aber kürzer. Wird oft am Lagerfeuer gegrillt.',
      kategorie: 'essen',
      schwierigkeit: 2,
    },
    {
      id: 'ch-030',
      ausdruck: 'wundervoll',
      hochdeutsch: 'wundervoll / herrlich',
      bedeutung:
        'Schweizer Höflichkeit beim Loben: oft etwas zurückhaltender als deutsche Begeisterung, aber tief gemeint.',
      kategorie: 'gefuehle',
      schwierigkeit: 1,
    },
    {
      id: 'ch-031',
      ausdruck: 'Büsi',
      hochdeutsch: 'Katze',
      bedeutung: 'Die Katze, das Kätzchen. Liebevolle Schweizer Bezeichnung.',
      kategorie: 'natur',
      schwierigkeit: 1,
    },
    {
      id: 'ch-032',
      ausdruck: 'luege',
      hochdeutsch: 'schauen',
      bedeutung: 'Sehen, schauen. „Lueg emol!" = Schau mal!',
      kategorie: 'alltag',
      schwierigkeit: 1,
    },
    {
      id: 'ch-033',
      ausdruck: 'gäll',
      hochdeutsch: 'nicht wahr?',
      bedeutung: 'Angehängte Bestätigungsfrage, wie „oder?". „Schön, gäll?"',
      kategorie: 'redensart',
      schwierigkeit: 1,
    },
    {
      id: 'ch-034',
      ausdruck: 'Znacht',
      hochdeutsch: 'Abendessen',
      bedeutung: 'Die Abendmahlzeit (zu Nacht). Reiht sich an Zmorge, Znüni, Zmittag, Zvieri.',
      kategorie: 'essen',
      schwierigkeit: 1,
    },
    {
      id: 'ch-035',
      ausdruck: 'Zmorge',
      hochdeutsch: 'Frühstück',
      bedeutung: 'Das Frühstück (zu Morgen). Oft mit Gipfeli und Müesli.',
      kategorie: 'essen',
      schwierigkeit: 1,
    },
    {
      id: 'ch-036',
      ausdruck: 'Beiz',
      hochdeutsch: 'Kneipe / Wirtshaus',
      bedeutung: 'Ein gemütliches Wirtshaus oder eine Kneipe. „I d Beiz go" = in die Kneipe gehen.',
      kategorie: 'orte',
      schwierigkeit: 2,
    },
    {
      id: 'ch-037',
      ausdruck: 'Finken',
      hochdeutsch: 'Hausschuhe',
      bedeutung: 'Pantoffeln, Hausschuhe. In der Schweiz Pflicht beim Betreten der Wohnung.',
      kategorie: 'alltag',
      schwierigkeit: 2,
    },
    {
      id: 'ch-038',
      ausdruck: 'Müntschi',
      hochdeutsch: 'Küsschen',
      bedeutung: 'Ein Küsschen. „Gib mer es Müntschi" — zärtliche Bitte.',
      kategorie: 'gefuehle',
      schwierigkeit: 2,
    },
  ],
};
export default schwizerduetsch;
