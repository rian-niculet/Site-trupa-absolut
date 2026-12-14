export interface TeamMemberItem {
  id: string;
  name: string;
  role: string;
  roleEn: string;
  photoUrl?: string;
  photoFit?: 'cover' | 'contain';
  note?: string;
  noteEn?: string;
  pinLast?: boolean;
}

export const LEADERSHIP_MEMBERS: TeamMemberItem[] = [
  {
    id: 'lovin-gabriela',
    name: 'Lovin Gabriela',
    role: 'Președinte',
    roleEn: 'President',
    photoUrl: '/images/team/lovin-gabriela.jpg',
    photoFit: 'contain',
  },
  {
    id: 'albu-alin',
    name: 'Albu Alin',
    role: 'Vicepreședinte',
    roleEn: 'Vice President',
    photoUrl: '/images/team/albu-alin.jpg',
  },
  {
    id: 'grigore-denisa-andreea',
    name: 'Grigore Denisa Andreea',
    role: 'Secretară',
    roleEn: 'Secretary',
    photoUrl: '/images/team/grigore-denisa-andreea.jpg',
  },
];

export const TEAM_MEMBERS: TeamMemberItem[] = [
  {
    id: 'costescu-sofia-maria',
    name: 'Costescu Sofia Maria',
    role: 'Membru',
    roleEn: 'Member',
    photoUrl: '/images/team/costescu-sofia-maria.jpg',
  },
  {
    id: 'popa-sorina-gabriela',
    name: 'Popa Sorina-Gabriela',
    role: 'Membru',
    roleEn: 'Member',
    photoUrl: '/images/team/popa-sorina-gabriela.jpg',
  },
  {
    id: 'anutoiu-micaela',
    name: 'Anuțoiu Micaela',
    role: 'Membru',
    roleEn: 'Member',
    photoUrl: '/images/team/anutoiu-micaela.jpg',
  },
  {
    id: 'spita-rebecca',
    name: 'Spiță Rebecca',
    role: 'Membru',
    roleEn: 'Member',
    photoUrl: '/images/team/spita-rebecca.jpg',
  },
  {
    id: 'ivascu-diana',
    name: 'Ivașcu Diana',
    role: 'Membru',
    roleEn: 'Member',
    photoUrl: '/images/team/ivascu-diana.jpg',
  },
  {
    id: 'pricop-maria-bianca',
    name: 'Pricop Maria Bianca',
    role: 'Membru',
    roleEn: 'Member',
    photoUrl: '/images/team/pricop-maria-bianca.jpg',
  },
  {
    id: 'turcu-alexandra-georgiana',
    name: 'Turcu Alexandra Georgiana',
    role: 'Membru',
    roleEn: 'Member',
    photoUrl: '/images/team/turcu-alexandra-georgiana.jpg',
  },
  {
    id: 'niculet-rian-mario',
    name: 'Niculeț Rian Mario',
    role: 'Membru',
    roleEn: 'Member',
    photoUrl: '/images/team/niculet-rian-mario.jpg',
  },
  {
    id: 'cristea-daria-ioana',
    name: 'Cristea Daria Ioana',
    role: 'Membru',
    roleEn: 'Member',
    photoUrl: '/images/team/cristea-daria-ioana.jpg',
  },
  {
    id: 'nicolau-rebeca-anamaria',
    name: 'Nicolau Rebeca Anamaria',
    role: 'Membru',
    roleEn: 'Member',
    photoUrl: '/images/team/nicolau-rebeca-anamaria.jpg',
  },
  {
    id: 'ursache-sofia',
    name: 'Ursache Sofia',
    role: 'Membru',
    roleEn: 'Member',
    photoUrl: '/images/team/ursache-sofia.jpg',
  },
  {
    id: 'caragata-fabiana',
    name: 'Caragață Fabiana',
    role: 'Membru',
    roleEn: 'Member',
    photoUrl: '/images/team/caragata-fabiana.jpg',
    photoFit: 'contain',
  },
  {
    id: 'munteanu-laura-valentina',
    name: 'Munteanu Laura Valentina',
    role: 'Membru',
    roleEn: 'Member',
    photoUrl: '/images/team/munteanu-laura-valentina.jpg',
  },
  {
    id: 'dumitran-alexandru-gabriel',
    name: 'Dumitran Alexandru Gabriel',
    role: 'Membru',
    roleEn: 'Member',
    photoUrl: '/images/team/dumitran-alexandru-gabriel.jpg',
  },
  {
    id: 'popa-bianca-iuliana',
    name: 'Popa Bianca Iuliana',
    role: 'Membru',
    roleEn: 'Member',
    photoUrl: '/images/team/popa-bianca-iuliana.jpg',
  },
  {
    id: 'gortan-claudia',
    name: 'Gorțan Claudia',
    role: 'Membru',
    roleEn: 'Member',
    photoUrl: '/images/team/gortan-claudia.jpg',
  },
  {
    id: 'chirila-sebastian',
    name: 'Chirilă Sebastian',
    role: 'Membru',
    roleEn: 'Member',
    photoUrl: '/images/team/chirila-sebastian.jpg',
  },
  {
    id: 'eustratiadis-theodora',
    name: 'Eustratiadis Theodora',
    role: 'Membru',
    roleEn: 'Member',
    photoUrl: '/images/team/eustratiadis-theodora.jpg',
  },
  {
    id: 'ionita-alina',
    name: 'Alina Ioniță',
    role: 'Membru',
    roleEn: 'Member',
    photoUrl: '/images/team/ionita-alina.jpg',
  },
  {
    id: 'dermengi-mihai-razvan',
    name: 'Dermengi Mihai Răzvan',
    role: 'Membru',
    roleEn: 'Member',
    photoUrl: '/images/team/dermengi-mihai-razvan.jpg',
  },
  {
    id: 'gheorghe-iulia-mihaela-daniela',
    name: 'Gheorghe Iulia Mihaela Daniela',
    role: 'Membru',
    roleEn: 'Member',
    photoUrl: '/images/team/gheorghe-iulia-mihaela-daniela.jpg',
  },
];

