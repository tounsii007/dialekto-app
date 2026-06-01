import type { Dialekt } from '../types';

const saechsisch: Dialekt = {
  id: 'saechsisch',
  name: 'Sächsisch',
  region: 'Sachsen, Sachsen-Anhalt, Thüringen',
  bundesland: 'Sachsen',
  flag: '⚪',
  farbe: '#2a9d8f',
  gradient: ['#2a9d8f', '#52b69a'],
  beschreibung:
    'Das Obersächsische ist ein mitteldeutscher Dialekt, gesprochen in Sachsen und angrenzenden Regionen. Auffällig sind die weichen Konsonanten (kein hartes p, t, k), die Vokalfärbung und die unverwechselbare Melodik.',
  sprecher: 'ca. 4 Mio.',
  fact: 'Im Sächsischen wird das harte „p, t, k" zu „b, d, g" — daher klingt „Pärschnig" so weich, wo Hochdeutsch „Pfirsich" sagt.',
  ausdruecke: [
    {
      id: 's-001',
      ausdruck: 'Nu freilich!',
      hochdeutsch: 'Na klar!',
      bedeutung:
        'Klassische sächsische Bestätigung. „Nu" entspricht „na", „freilich" ist eine alte deutsche Verstärkung.',
      beispiel: 'Kummste mit? — Nu freilich!',
      beispiel_hd: 'Kommst du mit? — Aber klar!',
      kategorie: 'redensart',
      schwierigkeit: 1,
    },
    {
      id: 's-002',
      ausdruck: 'Bemme',
      hochdeutsch: 'Butterbrot',
      bedeutung:
        'Eine belegte Brotschnitte — das klassische sächsische Pausenbrot. „Schnitterbemme" mit Wurst, „Schmalzbemme" mit Schmalz.',
      kategorie: 'essen',
      schwierigkeit: 1,
    },
    {
      id: 's-003',
      ausdruck: 'Gugge da!',
      hochdeutsch: 'Schau mal!',
      bedeutung:
        'Sächsisch für „Guck mal!". Oft mit ausgeprägter Vokalfärbung als „Guggemal!" oder „Guggesdumal!".',
      kategorie: 'alltag',
      schwierigkeit: 1,
    },
    {
      id: 's-004',
      ausdruck: 'Heechgenisse',
      hochdeutsch: 'Hochgenüsse',
      bedeutung:
        'Sächsisch für „Hochgenüsse" — ein klassisches Beispiel für die Vokalverschiebung („o" → „e", lang gedehnt).',
      kategorie: 'gefuehle',
      schwierigkeit: 3,
    },
    {
      id: 's-005',
      ausdruck: 'Eemol',
      hochdeutsch: 'Einmal',
      bedeutung:
        'Sächsisch für „einmal". Klassische Vokaländerung — „ei" wird „ee". Auch in „Heem" (Heim), „Klee" (Klein).',
      beispiel: 'Gomm eemol her!',
      beispiel_hd: 'Komm mal her!',
      kategorie: 'alltag',
      schwierigkeit: 2,
    },
    {
      id: 's-006',
      ausdruck: 'Schniedelwutz',
      hochdeutsch: 'kleiner Penis (vulgär)',
      bedeutung:
        'Scherzhaft-vulgärer Ausdruck, typisch für den derben sächsischen Humor zwischen Kumpels.',
      kategorie: 'schimpf',
      schwierigkeit: 3,
    },
    {
      id: 's-007',
      ausdruck: 'Pärschnig',
      hochdeutsch: 'Pfirsich',
      bedeutung:
        'Sächsische Aussprache von „Pfirsich" — „pf" wird zu „p", „i" wird zu „ä". Klassisches Lautbeispiel.',
      kategorie: 'essen',
      schwierigkeit: 3,
    },
    {
      id: 's-008',
      ausdruck: 'Babscher',
      hochdeutsch: 'Pampe / weicher Kuchen',
      bedeutung:
        'Sächsisch für etwas Weiches, Pampiges. Auch ein Kuchen mit besonders weichem Boden.',
      kategorie: 'essen',
      schwierigkeit: 3,
    },
    {
      id: 's-009',
      ausdruck: 'mei!',
      hochdeutsch: 'oh! / ach!',
      bedeutung:
        'Wie im Bairischen ein universaler Gefühlsausdruck — meistens mit längerer Betonung.',
      kategorie: 'gefuehle',
      schwierigkeit: 1,
    },
    {
      id: 's-010',
      ausdruck: 'Färnseher',
      hochdeutsch: 'Fernseher',
      bedeutung:
        'Klassische sächsische Aussprache mit gedehntem „ä". Ein beliebter Schnellsprech-Test.',
      kategorie: 'orte',
      schwierigkeit: 3,
    },
    {
      id: 's-011',
      ausdruck: 'Quark',
      hochdeutsch: 'Unsinn / Quark',
      bedeutung:
        'Doppeldeutig: das Milchprodukt und Sächsisch für „Unsinn". „Mach kein Quark!" = „Mach keinen Unsinn!".',
      kategorie: 'gefuehle',
      schwierigkeit: 1,
    },
    {
      id: 's-012',
      ausdruck: 'Heedschebed',
      hochdeutsch: 'Hügelbett / Federbett',
      bedeutung:
        'Sächsisch für ein dickes Federbett mit ausgeprägtem Volumen — gemütlich, weich, perfekt für den Winter.',
      kategorie: 'orte',
      schwierigkeit: 3,
    },
    {
      id: 's-013',
      ausdruck: 'Plauze',
      hochdeutsch: 'Bauch',
      bedeutung:
        'Bauch, besonders ein dicker. „Mach\' nich die Plauze voll!". Stammt aus dem ostmitteldeutschen Sprachraum.',
      kategorie: 'menschen',
      schwierigkeit: 2,
    },
    {
      id: 's-014',
      ausdruck: 'Dor',
      hochdeutsch: 'Der',
      bedeutung:
        'Sächsische Aussprache des Artikels „der" — „e" wird zu „o". Eindeutiges Erkennungsmerkmal.',
      beispiel: 'Dor Hund läuft.',
      beispiel_hd: 'Der Hund läuft.',
      kategorie: 'alltag',
      schwierigkeit: 2,
    },
    {
      id: 's-015',
      ausdruck: 'Wernsche',
      hochdeutsch: 'Würstchen',
      bedeutung: 'Sächsische Verkleinerungsform von Wurst. Klassisch zum Frühstück oder Imbiss.',
      kategorie: 'essen',
      schwierigkeit: 2,
    },
    {
      id: 's-016',
      ausdruck: 'Glufmichel',
      hochdeutsch: 'Trottel / Idiot',
      bedeutung:
        'Mildes sächsisches Schimpfwort. „Glufe" ist eine Stecknadel, „Michel" ein deutscher Vorname — also: jemand mit Holzkopf.',
      kategorie: 'schimpf',
      schwierigkeit: 3,
    },
    {
      id: 's-017',
      ausdruck: 'Heechgebirge',
      hochdeutsch: 'Hochgebirge',
      bedeutung:
        'Liebevoll-ironische Bezeichnung für die Sächsische Schweiz oder das Erzgebirge — keine echten Hochgebirge, aber für Sachsen schon was.',
      kategorie: 'orte',
      schwierigkeit: 3,
    },
    {
      id: 's-018',
      ausdruck: 'Bisgsuppe',
      hochdeutsch: 'Pilzsuppe',
      bedeutung:
        'Sächsische Aussprache. „P" wird „B", „i" wird unbetont, weich. Klassischer Pilzgenuss im Herbst.',
      kategorie: 'essen',
      schwierigkeit: 3,
    },
    {
      id: 's-019',
      ausdruck: 'Liebsche',
      hochdeutsch: 'Liebling / Schatz',
      bedeutung: 'Liebevolle sächsische Anrede. Auch „mei Liebsche" für die Partnerin.',
      kategorie: 'menschen',
      schwierigkeit: 2,
    },
    {
      id: 's-020',
      ausdruck: 'Räggschen',
      hochdeutsch: 'Eckchen',
      bedeutung: 'Sächsische Verkleinerung von „Ecke". Charakteristisches sächsisches „R".',
      kategorie: 'orte',
      schwierigkeit: 3,
    },
    {
      id: 's-021',
      ausdruck: 'klamüsern',
      hochdeutsch: 'grübeln / herausfinden',
      bedeutung:
        'Sächsisch für lange überlegen, etwas herausfinden. „Da muss ich noch lang klamüsern."',
      kategorie: 'alltag',
      schwierigkeit: 3,
    },
    {
      id: 's-022',
      ausdruck: 'gloofe',
      hochdeutsch: 'laufen / gehen',
      bedeutung: 'Sächsische Form von „laufen". „I muss noch eemol zum Laden gloofe."',
      kategorie: 'alltag',
      schwierigkeit: 3,
    },
    {
      id: 's-023',
      ausdruck: 'Eierschegge',
      hochdeutsch: 'Eierkuchen mit Quarkfüllung',
      bedeutung:
        'Klassische Dresdner Spezialität: Hefeteig mit Eierguss und Quark, oft mit Rosinen. Traditionsdessert.',
      kategorie: 'essen',
      schwierigkeit: 3,
    },
    {
      id: 's-024',
      ausdruck: 'Bautzner Senf',
      hochdeutsch: 'Senf aus Bautzen',
      bedeutung:
        'Mittelscharfer Senf aus Bautzen, DDR-Kultprodukt. Heute Symbol für regionale Identität.',
      kategorie: 'essen',
      schwierigkeit: 1,
    },
    {
      id: 's-025',
      ausdruck: 'Schniepelmus',
      hochdeutsch: 'Hagebuttenmark',
      bedeutung:
        'Kerniges sächsisches Wort für süß-säuerliches Hagebuttenmark, klassische Marmelade.',
      kategorie: 'essen',
      schwierigkeit: 3,
    },
    {
      id: 's-026',
      ausdruck: 'Saches',
      hochdeutsch: 'Sachen',
      bedeutung: 'Sächsische Endung „-es" statt „-en". „Mein Saches" = „meine Sachen".',
      kategorie: 'alltag',
      schwierigkeit: 2,
    },
    {
      id: 's-027',
      ausdruck: 'Ohrhängers',
      hochdeutsch: 'Ohrringe',
      bedeutung: 'Sächsisch für Ohrringe — wörtlich „Ohrhänger". Charakteristische Wortbildung.',
      kategorie: 'alltag',
      schwierigkeit: 2,
    },
    {
      id: 's-028',
      ausdruck: 'Eierbembe',
      hochdeutsch: 'Bombe (Schreckenswort)',
      bedeutung:
        'Eingehende ironische Bezeichnung für etwas Großes/Lautes. Verwendet vor Erschrecken.',
      kategorie: 'gefuehle',
      schwierigkeit: 3,
    },
    {
      id: 's-029',
      ausdruck: 'Stollen',
      hochdeutsch: 'Dresdner Christstollen',
      bedeutung:
        'Berühmter Hefekuchen aus Dresden mit Rosinen, Marzipan und viel Butter. Geschütztes Produkt.',
      kategorie: 'essen',
      schwierigkeit: 1,
    },
    {
      id: 's-030',
      ausdruck: 'glemsch',
      hochdeutsch: 'klein / zwergenhaft',
      bedeutung:
        'Sächsisches Adjektiv für klein, schwächlich. „A glemsches Wernsche" = ein kleines Würstchen.',
      kategorie: 'alltag',
      schwierigkeit: 3,
    },
  ],
};
export default saechsisch;
