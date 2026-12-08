export interface CastMemberItem {
  actor: string;
  role: string;
}

export interface GalleryPhotoItem {
  url?: string;
  caption: string;
  captionEn?: string;
}

export interface DemoShow {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  subtitleEn?: string;
  synopsis: string;
  synopsisEn?: string;
  director: string;
  directorEn?: string;
  durationMinutes: number;
  maskVariant: 'tragedy' | 'comedy' | 'duet';
  posterUrl?: string;
  isArchive?: boolean;
  nextDate: string;
  timeTbd: boolean;
  venue: string;
  cast: CastMemberItem[];
  photos: GalleryPhotoItem[];
}

export const DEMO_SHOWS: DemoShow[] = [
  {
    id: '11111111-1111-4111-8111-111111111101',
    slug: 'dracii-au-talent',
    title: 'Dracii au talent',
    subtitle: 'Adaptare după „Dănilă Prepeleac”',
    subtitleEn: 'Adapted from “Dănilă Prepeleac”',
    synopsis:
      'O adaptare spumoasă și plină de vervă după „Dănilă Prepeleac” de Ion Creangă, în care istețimea populară se întâlnește cu ritmul alert al scenei contemporane, într-un joc de măști, ironie și situații comice savuroase.',
    synopsisEn:
      'A lively, sharp-witted adaptation of Ion Creangă’s “Dănilă Prepeleac” where folk cleverness meets fast-paced contemporary staging in a vibrant interplay of masks, irony, and comedy.',
    director: 'Regia: Gabriela Lovin',
    directorEn: 'Directed by Gabriela Lovin',
    durationMinutes: 105,
    maskVariant: 'comedy',
    posterUrl: '/images/posters/dracii-au-talent.jpg',
    nextDate: '2026-12-18T19:30:00+02:00',
    timeTbd: false,
    venue: 'Casa de Cultură a Studenților Galați',
    cast: [
      { actor: 'Elena Neagu Ștefan', role: 'Scenografie' },
      { actor: 'Gabriela Lovin', role: 'Realizare & Distribuție' },
      { actor: 'Alin Albu', role: 'Realizare & Distribuție' },
      { actor: 'Grigore Denisa', role: 'Distribuție' },
      { actor: 'Ioniță Alina', role: 'Distribuție' },
      { actor: 'Micaela Anuțoiu', role: 'Distribuție' },
      { actor: 'Sofia Costescu', role: 'Distribuție' },
      { actor: 'Daria Cristea', role: 'Distribuție' },
      { actor: 'Alexandru Dumitran', role: 'Distribuție' },
      { actor: 'Claudia Gorțan', role: 'Distribuție' },
      { actor: 'Laura Munteanu', role: 'Distribuție' },
      { actor: 'Bianca Popa', role: 'Distribuție' },
      { actor: 'Alexandra Turcu', role: 'Distribuție' },
      { actor: 'Niculeț Rian', role: 'Distribuție' },
      { actor: 'Ursache Sofia', role: 'Distribuție' },
      { actor: 'Caragata Fabiana', role: 'Distribuție' },
    ],
    photos: [
      {
        url: '/images/shows/dracii-1.jpg',
        caption: 'Dănilă Prepeleac și ceata dracilor — Moment scenic',
        captionEn: 'Dănilă Prepeleac and the devils — Stage scene',
      },
      {
        url: '/images/shows/dracii-2.jpg',
        caption: 'Confruntarea de pe scenă — „Dracii au talent”',
        captionEn: 'Stage confrontation — “Dracii au talent”',
      },
      {
        url: '/images/shows/dracii-3.jpg',
        caption: 'Scenă din iad — „Dracii au talent”',
        captionEn: 'Underworld stage scene — “Dracii au talent”',
      },
    ],
  },
  {
    id: '11111111-1111-4111-8111-111111111102',
    slug: 'baltagul',
    title: 'Baltagul',
    subtitle: 'Adaptare după „Baltagul”',
    subtitleEn: 'Adapted from “Baltagul”',
    synopsis:
      'Călătoria dramatică a Vitoriei Lipan după Mihail Sadoveanu, adusă pe scenă printr-un joc intens de umbre purpurii, lumină aurie și tensiune arhaică, într-o montare care pune în valoare forța cuvântului și a gestului.',
    synopsisEn:
      'Vitoria Lipan’s dramatic journey after Mihail Sadoveanu, brought to the stage through crimson shadows, golden light, and archaic tension, spotlighting the raw power of word and gesture.',
    director: 'Regia: Gabriela Lovin',
    directorEn: 'Directed by Gabriela Lovin',
    durationMinutes: 115,
    maskVariant: 'tragedy',
    posterUrl: '/images/posters/baltagul.jpg',
    nextDate: '2026-12-09T12:00:00+02:00',
    timeTbd: true,
    venue: 'Casa de Cultură a Studenților Galați',
    cast: [
      { actor: 'Gabriela Lovin', role: 'Realizare & Distribuție' },
      { actor: 'Alin Albu', role: 'Realizare & Distribuție' },
      { actor: 'Alina Ioniță', role: 'Distribuție' },
      { actor: 'Chirilă Sebastian', role: 'Distribuție' },
      { actor: 'Claudia Gorțan', role: 'Distribuție' },
      { actor: 'Anuțoiu Micaela', role: 'Distribuție' },
      { actor: 'Bianca Popa', role: 'Distribuție' },
      { actor: 'Alexandra Turcu', role: 'Distribuție' },
      { actor: 'Daria Cristea', role: 'Distribuție' },
      { actor: 'Alexandru Dumitran', role: 'Distribuție' },
      { actor: 'Niculeț Rian', role: 'Distribuție' },
      { actor: 'Ursache Sofia', role: 'Distribuție' },
      { actor: 'Pricop Bianca', role: 'Distribuție' },
      { actor: 'Caragata Fabiana', role: 'Distribuție' },
      { actor: 'Popa Sorina', role: 'Distribuție' },
      { actor: 'Costescu Sofia', role: 'Distribuție' },
      { actor: 'Dermengi Răzvan', role: 'Distribuție' },
      { actor: 'Ivașcu Diana', role: 'Distribuție' },
      { actor: 'Munteanu Laura', role: 'Distribuție' },
    ],
    photos: [
      {
        url: '/images/shows/baltagul-1.jpg',
        caption: 'Atmosferă dramatică — Actul I',
        captionEn: 'Dramatic atmosphere — Act I',
      },
      {
        url: '/images/shows/baltagul-2.jpg',
        caption: 'Popas la han — Vitoria Lipan și Gheorghiță',
        captionEn: 'At the inn — Vitoria Lipan and Gheorghiță',
      },
      {
        url: '/images/shows/baltagul-3.jpg',
        caption: 'Vitoria Lipan și Gheorghiță — Scenă din „Baltagul”',
        captionEn: 'Vitoria Lipan and Gheorghiță — Stage scene',
      },
    ],
  },
  {
    id: '11111111-1111-4111-8111-111111111103',
    slug: 'academia-de-mofturi-si-alte-raceli',
    title: 'Academia de mofturi și alte răceli',
    subtitle: 'Adaptare după I.L. Caragiale și Eugène Ionesco',
    subtitleEn: 'Adapted from I.L. Caragiale & Eugène Ionesco',
    synopsis:
      'Un spectacol de teatru absurd despre tabieturi, intrigi mondene și ridicolul cotidian, în care spiritul ironic al lui I.L. Caragiale dialoghează cu absurdul lucid al lui Eugène Ionesco.',
    synopsisEn:
      'A Theatre of the Absurd production about social affectations, drawing-room intrigues, and everyday folly, uniting I.L. Caragiale’s biting irony with Eugène Ionesco’s lucid absurdity.',
    director: 'Regia: Gabriela Lovin',
    directorEn: 'Directed by Gabriela Lovin',
    durationMinutes: 95,
    maskVariant: 'duet',
    posterUrl: '/images/posters/academia-de-mofturi.jpg',
    nextDate: '2026-12-27T19:00:00+02:00',
    timeTbd: false,
    venue: 'Casa de Cultură a Studenților Galați',
    cast: [
      { actor: 'Gabriela Lovin', role: 'Realizare & Distribuție' },
      { actor: 'Daria Cristea', role: 'Distribuție' },
      { actor: 'Andrei Chirilă', role: 'Distribuție' },
      { actor: 'Alexandru Dumitran', role: 'Distribuție' },
      { actor: 'Sofia Costescu', role: 'Distribuție' },
      { actor: 'Niculeț Rian', role: 'Distribuție' },
      { actor: 'Totolici Cristina', role: 'Distribuție' },
      { actor: 'Popa Bianca', role: 'Distribuție' },
      { actor: 'Alina Ioniță', role: 'Distribuție' },
      { actor: 'Claudia Gorțan', role: 'Distribuție' },
      { actor: 'Anuțoiu Micaela', role: 'Distribuție' },
      { actor: 'Munteanu Laura', role: 'Distribuție' },
    ],
    photos: [
      {
        url: '/images/shows/academia-1.jpg',
        caption: 'Salonul mofturilor — Scenă de grup',
        captionEn: 'Drawing-room ensemble scene',
      },
      {
        url: '/images/shows/academia-2.jpg',
        caption: 'Atmosferă absurdă în scenă — Alb-negru',
        captionEn: 'Absurd stage atmosphere — Black & white',
      },
      {
        url: '/images/shows/academia-3.jpg',
        caption: 'Dialog sub reflector — „Academia de mofturi și alte răceli”',
        captionEn: 'Dialogue under the spotlight — “Academia de mofturi și alte răceli”',
      },
    ],
  },
];

