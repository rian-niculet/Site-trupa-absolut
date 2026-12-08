export type Locale = 'ro' | 'en';

export const TRANSLATIONS = {
  ro: {
    brandSubtitle: 'Teatru · Artă · Spectacol',
    nav: {
      repertoire: 'Repertoriu',
      team: 'Echipa',
      history: 'Istoric',
      contact: 'Contact',
      about: 'Despre Trupă',
      shows: 'Spectacole',
      admin: 'Admin',
      logout: 'Ieșire',
      menuOpen: 'Deschide meniul',
      menuClose: 'Închide meniul',
    },
    hero: {
      seasonPill: 'Stagiunea 2026-2027 — Întoarcerea la clasicism',
      titleStart: 'Unde',
      titleAccent: 'Masca',
      titleEnd: 'Devine Adevăr Scenic',
      descriptionPrefix: 'Trupa Absolut',
      descriptionBody:
        'este o trupă de tineri uniți de o pasiune sinceră pentru teatru, care aduc pe scenă clasicismul, umorul și emoția vie în fiecare spectacol.',
      ctaShows: 'Descoperă Spectacolele',
      ctaManifesto: 'Manifest Artistic',
    },
    repertoire: {
      eyebrow: 'Repertoriu Activ',
      headingStart: 'Spectacole în',
      headingAccent: 'Scenă',
      hintPrefix: 'Apasă pe fiecare spectacol pentru',
      hintStrong: 'descrierea completă, galeria foto și distribuție',
      previewBannerStrong: 'Mod Previzualizare:',
      previewBannerBody:
        'Spectacolele și locurile de fotografii pot fi editate direct în cod sau din panoul /admin după conectarea bazei de date.',
      genres: {
        comedy: 'Comedie',
        tragedy: 'Dramă',
        duet: 'Teatru absurd',
      },
      photoCountLabel: 'cadre foto',
      castCountLabel: 'roluri distribuție',
      ctaDetails: 'Descriere, Poze & Distribuție',
      timeTbdSuffix: 'Ora urmează să fie anunțată',
      minutes: 'min',
    },
    showDetail: {
      back: 'Înapoi la Repertoriu',
      backToHistory: 'Înapoi la Istoric',
      descriptionHeading: 'Descrierea Spectacolului',
      galleryHeading: 'Galerie Foto',
      photoSlot: 'Spațiu Fotografie',
      photoHint: 'Adaugă imaginea din /admin sau în public/images/shows/',
      castHeading: 'Distribuție',
      directorLabel: 'Regie Artistică',
      castSearchPlaceholder: 'Caută actor sau rol (ex. Niculeț)...',
      castSearchClear: 'Șterge căutarea',
      castSearchReset: 'Resetează filtrul',
      castSearchEmpty: 'Niciun rezultat în distribuție pentru',
      shareShow: 'Distribuie',
      linkCopied: 'Link copiat!',
      addToCalendar: 'Adaugă în Calendar',
      backToTop: 'Înapoi sus',
    },
    manifesto: [
      {
        eyebrow: '01 · Pasiune & Tinerețe',
        title: 'O Trupă de Tineri',
        body: 'Suntem o trupă de tineri cu o pasiune autentică pentru teatru, care transformăm fiecare repetiție și spectacol într-o poveste trăită cu toată energia pe scenă.',
      },
      {
        eyebrow: '02 · Scenă & Oameni',
        title: 'Poze & Distribuție',
        body: 'Fiecare spectacol are pagina sa dedicată cu descriere artistică, galerie fotografică și distribuția completă sub regia Gabrielei Lovin.',
      },
      {
        eyebrow: '03 · Casa Noastră',
        title: 'Teatru în Galați',
        body: 'Ne întâlnim cu publicul pe scena Casei de Cultură a Studenților Galați, aducând împreună energia tinereții și respectul pentru marile texte clasice.',
      },
    ],
    team: {
      eyebrow: 'Conducere & Oameni',
      headingStart: 'Echipa',
      intro:
        'Structura de conducere a trupei. Membrii echipei și distribuțiile complete vor fi actualizate pe măsură ce începe stagiunea.',
      roleLabel: 'Rol în trupă',
      membersHeading: 'Membrii Trupei',
      membersIntro: 'Tinerii actori care dau viață spectacolelor Trupei Absolut.',
      roles: [
        {
          role: 'Președinte',
          name: 'Urmează să fie adăugat',
          description:
            'Coordonarea generală a Trupei Absolut, viziunea strategică a stagiunii și reprezentarea trupei în parteneriate culturale.',
        },
        {
          role: 'Vicepreședinte',
          name: 'Urmează să fie adăugat',
          description:
            'Organizarea repetițiilor, managementul producțiilor scenice și coordonarea echipei artistice și tehnice.',
        },
        {
          role: 'Secretară',
          name: 'Grigore Denisa Andreea',
          description:
            'Gestionarea documentelor, a comunicării interne și a evidenței activităților și membrilor trupei.',
          photoUrl: '/images/team/grigore-denisa-andreea.jpg',
        },
      ],
      formerHeading: 'Foști Membri',
      formerIntro: 'Cei care au făcut parte din Trupa Absolut și au contribuit la poveștile de pe scenă.',
      formerEmpty: 'Lista foștilor membri urmează să fie completată.',
    },
    history: {
      eyebrow: 'Arhivă & Stagiuni',
      headingStart: 'Istoricul',
      intro:
        'Selectează o stagiune de mai jos pentru a deschide spectacolele și momentele ei definitorii.',
      seasons: [
        {
          id: '2026-2027',
          season: 'Stagiunea 2026-2027',
          theme: 'Întoarcerea la clasicism',
          summary:
            'Stagiunea actuală sub regia Gabrielei Lovin, jucată pe scena Casei de Cultură a Studenților Galați — o întâlnire între comedia populară, drama clasică și teatrul absurd.',
          productions: [
            {
              title: 'Dracii au talent',
              note: 'Adaptare după „Dănilă Prepeleac” · Comedie · Regia: Gabriela Lovin',
              slug: 'dracii-au-talent',
            },
            {
              title: 'Baltagul',
              note: 'Adaptare după „Baltagul” · Dramă · Regia: Gabriela Lovin',
              slug: 'baltagul',
            },
            {
              title: 'Academia de mofturi și alte răceli',
              note: 'Adaptare după I.L. Caragiale și Eugène Ionesco · Teatru absurd · Regia: Gabriela Lovin',
              slug: 'academia-de-mofturi-si-alte-raceli',
            },
          ],
        },
        {
          id: '2025-2026',
          season: 'Stagiunea 2025-2026',
          theme: 'Arhivă & Repere Scenice',
          summary:
            'Producțiile Trupei Absolut din stagiunea 2025-2026, prezentate pe scena Casei de Cultură a Studenților Galați.',
          productions: [
            {
              title: 'Dracii au talent',
              note: 'Adaptare după „Dănilă Prepeleac” · Comedie · Regia: Gabriela Lovin',
              slug: 'dracii-au-talent',
            },
            {
              title: 'Baltagul',
              note: 'Adaptare după „Baltagul” · Dramă · Regia: Gabriela Lovin',
              slug: 'baltagul',
            },
          ],
        },
        {
          id: '2024-2025',
          season: 'Stagiunea 2024-2025',
          theme: 'Repertoriu & Experiment',
          summary: 'Producțiile Trupei Absolut din stagiunea 2024-2025.',
          productions: [
            {
              title: 'Taverna lui Zeus',
              note: '„Procesul lui Prometeu” · Stagiunea 2024-2025 · Regia: Gabriela Lovin',
              slug: 'taverna-lui-zeus',
            },
            {
              title: 'O nuntă încurcată',
              note: 'De Shalom Aleheim · Stagiunea 2024-2025 · Regia: Gabriela Lovin',
              slug: 'o-nunta-incurcata',
            },
            {
              title: 'Nastratin Hogea',
              note: 'Adaptare după Anton Pann · Regia: Gabriela Lovin',
              slug: 'nastratin-hogea',
            },
            {
              title: 'Bună seara, domnule Caragiale',
              note: 'Gala Absolut · Exerciții de improvizație · Regia: Gabriela Lovin',
              slug: 'buna-seara-domnule-caragiale',
            },
          ],
        },
        {
          id: '2023-2024',
          season: 'Stagiunea 2023-2024',
          theme: 'Primele Premii & Scene',
          summary:
            'Producțiile și momentele scenice ale Trupei Absolut din stagiunea 2023-2024.',
          productions: [
            {
              title: 'Domnia sau alte treburi de împărat',
              note: 'Adaptare după textele lui G. Călinescu · Regia: Gabriela Lovin',
              slug: 'domnia-sau-alte-treburi-de-imparat',
            },
          ],
        },
        {
          id: '2022-2023',
          season: 'Începuturile Trupei Absolut',
          theme: 'Stagiunea 2022-2023',
          summary:
            'Producțiile și momentele scenice ale Trupei Absolut din stagiunea 2022-2023.',
          productions: [
            {
              title: 'Și totuși... femeia',
              note: 'Adaptare după I.L. Caragiale, Eugen Ionesco, A.P. Cehov · Stagiunea 2022-2023 · Regia: Gabriela Lovin',
              slug: 'si-totusi-femeia',
            },
            {
              title: 'Jocul cu Nemurirea',
              note: 'Adaptare după „Ivan Turbincă” de Ion Creangă · Stagiunea 2022-2023 · Regia: Gabriela Lovin',
              slug: 'jocul-cu-nemurirea',
            },
            {
              title: 'Doctor fără voie',
              note: 'Adaptare liberă după J.B.P. Molière · Trupa Absolut & Trupa 30+ · Regia: Gabriela Lovin',
              slug: 'doctor-fara-voie',
            },
          ],
        },
      ],
    },
    contact: {
      eyebrow: 'Scenă & Legătură',
      headingStart: 'Contact',
      intro:
        'Pentru invitații la festivaluri, parteneriate culturale, colaborări sau informații despre spectacolele Trupei Absolut.',
      venueTitle: 'Casa de Cultură a Studenților Galați',
      venueSubtitle: 'Locul repetițiilor și reprezentațiilor noastre din Galați.',
      openMaps: 'Deschide în Google Maps',
      channelsTitle: 'Telefon & Rețele Sociale',
      channelsBody:
        'Ne poți contacta telefonic sau ne poți urmări pe paginile oficiale ale trupei.',
      phonesLabel: 'Numere de telefon',
      phonesEmpty: 'Numerele de telefon urmează să fie adăugate.',
      socialLabel: 'Rețele de socializare',
      socialEmpty: 'Linkurile către rețelele de socializare urmează să fie adăugate.',
      ctaRepertoire: 'Vezi Repertoriul',
      ctaTeam: 'Cunoaște Echipa',
    },
    footer: {
      tagline:
        'Trupă de tineri cu pasiune pentru teatru — spectacole clasice, comedie și dramă pe scena din Galați.',
      quickLinksTitle: 'Navigare',
      contactTitle: 'Scenă & Contact',
      venueLabel: 'Casa de Cultură a Studenților Galați',
      mapsHint: 'Vezi pe Google Maps',
      socialHint: 'Numerele de telefon și rețelele de socializare pot fi completate oricând.',
      privacy: 'Politica de Confidențialitate',
      cookieSettings: 'Setări Cookie-uri (GDPR)',
    },
    gdpr: {
      bannerTitle: 'Respectăm confidențialitatea dumneavoastră (GDPR)',
      bannerBody:
        'Folosim cookie-uri strict esențiale (HttpOnly) pentru autentificare, securitate și funcționarea site-ului. Scripturile de analiză și marketing rămân blocate până la acordul dumneavoastră explicit.',
      customize: 'Personalizează',
      essentialOnly: 'Doar esențiale',
      acceptAll: 'Acceptă toate',
      modalTitle: 'Preferințe Cookie-uri',
      essentialTitle: 'Strict Esențiale (Întotdeauna active)',
      essentialBody:
        'Cookie-uri HttpOnly / Secure / SameSite pentru sesiuni, protecție anti-abuz și securitatea aplicației.',
      activeBadge: 'Activ',
      analyticsTitle: 'Analiză & Performanță',
      analyticsBody:
        'Ne ajută să înțelegem interesul pentru spectacole. Blocat implicit până la activare.',
      marketingTitle: 'Marketing & Campanii Culturale',
      marketingBody:
        'Permite afișarea premierelor și turneelor relevante. Blocat implicit până la activare.',
      rejectNonEssential: 'Refuză neesențiale',
      savePrefs: 'Salvează preferințele',
    },
  },
  en: {
    brandSubtitle: 'Theatre · Art · Stage',
    nav: {
      repertoire: 'Repertoire',
      team: 'Team',
      history: 'History',
      contact: 'Contact',
      about: 'About Us',
      shows: 'Shows',
      admin: 'Admin',
      logout: 'Sign out',
      menuOpen: 'Open menu',
      menuClose: 'Close menu',
    },
    hero: {
      seasonPill: '2026-2027 Season — Return to Classicism',
      titleStart: 'Where the',
      titleAccent: 'Mask',
      titleEnd: 'Becomes Scenic Truth',
      descriptionPrefix: 'Trupa Absolut',
      descriptionBody:
        'is a troupe of young artists united by a genuine passion for theatre, bringing classicism, humour, and raw emotion to the stage in every performance.',
      ctaShows: 'Explore Shows',
      ctaManifesto: 'Our Manifesto',
    },
    repertoire: {
      eyebrow: 'Active Repertoire',
      headingStart: 'Shows on',
      headingAccent: 'Stage',
      hintPrefix: 'Select any production for the',
      hintStrong: 'full description, photo gallery, and cast',
      previewBannerStrong: 'Preview Mode:',
      previewBannerBody:
        'Shows and photo gallery slots can be edited directly in code or from the /admin dashboard once the database is connected.',
      genres: {
        comedy: 'Comedy',
        tragedy: 'Drama',
        duet: 'Theatre of the Absurd',
      },
      photoCountLabel: 'photo slots',
      castCountLabel: 'cast roles',
      ctaDetails: 'Description, Photos & Cast',
      timeTbdSuffix: 'Time to be announced',
      minutes: 'min',
    },
    showDetail: {
      back: 'Back to Repertoire',
      backToHistory: 'Back to History',
      descriptionHeading: 'About the Production',
      galleryHeading: 'Photo Gallery',
      photoSlot: 'Photo Slot',
      photoHint: 'Add image via /admin or in public/images/shows/',
      castHeading: 'Cast & Crew',
      directorLabel: 'Stage Direction',
      castSearchPlaceholder: 'Search actor or role...',
      castSearchClear: 'Clear search',
      castSearchReset: 'Reset filter',
      castSearchEmpty: 'No cast members matching',
      shareShow: 'Share',
      linkCopied: 'Link copied!',
      addToCalendar: 'Add to Calendar',
      backToTop: 'Back to top',
    },
    manifesto: [
      {
        eyebrow: '01 · Passion & Youth',
        title: 'A Young Troupe',
        body: 'We are a group of young performers driven by an authentic passion for theatre, turning every rehearsal and show into a story lived wholeheartedly on stage.',
      },
      {
        eyebrow: '02 · Stage & Artists',
        title: 'Photos & Cast',
        body: 'Every show has its own dedicated page featuring an artistic description, photo gallery, and full cast directed by Gabriela Lovin.',
      },
      {
        eyebrow: '03 · Our Home',
        title: 'Theatre in Galați',
        body: 'We meet our audience on the stage of Casa de Cultură a Studenților Galați, uniting youthful energy with respect for timeless classic works.',
      },
    ],
    team: {
      eyebrow: 'Leadership & People',
      headingStart: 'The Team of',
      intro:
        'The leadership structure of the troupe. Full team members and cast lineups will be updated as the season unfolds.',
      roleLabel: 'Role in troupe',
      membersHeading: 'Troupe Members',
      membersIntro: 'The young actors bringing Trupa Absolut productions to life on stage.',
      roles: [
        {
          role: 'President',
          name: 'To be added',
          description:
            'Overall coordination of Trupa Absolut, strategic season vision, and representing the troupe in cultural partnerships.',
        },
        {
          role: 'Vice President',
          name: 'To be added',
          description:
            'Organising rehearsals, stage production management, and coordinating the artistic and technical team.',
        },
        {
          role: 'Secretary',
          name: 'Grigore Denisa Andreea',
          description:
            'Managing documents, internal communication, and records of the troupe’s activities and members.',
          photoUrl: '/images/team/grigore-denisa-andreea.jpg',
        },
      ],
      formerHeading: 'Former Members',
      formerIntro: 'Those who were part of Trupa Absolut and helped shape the stories on our stage.',
      formerEmpty: 'The list of former members will be added soon.',
    },
    history: {
      eyebrow: 'Archive & Seasons',
      headingStart: 'History of',
      intro:
        'Select a season below to explore its productions and defining milestones.',
      seasons: [
        {
          id: '2026-2027',
          season: '2026-2027 Season',
          theme: 'Return to Classicism',
          summary:
            'Our current season directed by Gabriela Lovin at Casa de Cultură a Studenților Galați — blending folk comedy, classic drama, and theatre of the absurd.',
          productions: [
            {
              title: 'Dracii au talent',
              note: 'Adaptation of “Dănilă Prepeleac” · Comedy · Directed by Gabriela Lovin',
              slug: 'dracii-au-talent',
            },
            {
              title: 'Baltagul',
              note: 'Adaptation of “Baltagul” · Drama · Directed by Gabriela Lovin',
              slug: 'baltagul',
            },
            {
              title: 'Academia de mofturi și alte răceli',
              note: 'Adaptation of I.L. Caragiale & Eugène Ionesco · Theatre of the Absurd · Directed by Gabriela Lovin',
              slug: 'academia-de-mofturi-si-alte-raceli',
            },
          ],
        },
        {
          id: '2025-2026',
          season: '2025-2026 Season',
          theme: 'Archive & Stage Highlights',
          summary:
            'Trupa Absolut productions from the 2025-2026 season, staged at Casa de Cultură a Studenților Galați.',
          productions: [
            {
              title: 'Dracii au talent',
              note: 'Adaptation of “Dănilă Prepeleac” · Comedy · Directed by Gabriela Lovin',
              slug: 'dracii-au-talent',
            },
            {
              title: 'Baltagul',
              note: 'Adaptation of “Baltagul” · Drama · Directed by Gabriela Lovin',
              slug: 'baltagul',
            },
          ],
        },
        {
          id: '2024-2025',
          season: '2024-2025 Season',
          theme: 'Repertoire & Experiment',
          summary: 'Trupa Absolut productions from the 2024-2025 season.',
          productions: [
            {
              title: 'Taverna lui Zeus',
              note: '“The Trial of Prometheus” · 2024-2025 Season · Directed by Gabriela Lovin',
              slug: 'taverna-lui-zeus',
            },
            {
              title: 'O nuntă încurcată',
              note: 'By Shalom Aleichem · 2024-2025 Season · Directed by Gabriela Lovin',
              slug: 'o-nunta-incurcata',
            },
            {
              title: 'Nastratin Hogea',
              note: 'Adapted from Anton Pann · Directed by Gabriela Lovin',
              slug: 'nastratin-hogea',
            },
            {
              title: 'Bună seara, domnule Caragiale',
              note: 'Gala Absolut · Improvisation Exercises · Directed by Gabriela Lovin',
              slug: 'buna-seara-domnule-caragiale',
            },
          ],
        },
        {
          id: '2023-2024',
          season: '2023-2024 Season',
          theme: 'First Awards & Stages',
          summary:
            'Productions and defining stage moments from the 2023-2024 season.',
          productions: [
            {
              title: 'Domnia sau alte treburi de împărat',
              note: 'Adapted from works by G. Călinescu · Directed by Gabriela Lovin',
              slug: 'domnia-sau-alte-treburi-de-imparat',
            },
          ],
        },
        {
          id: '2022-2023',
          season: 'Origins of Trupa Absolut',
          theme: '2022-2023 Season',
          summary:
            'Productions and stage moments of Trupa Absolut from the 2022-2023 season.',
          productions: [
            {
              title: 'Și totuși... femeia',
              note: 'Adapted from I.L. Caragiale, Eugène Ionesco, A.P. Chekhov · 2022-2023 Season · Directed by Gabriela Lovin',
              slug: 'si-totusi-femeia',
            },
            {
              title: 'Jocul cu Nemurirea',
              note: 'Adapted from “Ivan Turbincă” by Ion Creangă · 2022-2023 Season · Directed by Gabriela Lovin',
              slug: 'jocul-cu-nemurirea',
            },
            {
              title: 'Doctor fără voie',
              note: 'Free adaptation after J.B.P. Molière · Trupa Absolut & Trupa 30+ · Directed by Gabriela Lovin',
              slug: 'doctor-fara-voie',
            },
          ],
        },
      ],
    },
    contact: {
      eyebrow: 'Stage & Connection',
      headingStart: 'Contact',
      intro:
        'For festival invitations, cultural partnerships, collaborations, or enquiries about Trupa Absolut performances.',
      venueTitle: 'Casa de Cultură a Studenților Galați',
      venueSubtitle: 'Our home stage and rehearsal venue in Galați.',
      openMaps: 'Open in Google Maps',
      channelsTitle: 'Phone & Social Media',
      channelsBody:
        'Reach us by phone or follow Trupa Absolut on our official social channels.',
      phonesLabel: 'Phone Numbers',
      phonesEmpty: 'Phone numbers will be added shortly.',
      socialLabel: 'Social Media',
      socialEmpty: 'Social media links will be added shortly.',
      ctaRepertoire: 'Explore Repertoire',
      ctaTeam: 'Meet the Team',
    },
    footer: {
      tagline:
        'A young troupe passionate about theatre — classic plays, comedy, and drama on stage in Galați.',
      quickLinksTitle: 'Navigation',
      contactTitle: 'Venue & Contact',
      venueLabel: 'Casa de Cultură a Studenților Galați',
      mapsHint: 'Open in Google Maps',
      socialHint: 'Phone numbers and social media links can be added anytime.',
      privacy: 'Privacy Policy',
      cookieSettings: 'Cookie Settings (GDPR)',
    },
    gdpr: {
      bannerTitle: 'We respect your privacy (GDPR)',
      bannerBody:
        'We use strictly essential (HttpOnly) cookies for security and site operation. Analytics and marketing scripts stay blocked until you give explicit consent.',
      customize: 'Customise',
      essentialOnly: 'Essential only',
      acceptAll: 'Accept all',
      modalTitle: 'Cookie Preferences',
      essentialTitle: 'Strictly Essential (Always active)',
      essentialBody:
        'HttpOnly / Secure / SameSite cookies for sessions, abuse protection, and application security.',
      activeBadge: 'Active',
      analyticsTitle: 'Analytics & Performance',
      analyticsBody:
        'Helps us understand audience interest in our shows. Blocked by default until enabled.',
      marketingTitle: 'Marketing & Cultural Campaigns',
      marketingBody:
        'Enables relevant premiere and tour announcements. Blocked by default until enabled.',
      rejectNonEssential: 'Reject non-essential',
      savePrefs: 'Save preferences',
    },
  },
} as const;
