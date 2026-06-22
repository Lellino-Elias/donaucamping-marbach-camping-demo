import type { CampsiteConfig } from "../types";

const IMG = "/campsites/donaucamping-marbach";

const donaucampingMarbach: CampsiteConfig = {
  name: "Donau Camping Marbach",
  shortName: "Marbach",
  slug: "donaucamping-marbach",
  ort: "Marbach an der Donau",
  region: "Niederösterreich",
  brandKind: "Camping & Sportboothafen",
  regionLong: "Nibelungengau · Wachau · Niederösterreich",

  heroVariant: "center",

  claim: "Aufwachen mit Blick auf die Donau",
  claimEmphasis: "auf die Donau",
  emailDetail: "euer eigener Sportboothafen mit 50 Liegeplätzen direkt am Platz",
  intro:
    "Ein kleiner, familiär geführter Campingplatz direkt am nördlichen Donauufer — fast jeder Stellplatz mit Blick aufs Wasser, der Donauradweg führt vorbei und der eigene Sportboothafen liegt gleich nebenan.",

  logo: { src: `${IMG}/logo-be804ca83e.png`, alt: "Donau Camping Marbach Logo" },

  statement: {
    text: "Hier schlägst du dein Vorzelt dort auf, wo die Donau vorbeizieht und abends die großen Schiffe ihre Lichter spiegeln.",
    emphasis: "wo die Donau vorbeizieht",
  },

  pillars: [
    {
      title: "Mitten an der Donau",
      text: "Der Platz liegt direkt am Wasser am nördlichen Donauufer — du campst in erster Reihe am Strom.",
      image: { src: `${IMG}/gallery-b0332b8073.webp`, alt: "Donau Camping Marbach am nördlichen Donauufer, vom Wasser aus gesehen" },
    },
    {
      title: "Eigener Sportboothafen",
      text: "Unser Sportboothafen bietet 50 Liegeplätze, Gästestege und eine Slipanlage direkt am Platz.",
      image: { src: `${IMG}/gallery-ee541221c1.webp`, alt: "Sportboothafen am Donau Camping Marbach mit Motorbooten und Segelbooten" },
    },
    {
      title: "Am Donauradweg",
      text: "Der beliebte Donauradweg führt unmittelbar am Campingplatz vorbei — aufsatteln und los geht es.",
      image: { src: `${IMG}/gallery-c504e7974c.webp`, alt: "Radfahrer am Donauradweg entlang der Wachau" },
    },
  ],

  usps: [
    "Direkt an der Donau",
    "Eigener Sportboothafen",
    "Am Donauradweg",
    "Bäckerservice am Platz",
    "Freies WLAN",
    "Hunde willkommen",
  ],

  trust: {
    heading: "Klein, am Wasser, persönlich geführt",
    headingEmphasis: "am Wasser",
    intro:
      "Gerhard Engel und sein Team führen den Platz persönlich: kurze Wege, ein eigener Hafen, Bäckerservice am Morgen und ein Stellplatz, an dem du Sonnenauf- und -untergang direkt über der Donau erlebst.",
  },

  awards: [],

  saison: { von: "April", bis: "Oktober" },

  hero: {
    aerial: { src: `${IMG}/gallery-cdba575651.webp`, alt: "Stellplätze am Donau Camping Marbach mit vorbeiziehendem Schiff" },
  },

  breather: {
    image: { src: `${IMG}/gallery-e91eae7469.webp`, alt: "Goldener Sonnenuntergang über der Donau direkt vom Stellplatz am Donau Camping Marbach" },
    line: "Sonnenaufgang und Sonnenuntergang, beide direkt über dem Wasser.",
  },

  camping: {
    heading: "Camping am Donauufer",
    intro:
      "Auf rund 3.500 m² findest du 40 parzellierte Stellplätze von 60 bis 80 m², jeweils mit Strom- und Kanalanschluss — eine kleine, ruhige Anlage direkt am Fluss.",
    features: [
      {
        title: "Plätze direkt am Donauufer",
        text: "Die 40 parzellierten Stellplätze liegen direkt am Wasser, jeweils mit Strom- und Kanalanschluss.",
        image: { src: `${IMG}/gallery-f8479bcc4d.webp`, alt: "Stellplatz mit Wohnmobil direkt am Donauufer" },
      },
      {
        title: "Donaublick von fast jedem Platz",
        text: "Fast jeder Stellplatz schaut direkt auf den Strom, auf dem die großen Schiffe vorbeiziehen.",
        image: { src: `${IMG}/gallery-dd9eb26a52.webp`, alt: "Wohnwagen mit Blick auf die Donau" },
      },
      {
        title: "Frischer Bäckerservice",
        text: "Morgens gibt es frische Brötchen am Platz, dazu hausgemachte Marmeladen fürs Frühstück.",
        image: { src: `${IMG}/gallery-37ae76e0c6.webp`, alt: "Korb mit frischem Gebäck am Donau Camping Marbach" },
      },
      {
        title: "Gemütlicher Aufenthaltsraum",
        text: "Im Aufenthaltsraum warten Kaffeemaschine, Kühlschrank und Snackautomat bei jedem Wetter.",
        image: { src: `${IMG}/gallery-52db25901f.webp`, alt: "Aufenthaltsraum mit Sitzecke am Campingplatz" },
      },
      {
        title: "Kleiner, persönlicher Platz",
        text: "Ein überschaubarer Platz am Stromkilometer 2050, auf dem man dich noch persönlich kennt.",
        image: { src: `${IMG}/gallery-d95a0a57f5.webp`, alt: "Empfang und Stellplätze am Donau Camping Marbach mit Ausflugsschiff" },
      },
      {
        title: "Morgens und abends am Wasser",
        text: "Direkt vom Stellplatz erlebst du Sonnenaufgang und Sonnenuntergang über der Donau.",
        image: { src: `${IMG}/gallery-b54d79f265.webp`, alt: "Sonnenaufgang mit Morgennebel über der Donau am Campingplatz" },
      },
    ],
  },

  mobilheime: {
    heading: "Drei Ferienhäuser an der Donau",
    intro:
      "Lieber feste Wände? Drei geräumige Ferienhäuser liegen idyllisch direkt an der Donau — voll ausgestattet und ab drei Nächten buchbar.",
    items: [
      {
        name: "Haus Wachau",
        kind: "Ferienhaus · 4–6 Personen",
        text: "Zwei Schlafzimmer, Wohnküche und Schlafsofas für bis zu sechs Gäste — voll ausgestattet direkt am Fluss.",
        image: { src: `${IMG}/gallery-328c5842d6.webp`, alt: "Terrasse des Ferienhauses am Donau Camping Marbach mit Blick auf die Donau" },
        priceFrom: 105,
        features: ["2 Schlafzimmer", "Wohnküche", "freies WLAN & SAT-TV", "ab 3 Nächten"],
      },
      {
        name: "Haus Nibelungen",
        kind: "Ferienhaus · 4–6 Personen",
        text: "Geräumiges Holzhaus mit zwei Schlafzimmern und einer Wohnecke mit Schlafsofas für vier bis sechs Personen.",
        image: { src: `${IMG}/gallery-2020f76b5f.webp`, alt: "Ferienhaus Nibelungen aus Holz mit Weinreben am Geländer" },
        priceFrom: 105,
        features: ["2 Schlafzimmer", "Küche", "elektrische Heizung", "Gartenliegen"],
      },
      {
        name: "Haus Engel",
        kind: "Ferienhaus · 2–4 Personen",
        text: "Gemütliches Haus mit zwei Doppelzimmern und Wohn-Essbereich — ideal für zwei bis vier Personen.",
        image: { src: `${IMG}/gallery-2cc9b116f6.webp`, alt: "Holzvertäfeltes Wohnzimmer eines Ferienhauses am Donau Camping Marbach" },
        priceFrom: 85,
        features: ["2 Doppelzimmer", "Küche", "freies WLAN & SAT-TV", "ab 3 Nächten"],
      },
    ],
  },

  aktivitaeten: {
    heading: "Aktiv an der Donau",
    intro:
      "Vom Platz aus startest du direkt: Wandern in der Steinbachklamm, Paddeln auf dem Strom oder Wasserski beim Club gleich nebenan.",
    items: [
      {
        title: "Wandern in der Steinbachklamm",
        text: "Der Einstieg in die Steinbachklamm liegt in Marbach, dazu der Welterbesteig Wachau vor der Tür.",
        image: { src: `${IMG}/activity-c13c9b0585.webp`, alt: "Wanderer am Welterbesteig Wachau bei Marbach" },
      },
      {
        title: "SUP & Kanu auf der Donau",
        text: "Leih dir ein Stand-up-Paddle am Platz und erkunde die Donau in deinem eigenen Tempo.",
        image: { src: `${IMG}/gallery-63614c3574.webp`, alt: "Kanus an einem Donauufer in der Wachau" },
      },
      {
        title: "Wasserski & Wakeboard",
        text: "Beim Wassersportclub gleich neben dem Platz geht es zum Wasserskifahren und Wakeboarden.",
        image: { src: `${IMG}/activity-1836969b0a.webp`, alt: "Wasserskifahrer auf der Donau bei Marbach" },
      },
      {
        title: "Angeln an der Donau",
        text: "Die Donau ist ein Paradies für Angler — ruhige Platzerln zum Auswerfen gibt es genug.",
        image: { src: `${IMG}/gallery-8458058b0f.webp`, alt: "Angler im Morgennebel an der Donau beim Fischen" },
      },
    ],
  },

  anreise: {
    heading: "Dein Weg an die Donau",
    modes: [
      {
        title: "Mit dem Auto",
        text: "Über die A1 bei Ybbs oder Melk und dann an der Donau entlang nach Marbach — die Autobahn ist rund 10 km entfernt.",
      },
      {
        title: "Mit der Bahn",
        text: "Der Westbahnhof Pöchlarn liegt wenige Kilometer entfernt, von dort weiter mit Bus oder dem Taxiboot nach Marbach.",
      },
      {
        title: "Mit dem Rad",
        text: "Direkt am Donauradweg gelegen — du rollst auf dem Treppelweg praktisch bis vors Vorzelt.",
      },
    ],
  },

  galerie: {
    heading: "Sommer an der Donau",
    headingEmphasis: "an der Donau",
    intro:
      "Stellplätze am Wasser, der Hafen und lange Abende am Strom — ein paar Eindrücke vom Platz in Marbach.",
    tag: "April bis Oktober",
    moreCount: 20,
    images: [
      { src: `${IMG}/gallery-cc2733b033.webp`, alt: "Sommerlicher Blick über Empfang und Stellplätze zur Donau" },
      { src: `${IMG}/gallery-74813ae8bb.webp`, alt: "Morgenstimmung an der Donau mit Sonnenaufgang direkt am Donau Camping Marbach" },
      { src: `${IMG}/gallery-8d708963e8.webp`, alt: "Herbstgoldenes Panorama am Donau Camping Marbach mit Wohnmobilen an der Donau" },
      { src: `${IMG}/gallery-9c55b63c79.webp`, alt: "Sportboothafen mit Booten, im Hintergrund die Wallfahrtskirche Maria Taferl" },
    ],
  },

  booking: {
    heading: "Reservieren oder einfach vorbeikommen",
    headingEmphasis: "einfach vorbeikommen",
    intro:
      "Auch ohne Reservierung bist du willkommen — oder du sicherst dir deinen Platz direkt am Wasser schon vorab.",
    pricesArePlaceholder: false,
    priceNote:
      "Richtpreise: Stellplatz inkl. 2 Erwachsene · zzgl. Nächtigungstaxe € 2,60 p.P./Tag und Strom € 0,90/kWh",
    highlight: {
      title: "Eigener Hafen & Ferienhäuser",
      text: "Sportboothafen mit 50 Liegeplätzen und drei Ferienhäuser gehören zum Platz.",
    },
    categories: [
      { id: "stellplatz", label: "Stellplatz Caravan/Wohnmobil", perNight: 33.8, perExtraGuest: 8.5 },
      { id: "zelt", label: "Zeltplatz", perNight: 28.5, perExtraGuest: 8.5 },
    ],
  },

  kontakt: {
    coords: { lat: 48.213345, lng: 15.139554 },
    tel: "+43 7413 7077",
    telHref: "tel:+4374137077",
    mail: "info@donaucamping-marbach.at",
    adresse: "Campingweg 2 · 3671 Marbach an der Donau · Niederösterreich",
  },

  languages: ["DE", "EN"],

  nav: [
    { label: "Camping", href: "#camping", children: [
      { label: "Stellplätze", href: "#camping" },
      { label: "Ferienhäuser", href: "#mobilheime" },
    ]},
    { label: "Aktiv & Hafen", href: "#aktivitaeten" },
    { label: "Galerie", href: "#galerie" },
    { label: "Preise & Lage", href: "#booking", children: [
      { label: "Preise", href: "#booking" },
      { label: "Anreise", href: "#anreise" },
    ]},
  ],
};

export default donaucampingMarbach;