export const ARCHIVE_SHOWS: DemoShow[] = [
  {
    id: '22222222-2222-4222-8222-222222222201',
    slug: 'nastratin-hogea',
    title: 'Nastratin Hogea',
    subtitle: 'Adaptare după „Năzdrăvăniile lui Nastratin Hogea” de Anton Pann',
    subtitleEn: 'Adapted from “Năzdrăvăniile lui Nastratin Hogea” by Anton Pann',
    synopsis:
      'Un spectacol savuros plin de tâlc, umor oriental și înțelepciune populară după Anton Pann, în care Nastratin Hogea și personajele sale transformă încurcăturile vieții de zi cu zi într-o poveste plină de culoare și haz.',
    synopsisEn:
      'A spirited production rich in wit, folk wisdom, and vibrant humour after Anton Pann, where Nastratin Hogea turns everyday predicaments into colourful stage comedy.',
    director: 'Regia: Gabriela Lovin',
    directorEn: 'Directed by Gabriela Lovin',
    durationMinutes: 100,
    maskVariant: 'comedy',
    posterUrl: '/images/posters/nastratin-hogea.jpg',
    isArchive: true,
    nextDate: '2025-03-15T19:00:00+02:00',
    timeTbd: true,
    venue: 'Casa de Cultură a Studenților Galați',
    cast: [
      { actor: 'Andrei Chirilă', role: 'Nastratin' },
      { actor: 'Antonia Lupu', role: 'Esra' },
      { actor: 'Rian Niculeț', role: 'Mehmet Ali' },
      { actor: 'Ștefania Ghenea', role: 'Raya' },
      { actor: 'Sebastian Chirilă', role: 'Mustafa' },
      { actor: 'Matei Muscă', role: 'Selim' },
      { actor: 'Andreea Mihalea', role: 'Seida' },
      { actor: 'Alina Ioniță', role: 'Bahar Ylmaz' },
      { actor: 'Munteanu Ioana', role: 'Ella' },
      { actor: 'Chirilă Sebastian', role: 'Aslan' },
      { actor: 'Cristina Totolici', role: 'Fatma' },
      { actor: 'Iulia Artene', role: 'Leila' },
      { actor: 'Maria Boldeanu', role: 'Aigul' },
      { actor: 'Lucian Bogatu', role: 'Abdulah' },
      { actor: 'Daniel Boldeanu', role: 'Ahmed Pașa' },
      { actor: 'Maria Constantinescu', role: 'Iasmin' },
      { actor: 'Streșină Raluca și Enicov Daria', role: 'Servitoare' },
    ],
    photos: [
      {
        url: '/images/shows/nastratin-1.jpg',
        caption: 'Nastratin Hogea — Scenă de ansamblu la curtea lui Nastratin',
        captionEn: 'Nastratin Hogea — Ensemble scene at Nastratin’s court',
      },
      {
        url: '/images/shows/nastratin-2.jpg',
        caption: 'În casa lui Nastratin — Scenă de cuplu',
        captionEn: 'At Nastratin’s home — Stage scene',
      },
      {
        url: '/images/shows/nastratin-3.jpg',
        caption: 'Dans oriental și costume de epocă — „Nastratin Hogea”',
        captionEn: 'Oriental dance and period costumes — “Nastratin Hogea”',
      },
    ],
  },
  {
    id: '22222222-2222-4222-8222-222222222202',
    slug: 'taverna-lui-zeus',
    title: 'Taverna lui Zeus',
    subtitle: '„Procesul lui Prometeu” · Adaptare după „Legendele Olimpului” de Alexandru Mitru',
    subtitleEn: '“The Trial of Prometheus” · Adapted from Alexandru Mitru’s “Legendele Olimpului”',
    synopsis:
      'Spectacol-eveniment dedicat Zilei Naționale a Republicii Elene („Procesul lui Prometeu”), adaptat de Gabriela Lovin după „Legendele Olimpului” de Alexandru Mitru, cu participarea extraordinară a Ansamblului de Dansuri Tradiționale Grecești OLYMPOS și OLYMPOS Jr. ale Comunității Elene Galați.',
    synopsisEn:
      'A special event production dedicated to the National Day of the Hellenic Republic (“The Trial of Prometheus”), adapted by Gabriela Lovin from Alexandru Mitru’s “Legendele Olimpului”, featuring the OLYMPOS and OLYMPOS Jr. Traditional Greek Dance Ensembles of the Greek Community of Galați.',
    director: 'Regia: Gabriela Lovin',
    directorEn: 'Directed by Gabriela Lovin',
    durationMinutes: 95,
    maskVariant: 'comedy',
    posterUrl: '/images/posters/taverna-lui-zeus.jpg',
    isArchive: true,
    nextDate: '2025-03-25T19:00:00+02:00',
    timeTbd: true,
    venue: 'Casa de Cultură a Studenților Galați',
    cast: [
      { actor: 'Artene Iulia', role: 'Distribuție' },
      { actor: 'Adămiță Robert', role: 'Distribuție' },
      { actor: 'Boldeanu Daniel', role: 'Distribuție' },
      { actor: 'Cristea Daria', role: 'Distribuție' },
      { actor: 'Chirilă Andrei', role: 'Distribuție' },
      { actor: 'Chirilă Sebastian', role: 'Distribuție' },
      { actor: 'Constantinescu Maria', role: 'Distribuție' },
      { actor: 'Dobre Daria', role: 'Distribuție' },
      { actor: 'Enicov Daria', role: 'Distribuție' },
      { actor: 'Grigore Denisa', role: 'Distribuție' },
      { actor: 'Gafton Antonia', role: 'Distribuție' },
      { actor: 'Hulea Laura', role: 'Distribuție' },
      { actor: 'Ioniță Alina', role: 'Distribuție' },
      { actor: 'Lupu Antonia', role: 'Distribuție' },
      { actor: 'Munteanu Ioana', role: 'Distribuție' },
      { actor: 'Muscă Matei', role: 'Distribuție' },
      { actor: 'Mihalea Andreea', role: 'Distribuție' },
      { actor: 'Niculeț Rian', role: 'Distribuție' },
      { actor: 'Popa Bianca', role: 'Distribuție' },
      { actor: 'Streșină Raluca', role: 'Distribuție' },
      { actor: 'Totolici Cristina', role: 'Distribuție' },
    ],
    photos: [
      {
        url: '/images/shows/taverna-1.jpg',
        caption: 'Taverna lui Zeus — Scenă cu marionetă din stagiunea 2024-2025',
        captionEn: 'Taverna lui Zeus — Puppet stage scene from the 2024-2025 season',
      },
      {
        url: '/images/shows/taverna-2.jpg',
        caption: 'Taverna lui Zeus — Moment de ansamblu pe scenă',
        captionEn: 'Taverna lui Zeus — Ensemble stage moment',
      },
      {
        url: '/images/shows/taverna-3.jpg',
        caption: 'Taverna lui Zeus — Păpușarul și marioneta',
        captionEn: 'Taverna lui Zeus — The puppeteer and the marionette',
      },
    ],
  },
  {
    id: '22222222-2222-4222-8222-222222222203',
    slug: 'o-nunta-incurcata',
    title: 'O nuntă încurcată',
    subtitle: 'De Shalom Aleheim · Stagiunea 2024-2025',
    subtitleEn: 'By Shalom Aleichem · 2024-2025 Season',
    synopsis:
      'Spectacol-eveniment de Shalom Aleheim, dedicat Zilei Solidarității și Prieteniei dintre România și Statul Israel, prezentat pe scena Casei de Cultură a Studenților Galați sub regia Gabrielei Lovin.',
    synopsisEn:
      'A special event production by Shalom Aleichem dedicated to the Day of Solidarity and Friendship between Romania and the State of Israel, staged at Casa de Cultură a Studenților Galați and directed by Gabriela Lovin.',
    director: 'Regia: Gabriela Lovin',
    directorEn: 'Directed by Gabriela Lovin',
    durationMinutes: 95,
    maskVariant: 'comedy',
    posterUrl: '/images/posters/o-nunta-incurcata.jpg',
    isArchive: true,
    nextDate: '2025-02-15T19:00:00+02:00',
    timeTbd: true,
    venue: 'Casa de Cultură a Studenților Galați',
    cast: [
      { actor: 'Georgiana Manase', role: 'Consultant tradiții și obiceiuri' },
      { actor: 'Artene Iuliana-Georgiana', role: 'Distribuție' },
      { actor: 'Adămiță Robert-Iulian', role: 'Distribuție' },
      { actor: 'Boldeanu Daniel', role: 'Distribuție' },
      { actor: 'Boldeanu Elena Raisa', role: 'Distribuție' },
      { actor: 'Chirilă Andrei-Cosmin', role: 'Distribuție' },
      { actor: 'Chirilă Sebastian-Alexandru', role: 'Distribuție' },
      { actor: 'Cristea Daria-Ioana', role: 'Distribuție' },
      { actor: 'Dobre Daria-Cristina', role: 'Distribuție' },
      { actor: 'Enicov Daria', role: 'Distribuție' },
      { actor: 'Grigore Denisa-Andreea', role: 'Distribuție' },
      { actor: 'Hulea Laura-Ștefania', role: 'Distribuție' },
      { actor: 'Ioniță Alina-Andreea', role: 'Distribuție' },
      { actor: 'Lupu Antonia-Maria', role: 'Distribuție' },
      { actor: 'Mihalea Andreea-Emilia', role: 'Distribuție' },
      { actor: 'Munteanu Ioana', role: 'Distribuție' },
      { actor: 'Muscă Matei-Mihai', role: 'Distribuție' },
      { actor: 'Niculeț Rian-Mario', role: 'Distribuție' },
      { actor: 'Popa Bianca-Iuliana', role: 'Distribuție' },
      { actor: 'Streșină Raluca-Mariana', role: 'Distribuție' },
      { actor: 'Totolici Cristina-Oana', role: 'Distribuție' },
    ],
    photos: [
      {
        url: '/images/shows/nunta-1.jpg',
        caption: 'O nuntă încurcată — Scenă de ansamblu pe scenă',
        captionEn: 'O nuntă încurcată — Ensemble stage scene',
      },
      {
        url: '/images/shows/nunta-2.jpg',
        caption: 'Moment comic — „O nuntă încurcată”',
        captionEn: 'Comedy moment — “O nuntă încurcată”',
      },
      {
        url: '/images/shows/nunta-3.jpg',
        caption: 'Dialog în lumină verde — Stagiunea 2024-2025',
        captionEn: 'Stage dialogue — 2024-2025 Season',
      },
    ],
  },
  {
    id: '22222222-2222-4222-8222-222222222204',
    slug: 'domnia-sau-alte-treburi-de-imparat',
    title: 'Domnia sau alte treburi de împărat',
    subtitle: 'Adaptare după textele lui G. Călinescu · Stagiunea 2023-2024',
    subtitleEn: 'Adapted from works by G. Călinescu · 2023-2024 Season',
    synopsis:
      'Spectacol satiric adaptat după textele lui G. Călinescu, prezentat de Asociația „Teatrul pentru copii și tineret Absolut” și Trupa de Teatru „De ce Ficatul?” pe scena Casei de Cultură a Studenților Galați.',
    synopsisEn:
      'A satirical production adapted from texts by G. Călinescu, presented by Asociația “Teatrul pentru copii și tineret Absolut” and Trupa de Teatru “De ce Ficatul?” at Casa de Cultură a Studenților Galați.',
    director: 'Regia: Gabriela Lovin',
    directorEn: 'Directed by Gabriela Lovin',
    durationMinutes: 95,
    maskVariant: 'comedy',
    posterUrl: '/images/posters/domnia-sau-alte-treburi-de-imparat.jpg',
    isArchive: true,
    nextDate: '2024-05-15T19:00:00+03:00',
    timeTbd: true,
    venue: 'Casa de Cultură a Studenților Galați',
    cast: [
      { actor: 'Artene Iulia', role: 'Distribuție' },
      { actor: 'Boldeanu Daniel', role: 'Distribuție' },
      { actor: 'Boldeanu Elena', role: 'Distribuție' },
      { actor: 'Boldeanu Maria', role: 'Distribuție' },
      { actor: 'Cristea Daria', role: 'Distribuție' },
      { actor: 'Chirilă Andrei', role: 'Distribuție' },
      { actor: 'Chirilă Sebastian', role: 'Distribuție' },
      { actor: 'Dobre Daria', role: 'Distribuție' },
      { actor: 'Enicov Daria', role: 'Distribuție' },
      { actor: 'Gafton Antonia', role: 'Distribuție' },
      { actor: 'Grigore Denisa', role: 'Distribuție' },
      { actor: 'Hulea Laura', role: 'Distribuție' },
      { actor: 'Ioniță Alina', role: 'Distribuție' },
      { actor: 'Lupu Antonia', role: 'Distribuție' },
      { actor: 'Mihalea Andreea', role: 'Distribuție' },
      { actor: 'Munteanu Ioana', role: 'Distribuție' },
      { actor: 'Muscă Matei', role: 'Distribuție' },
      { actor: 'Niculeț Rian', role: 'Distribuție' },
      { actor: 'Totolici Cristina', role: 'Distribuție' },
      { actor: 'Vasile Alin', role: 'Distribuție' },
    ],
    photos: [
      {
        url: '/images/shows/domnia-1.jpg',
        caption: 'Domnia sau alte treburi de împărat — Confruntare la curtea împărătească',
        captionEn: 'Domnia sau alte treburi de împărat — Confrontation at the imperial court',
      },
      {
        url: '/images/shows/domnia-2.jpg',
        caption: 'Domnia sau alte treburi de împărat — Scenă pe tronul roșu',
        captionEn: 'Domnia sau alte treburi de împărat — Red throne stage scene',
      },
      {
        url: '/images/shows/domnia-3.jpg',
        caption: 'Domnia sau alte treburi de împărat — Moment solo sub reflector',
        captionEn: 'Domnia sau alte treburi de împărat — Solo moment under the spotlight',
      },
    ],
  },
  {
    id: '22222222-2222-4222-8222-222222222205',
    slug: 'buna-seara-domnule-caragiale',
    title: 'Bună seara, domnule Caragiale',
    subtitle: 'Gala Absolut · Exerciții de improvizație · Stagiunea 2024-2025',
    subtitleEn: 'Gala Absolut · Improvisation Exercises · 2024-2025 Season',
    synopsis:
      'Spectacol prezentat în cadrul Galei Absolut de Trupa „De ce Ficatul?” și Asociația de Teatru Absolut — exerciții de improvizație și momente scenice inspirate din universul lui I.L. Caragiale, sub regia Gabrielei Lovin.',
    synopsisEn:
      'Presented at Gala Absolut by Trupa “De ce Ficatul?” and Asociația de Teatru Absolut — lively improvisation exercises and stage scenes inspired by I.L. Caragiale’s world, directed by Gabriela Lovin.',
    director: 'Regia: Gabriela Lovin',
    directorEn: 'Directed by Gabriela Lovin',
    durationMinutes: 90,
    maskVariant: 'comedy',
    posterUrl: '/images/posters/buna-seara-domnule-caragiale.jpg',
    isArchive: true,
    nextDate: '2025-05-15T19:00:00+03:00',
    timeTbd: true,
    venue: 'Casa de Cultură a Studenților Galați',
    cast: [
      { actor: 'Trupa Absolut & Trupa „De ce Ficatul?”', role: 'Exerciții de improvizație' },
    ],
    photos: [
      {
        url: '/images/shows/caragiale-1.jpg',
        caption: 'Bună seara, domnule Caragiale — Lectură în salon',
        captionEn: 'Bună seara, domnule Caragiale — Drawing-room scene',
      },
      {
        url: '/images/shows/caragiale-2.jpg',
        caption: 'Bună seara, domnule Caragiale — Scenă la tribunal',
        captionEn: 'Bună seara, domnule Caragiale — Courtroom scene',
      },
      {
        url: '/images/shows/caragiale-3.jpg',
        caption: 'Bună seara, domnule Caragiale — Moment de ansamblu pe scenă',
        captionEn: 'Bună seara, domnule Caragiale — Ensemble stage moment',
      },
    ],
  },
  {
    id: '22222222-2222-4222-8222-222222222206',
    slug: 'jocul-cu-nemurirea',
    title: 'Jocul cu Nemurirea',
    subtitle: 'Adaptare după „Ivan Turbincă” de Ion Creangă · Stagiunea 2022-2023',
    subtitleEn: 'Adapted from “Ivan Turbincă” by Ion Creangă · 2022-2023 Season',
    synopsis:
      'Adaptare de Gabriela Lovin după basmul „Ivan Turbincă” de Ion Creangă — un spectacol de Gabi Lovin și Daniel Divrician, prezentat de Trupa Absolut în stagiunea 2022-2023.',
    synopsisEn:
      'Adapted by Gabriela Lovin from Ion Creangă’s folktale “Ivan Turbincă” — a production by Gabi Lovin and Daniel Divrician, staged by Trupa Absolut in the 2022-2023 season.',
    director: 'Regia: Gabriela Lovin',
    directorEn: 'Directed by Gabriela Lovin',
    durationMinutes: 90,
    maskVariant: 'comedy',
    posterUrl: '/images/posters/jocul-cu-nemurirea.jpg',
    isArchive: true,
    nextDate: '2023-05-15T19:00:00+03:00',
    timeTbd: true,
    venue: 'Casa de Cultură a Studenților Galați',
    cast: [
      { actor: 'Niculeț Rian', role: 'Distribuție' },
      { actor: 'Boldeanu Daniel', role: 'Distribuție' },
      { actor: 'Totolici Cristina', role: 'Distribuție' },
      { actor: 'Boldeanu Elena', role: 'Distribuție' },
      { actor: 'Tabuș Marian', role: 'Distribuție' },
      { actor: 'Grigore Denisa', role: 'Distribuție' },
      { actor: 'Spătaru George', role: 'Distribuție' },
      { actor: 'Chirilă Carmen', role: 'Distribuție' },
      { actor: 'Chelici Georgiana', role: 'Distribuție' },
      { actor: 'Ioniță Alina', role: 'Distribuție' },
      { actor: 'Lupu Antonia', role: 'Distribuție' },
      { actor: 'Buhociu Denissa', role: 'Distribuție' },
      { actor: 'Chirilă Andrei', role: 'Distribuție' },
      { actor: 'Chelici Andreea', role: 'Distribuție' },
      { actor: 'Gafton Antonia', role: 'Distribuție' },
      { actor: 'Marcu Nicoleta', role: 'Distribuție' },
      { actor: 'Streașină Raluca', role: 'Distribuție' },
      { actor: 'Codrescu Dragoș', role: 'Distribuție' },
      { actor: 'Grecu Daria', role: 'Distribuție' },
      { actor: 'Boldeanu Maria', role: 'Distribuție' },
    ],
    photos: [
      {
        url: '/images/shows/jocul-1.jpg',
        caption: 'Jocul cu Nemurirea — Întâlnire între lumi pe scenă',
        captionEn: 'Jocul cu Nemurirea — Encounter between worlds on stage',
      },
      {
        url: '/images/shows/jocul-2.jpg',
        caption: 'Jocul cu Nemurirea — Echipa din culise înainte de intrarea în scenă',
        captionEn: 'Jocul cu Nemurirea — Backstage cast before going on stage',
      },
      {
        url: '/images/shows/jocul-3.jpg',
        caption: 'Jocul cu Nemurirea — Moment de ansamblu cu ceasul timpului',
        captionEn: 'Jocul cu Nemurirea — Ensemble stage moment beneath the clock',
      },
    ],
  },
  {
    id: '22222222-2222-4222-8222-222222222207',
    slug: 'doctor-fara-voie',
    title: 'Doctor fără voie',
    subtitle: 'Adaptare liberă după J.B.P. Molière · Trupa Absolut & Trupa 30+',
    subtitleEn: 'Free adaptation after J.B.P. Molière · Trupa Absolut & Trupa 30+',
    synopsis:
      'Adaptare liberă de Gabriela Lovin după textul lui J.B.P. Molière — un spectacol de Gabi Lovin și Daniel Divrician, realizat de Trupa Absolut împreună cu „Trupa 30+” Clubul de Teatru a C.A.R. Pensionari.',
    synopsisEn:
      'A free adaptation by Gabriela Lovin after J.B.P. Molière — a production by Gabi Lovin and Daniel Divrician, staged by Trupa Absolut together with “Trupa 30+” Theatre Club of C.A.R. Pensionari.',
    director: 'Regia: Gabriela Lovin',
    directorEn: 'Directed by Gabriela Lovin',
    durationMinutes: 90,
    maskVariant: 'comedy',
    posterUrl: '/images/posters/doctor-fara-voie.jpg',
    isArchive: true,
    nextDate: '2023-06-15T19:00:00+03:00',
    timeTbd: true,
    venue: 'Casa de Cultură a Studenților Galați',
    cast: [
      { actor: 'Chirilă Andrei', role: 'Trupa Absolut' },
      { actor: 'Codrescu Dragoș', role: 'Trupa Absolut' },
      { actor: 'Chirilă Carmen', role: 'Trupa Absolut' },
      { actor: 'Buhociu Denissa', role: 'Trupa Absolut' },
      { actor: 'Chelici Georgiana', role: 'Trupa Absolut' },
      { actor: 'Grigore Denisa', role: 'Trupa Absolut' },
      { actor: 'Chelici Andreea', role: 'Trupa Absolut' },
      { actor: 'Marcu Nicoleta', role: 'Trupa Absolut' },
      { actor: 'Bogatu Lucian', role: 'Trupa Absolut' },
      { actor: 'Tănase Elena', role: 'Trupa 30+ C.A.R. Pensionari' },
      { actor: 'Stoean Georgeta', role: 'Trupa 30+ C.A.R. Pensionari' },
      { actor: 'Lupoae Roxana', role: 'Trupa 30+ C.A.R. Pensionari' },
      { actor: 'Băcanu Roxana', role: 'Trupa 30+ C.A.R. Pensionari' },
    ],
    photos: [
      {
        url: '/images/shows/doctor-1.jpg',
        caption: 'Doctor fără voie — Dialog sub baldachin',
        captionEn: 'Doctor fără voie — Dialogue beneath the canopy',
      },
      {
        url: '/images/shows/doctor-2.jpg',
        caption: 'Doctor fără voie — Scenă comică cu pălăria',
        captionEn: 'Doctor fără voie — Comedic hat scene',
      },
      {
        url: '/images/shows/doctor-3.jpg',
        caption: 'Doctor fără voie — Moment pe scenă printre cortinele roșii',
        captionEn: 'Doctor fără voie — Stage moment among the red curtains',
      },
    ],
  },
];
