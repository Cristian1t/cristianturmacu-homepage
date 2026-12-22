import type { Dictionary } from '../i18n'

export const it: Dictionary = {
  meta: {
    title: 'Cristian Turmacu, sviluppatore full-stack',
    description:
      'Sviluppatore full-stack a Sibiu, in Romania. Fondatore di CRT Digital, dove creo PIP, BaniCasa e siti e applicazioni per i clienti.'
  },
  nav: {
    label: 'Principale',
    projects: 'Progetti',
    about: 'Chi sono',
    contact: 'Contatti',
    language: 'Lingua',
    theme: 'Passa dal tema chiaro a quello scuro e viceversa'
  },
  hero: {
    title: 'Creo e lancio prodotti',
    before:
      'Sono Cristian Turmacu, sviluppatore full-stack a Sibiu e fondatore di',
    after: '.'
  },
  projects: {
    title: 'Progetti',
    more: 'Scopri',
    builtWith: 'Realizzato con',
    problem: 'Il problema',
    built: 'Cosa ho realizzato',
    how: 'Come funziona',
    visit: 'Visita',
    all: 'Tutti i progetti'
  },
  about: {
    title: 'Come sono arrivato qui',
    portrait: 'Ritratto di Cristian Turmacu',
    offline:
      'Lontano dalla tastiera sono in palestra, leggo, gioco ai videogiochi o guardo una bella serie.',
    timeline: {
      '1992': 'Nato a Drăgășani, in Romania.',
      '2007':
        'Mi sono trasferito in Italia e ho studiato economia e informatica all’istituto Marie Curie di Garda.',
      '2012': 'Ho iniziato Informatica all’Università di Verona.',
      '2013':
        'Ho lavorato come cameriere, magazziniere e operatore di macchine industriali.',
      '2020':
        'Mi sono dedicato alla programmazione e allo sviluppo web, con progetti personali e per clienti.',
      '2021':
        'Sviluppatore front-end in RainTonic, a Padova, su applicazioni web, mobile e desktop.',
      '2022':
        'Sviluppatore full-stack in TrueBlue, a Verona, poi in GFT Technologies, su software per banche e assicurazioni.',
      '2023': 'Ho fondato CRT Digital Innovation a Sibiu, in Romania.',
      '2026': 'Ho lanciato BaniCasa e aperto l’accesso prioritario a PIP.'
    }
  },
  skills: {
    title: 'Con cosa lavoro',
    areas: {
      frontEnd: 'Front end',
      backEnd: 'Back end',
      data: 'Dati',
      mobile: 'Mobile',
      styling: 'Design',
      hosting: 'Hosting'
    }
  },
  contact: {
    title: 'Scrivimi',
    text: 'Per un progetto, un lavoro o qualsiasi cosa tu abbia visto in questa pagina. Parlo italiano, inglese e rumeno.',
    source: 'Codice sorgente'
  },
  project: {
    pip: {
      kind: 'Prodotto mio',
      year: '2026',
      summary:
        'Legge i documenti pubblici della Romania e invia via email alle aziende solo ciò che le riguarda.',
      description:
        'In Romania le informazioni pubbliche sono sparse su migliaia di siti. PIP legge la Gazzetta Ufficiale, i comuni, le gare e i bandi di finanziamento, poi invia via email a ogni azienda solo ciò che la riguarda, con un riassunto e il link al documento originale. È in accesso prioritario.',
      alts: [
        'Pagina iniziale di PIP, con un avviso di esempio su un piano urbanistico a Sibiu',
        'Pagina di PIP che spiega come funziona, cosa ricevi e a chi serve'
      ],
      problem: [
        'Le informazioni pubbliche esistono, ma stanno su migliaia di siti, in centinaia di formati. Le aziende che ne dipendono le cercano a mano, o le scoprono troppo tardi.',
        'Un nuovo piano urbanistico o una buona gara emergono quando la concorrenza ha già agito. Le modifiche ai bandi compaiono senza preavviso, spesso solo in un PDF.'
      ],
      built: [
        {
          title: 'Raccolta automatica',
          text: 'I documenti vengono raccolti da fonti pubbliche e conservati con tutto lo storico. Novità e modifiche vengono rilevate, anche nei PDF.'
        },
        {
          title: 'Su misura per ogni azienda',
          text: 'Scegli le province, gli enti, le parole chiave e i tipi di documento da seguire.'
        },
        {
          title: 'Avvisi via email',
          text: 'Ogni avviso ha un riassunto chiaro, il motivo della segnalazione e il link al documento originale.'
        },
        {
          title: 'Ricerca e storico',
          text: 'Puoi cercare in tutti i documenti raccolti e confrontare le versioni per vedere cosa è cambiato.'
        }
      ],
      how: [
        'Il nucleo che elabora i documenti è scritto in Python su PostgreSQL, con SQL scritto a mano. L’applicazione web, in Next.js e TypeScript, è separata dall’API, quindi posso aggiungere nuove fonti senza riscriverla.',
        'Tutto gira in Docker su un server Hetzner e si può ricostruire dal repository. La pagina di presentazione gira su Cloudflare Workers.'
      ]
    },
    banicasa: {
      kind: 'Prodotto mio',
      year: '2026',
      summary:
        'Calcola quanto costa davvero una casa in Romania, fase per fase.',
      description:
        'Quanto costa davvero costruire una casa in Romania? BaniCasa lo calcola fase per fase, e i suoi oltre 15 calcolatori di materiali includono gli sfridi, le confezioni reali e i prezzi del tuo fornitore.',
      alts: [
        'Pagina iniziale di BaniCasa, con una stima rapida per una casa di 100 metri quadri',
        'Configuratore di budget di BaniCasa, con il totale diviso per fase',
        'Calcolatore del calcestruzzo di BaniCasa, con il disegno della fondazione e il costo stimato'
      ],
      problem: [
        'Chi costruisce casa scopre il costo reale strada facendo. Le stime girano nei gruppi e nei forum, e i costi nascosti emergono tra permessi e allacciamenti.',
        'Un prezzo al metro quadro non dice nulla su fasi, finiture o margine necessario. E poiché i prezzi cambiano da un fornitore all’altro, un calcolatore a prezzi fissi non aiuta.'
      ],
      built: [
        {
          title: 'Budget per fasi',
          text: 'Una stima per il grezzo, il semi-finito e il chiavi in mano, in base a superficie e finiture, più permessi, allacciamenti e margine.'
        },
        {
          title: 'Calcolatori di materiali',
          text: 'Calcestruzzo, muratura, tetto, isolamento, intonaci, piastrelle, pittura, parquet, recinzione e altro.'
        },
        {
          title: 'I tuoi prezzi, confezioni reali',
          text: 'Gli sfridi sono inclusi e le quantità sono arrotondate a pallet, sacchi e scatole, ai prezzi del tuo fornitore.'
        },
        {
          title: 'Pensato per il telefono',
          text: 'È fatto per essere usato direttamente in cantiere.'
        }
      ],
      how: [
        'È realizzato con Next.js e TypeScript. Ogni calcolatore è un insieme di funzioni semplici nel proprio file, quindi facile da testare. Prezzi e regole sono conservati come dati e si aggiornano senza toccare il codice.',
        'Ogni modifica va online da sola: GitHub Actions crea l’immagine Docker e il server Hetzner la preleva, dietro Cloudflare.'
      ]
    },
    'mosta-saloon': {
      kind: 'Sito per un cliente',
      year: '2022, rilanciato nel 2026',
      summary:
        'Un sito veloce per una barberia di Verona, con prenotazioni su WhatsApp.',
      description:
        'Il sito della barberia di un amico a Verona. Quasi tutti i clienti arrivano dal telefono, quindi si carica in fretta e la prenotazione è a un tocco di distanza, su WhatsApp.',
      alts: [
        'Pagina iniziale di Mosta Saloon, con il pulsante di prenotazione sopra gli attrezzi da barbiere',
        'Sezione degli stili di Mosta Saloon, con foto di tagli'
      ],
      problem: [
        'I clienti di una barberia cercano dal telefono. Vogliono vedere subito lo stile del posto e prenotare senza telefonate o moduli lunghi.',
        'La barberia deve anche comparire bene nelle ricerche locali a Verona.'
      ],
      built: [
        {
          title: 'Un design in linea con il salone',
          text: 'Scuro, contemporaneo e con animazioni leggere, che non rallentano la pagina.'
        },
        {
          title: 'Prenotazioni su WhatsApp',
          text: 'Un pulsante diretto in ogni sezione importante, senza un sistema di prenotazione separato.'
        },
        {
          title: 'Pronto per le ricerche locali',
          text: 'Contenuti in italiano e una struttura chiara che i motori di ricerca possono leggere.'
        }
      ],
      how: [
        'La prima versione, del 2022, usava Gatsby. Nel 2026 l’ho rifatta con Astro e Tailwind CSS: pagine statiche, pochissimo JavaScript, niente plugin e niente database, quindi quasi nulla da mantenere.'
      ]
    }
  }
}
