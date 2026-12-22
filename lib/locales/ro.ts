import type { Dictionary } from '../i18n'

export const ro: Dictionary = {
  meta: {
    title: 'Cristian Turmacu, dezvoltator full-stack',
    description:
      'Dezvoltator full-stack în Sibiu. Fondator CRT Digital, unde construiesc PIP, BaniCasa și site-uri și aplicații pentru clienți.'
  },
  nav: {
    label: 'Principal',
    projects: 'Proiecte',
    about: 'Despre',
    contact: 'Contact',
    language: 'Limba',
    theme: 'Schimbă între tema deschisă și cea închisă'
  },
  hero: {
    title: 'Construiesc și lansez produse',
    before:
      'Sunt Cristian Turmacu, dezvoltator full-stack în Sibiu și fondator',
    after: '.'
  },
  projects: {
    title: 'Proiecte',
    more: 'Mai mult despre',
    builtWith: 'Făcut cu',
    problem: 'Problema',
    built: 'Ce am construit',
    how: 'Cum funcționează',
    visit: 'Vezi',
    all: 'Toate proiectele'
  },
  about: {
    title: 'Cum am ajuns aici',
    portrait: 'Portretul lui Cristian Turmacu',
    offline:
      'Când nu scriu cod, sunt la sală, citesc, joc jocuri video sau mă uit la un serial bun.',
    timeline: {
      '1992': 'M-am născut în Drăgășani.',
      '2007':
        'M-am mutat în Italia și am studiat economie și informatică la liceul „Marie Curie” din Garda.',
      '2012': 'Am început informatica la Universitatea din Verona.',
      '2013':
        'Am lucrat ca ospătar, ca lucrător în depozit și ca operator de utilaje industriale.',
      '2020':
        'M-am apucat de programare și dezvoltare web, cu proiecte personale și pentru clienți.',
      '2021':
        'Dezvoltator front-end la RainTonic, în Padova, pe aplicații web, mobile și desktop.',
      '2022':
        'Dezvoltator full-stack la TrueBlue, în Verona, apoi la GFT Technologies, pe software pentru bănci și asigurări.',
      '2023': 'Am fondat CRT Digital Innovation, în Sibiu.',
      '2026': 'Am lansat BaniCasa și am deschis accesul prioritar la PIP.'
    }
  },
  skills: {
    title: 'Cu ce lucrez',
    areas: {
      frontEnd: 'Front end',
      backEnd: 'Back end',
      data: 'Date',
      mobile: 'Mobil',
      styling: 'Design',
      hosting: 'Găzduire'
    }
  },
  contact: {
    title: 'Hai să vorbim',
    text: 'Scrie-mi despre un proiect, un job sau orice ai văzut pe pagină. Vorbesc română, italiană și engleză.',
    source: 'Codul sursă'
  },
  project: {
    pip: {
      kind: 'Produs propriu',
      year: '2026',
      summary:
        'Citește documentele publice din România și trimite firmelor pe email doar ce contează pentru ele.',
      description:
        'Informația publică din România e împrăștiată pe mii de site-uri. PIP citește Monitorul Oficial, primăriile, licitațiile și sursele de finanțare, apoi trimite fiecărei firme pe email doar ce o privește, cu un rezumat și un link la documentul original. E în faza de acces prioritar.',
      alts: [
        'Pagina principală PIP, cu un exemplu de alertă despre un PUZ din Sibiu',
        'Pagina PIP care explică cum funcționează, ce primești și pentru cine e'
      ],
      problem: [
        'Informația publică există, dar stă pe mii de site-uri, în sute de formate. Firmele care depind de ea o caută manual sau o află prea târziu.',
        'Un PUZ nou sau o licitație bună ies la iveală după ce concurența a acționat deja. Modificările din ghidurile de finanțare apar fără anunț, adesea doar într-un PDF.'
      ],
      built: [
        {
          title: 'Colectare automată',
          text: 'Documentele sunt adunate din surse publice și păstrate cu tot istoricul. Aparițiile și modificările sunt detectate, inclusiv în PDF-uri.'
        },
        {
          title: 'Potrivire pentru fiecare firmă',
          text: 'Alegi județele, instituțiile, cuvintele cheie și tipurile de documente pe care le urmărești.'
        },
        {
          title: 'Alerte pe email',
          text: 'Fiecare alertă are un rezumat clar, motivul potrivirii și linkul la documentul original.'
        },
        {
          title: 'Căutare și istoric',
          text: 'Poți căuta în toate documentele colectate și poți compara versiunile, ca să vezi ce s-a schimbat.'
        }
      ],
      how: [
        'Nucleul care procesează documentele e scris în Python, pe PostgreSQL, cu SQL scris de mână. Aplicația web, în Next.js și TypeScript, e separată de API, așa că pot adăuga surse noi fără să o rescriu.',
        'Totul rulează în Docker, pe un server Hetzner, și poate fi refăcut din repository. Pagina de prezentare rulează pe Cloudflare Workers.'
      ]
    },
    banicasa: {
      kind: 'Produs propriu',
      year: '2026',
      summary:
        'Calculează cât costă de fapt o casă în România, etapă cu etapă.',
      description:
        'Cât costă de fapt să construiești o casă în România? BaniCasa calculează etapă cu etapă, iar cele peste 15 calculatoare de materiale includ pierderile, ambalarea reală și prețurile de la depozitul tău.',
      alts: [
        'Pagina principală BaniCasa, cu o estimare rapidă pentru o casă de 100 de metri pătrați',
        'Configuratorul de buget BaniCasa, cu totalul împărțit pe etape',
        'Calculatorul de beton BaniCasa, cu desenul fundației și costul estimat'
      ],
      problem: [
        'Cine își construiește o casă află costul real abia pe parcurs. Estimările circulă în grupuri și pe forumuri, iar cheltuielile ascunse apar la acte și branșamente.',
        'Un preț pe metru pătrat nu spune nimic despre etape, finisaje sau rezerva de care ai nevoie. Și, pentru că prețurile diferă de la un depozit la altul, un calculator cu prețuri fixe nu ajută.'
      ],
      built: [
        {
          title: 'Buget pe etape',
          text: 'Estimare la roșu, la gri și la cheie, în funcție de suprafață și finisaje, plus acte, branșamente și rezervă.'
        },
        {
          title: 'Calculatoare de materiale',
          text: 'Beton, zidărie, acoperiș, termoizolație, tencuieli, gresie, vopsea, parchet, gard și altele.'
        },
        {
          title: 'Prețurile tale, ambalarea reală',
          text: 'Pierderile sunt incluse, iar cantitățile sunt rotunjite la paleți, saci și cutii, la prețurile depozitului tău.'
        },
        {
          title: 'Gândit pentru telefon',
          text: 'E făcut ca să fie folosit direct pe șantier.'
        }
      ],
      how: [
        'E construit cu Next.js și TypeScript. Fiecare calculator e un set de funcții simple, în fișierul lui, deci ușor de testat. Prețurile și regulile sunt păstrate ca date și se actualizează fără să umblu la cod.',
        'Fiecare schimbare ajunge live singură: GitHub Actions construiește imaginea Docker, iar serverul Hetzner o preia, în spatele Cloudflare.'
      ]
    },
    'mosta-saloon': {
      kind: 'Site pentru client',
      year: '2022, relansat în 2026',
      summary:
        'Un site rapid pentru o frizerie din Verona, cu programări pe WhatsApp.',
      description:
        'Site-ul frizeriei unui prieten din Verona. Cei mai mulți clienți ajung de pe telefon, așa că se încarcă repede, iar programarea e la o atingere distanță, pe WhatsApp.',
      alts: [
        'Pagina principală Mosta Saloon, cu butonul de programare peste unelte de frizerie',
        'Secțiunea de stiluri Mosta Saloon, cu fotografii de tunsori'
      ],
      problem: [
        'Clienții unei frizerii caută de pe telefon. Vor să vadă repede stilul locului și să se programeze fără apel sau formular lung.',
        'Frizeria trebuie să apară corect și în căutările locale din Verona.'
      ],
      built: [
        {
          title: 'Un design pe stilul frizeriei',
          text: 'Întunecat, contemporan și cu animații discrete, care nu încetinesc pagina.'
        },
        {
          title: 'Programări pe WhatsApp',
          text: 'Un buton direct în fiecare secțiune importantă, fără un sistem separat de rezervări.'
        },
        {
          title: 'Pregătit pentru căutări locale',
          text: 'Conținut în italiană și o structură clară, pe care motoarele de căutare o pot citi.'
        }
      ],
      how: [
        'Prima versiune, din 2022, era făcută cu Gatsby. În 2026 am refăcut-o cu Astro și Tailwind CSS: pagini statice, foarte puțin JavaScript, fără plugin-uri și fără bază de date, deci aproape nimic de întreținut.'
      ]
    }
  }
}