/** Former troupe members — add entries here with the same shape as TEAM_MEMBERS. */
export const FORMER_MEMBERS: TeamMemberItem[] = [
  {
    id: 'totolici-cristina-oana',
    name: 'Totolici Cristina Oana',
    role: 'Fost membru',
    roleEn: 'Former member',
    photoUrl: '/images/team/totolici-cristina-oana.jpg',
    note: 'Facultatea de Teatru — Universitatea Națională de Arte „George Enescu” Iași',
    noteEn: 'Faculty of Theatre — George Enescu National University of Arts Iași',
  },
  {
    id: 'denisa-ana-maria',
    name: 'Denisa Ana Maria',
    role: 'Fost membru',
    roleEn: 'Former member',
    photoUrl: '/images/team/denisa-ana-maria.jpg',
    note: 'Facultatea de Teatru — Universitatea Națională de Arte „George Enescu” Iași',
    noteEn: 'Faculty of Theatre — George Enescu National University of Arts Iași',
  },
  {
    id: 'chelici-andreea-georgiana',
    name: 'Andreea Iuliana-Cristina Chelici & Mangalagiu Chelici Georgiana',
    role: 'Foști membri',
    roleEn: 'Former members',
    photoUrl: '/images/team/chelici-andreea-georgiana.jpg',
    note: 'Facultatea de Teatru — Universitatea Națională de Arte „George Enescu” Iași',
    noteEn: 'Faculty of Theatre — George Enescu National University of Arts Iași',
  },
  {
    id: 'chirila-carmen-maria',
    name: 'Chirilă Carmen Maria',
    role: 'Fost membru',
    roleEn: 'Former member',
    photoUrl: '/images/team/chirila-carmen-maria.jpg',
    note: 'Facultatea de Teatru — Universitatea Națională de Artă Teatrală și Cinematografică „I.L. Caragiale” București (UNATC)',
    noteEn: 'Faculty of Theatre — I.L. Caragiale National University of Theatre and Film Bucharest (UNATC)',
  },
  {
    id: 'chirila-andrei',
    name: 'Chirilă Andrei',
    role: 'Fost membru',
    roleEn: 'Former member',
    photoUrl: '/images/team/chirila-andrei.jpg',
    note: 'Facultatea de Teatru — Universitatea Națională de Arte „George Enescu” Iași',
    noteEn: 'Faculty of Theatre — George Enescu National University of Arts Iași',
    pinLast: true,
  },
];
