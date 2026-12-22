/* =====================================================================
   TIKITATTOO · tutti i dati dello studio si cambiano SOLO qui.
   Le righe con  // DA CONFERMARE  aspettano una risposta dallo studio.
   ===================================================================== */
window.CONFIG = {
  studio: {
    nome: "Tikitattoo",
    via: "Via Camillo Benso Conte di Cavour 15",
    cap: "65123",
    citta: "Pescara",
    telefono: "329 589 1283",
    telefonoLink: "+393295891283",
    whatsapp: "393295891283",
    instagram: "tatuaggi_tikitattoo",
    orari: ""                                   // DA CONFERMARE · es. "Dal martedì al sabato, 10–19"
  },

  legale: {
    ragioneSociale: "",                         // DA INSERIRE · es. "Nome Cognome" o "Nome S.r.l."
    piva: "",                                   // DA INSERIRE
    sede: "",                                   // DA INSERIRE
    emailPrivacy: "",                           // DA INSERIRE
    aggiornamentoPrivacy: "22 dicembre 2026"
  },

  /* foto: file in assets/img · stile: riga sotto il nome (vuota = "testo da completare con lo studio") */
  artisti: [
    { id: "serena", nome: "Serena Palmieri", foto: "peonie", alt: "Peonie a linea sottile sul braccio, di Serena Palmieri", stile: "" },                                          // DA CONFERMARE
    { id: "francesca", nome: "Francesca De Angelis", foto: "manica-mandala", alt: "Mandala ornamentale sul braccio, di Francesca De Angelis", stile: "Ornamentale, puntinato e restyling." },
    { id: "fabio", nome: "Fabio Scala", foto: "fabio-schiena", alt: "Schiena in stile tradizionale con donna, cuore e catena, di Fabio Scala", stile: "Stile tradizionale." }
  ],

  filtri: [
    ["tutti", "Tutti"],
    ["ornamentale", "Ornamentale"],
    ["floreale", "Floreale"],
    ["geometrico", "Geometrico e polinesiano"],
    ["tradizionale", "Tradizionale"],
    ["figure", "Figure e animali"],
    ["ripartire", "Restyling e cicatrici"]
  ],

  /* w e h: misura reale della foto (non viene mai ingrandita oltre) · piccola: larghezza del file ridotto
     artista: solo se il post dello studio porta il suo nome */
  lavori: [
    { foto: "ornamentale", w: 986, h: 1482, piccola: 640, titolo: "Ornamentale sull’avambraccio", artista: "francesca", tipi: ["ornamentale"] },
    { foto: "fabio-schiena", w: 1240, h: 1447, piccola: 640, titolo: "Donna, cuore e catena", artista: "fabio", tipi: ["tradizionale", "figure"] },
    { foto: "manica-geometrica", w: 480, h: 711, piccola: 320, titolo: "Braccio geometrico", tipi: ["geometrico", "ornamentale"] },
    { foto: "peonie", w: 479, h: 354, piccola: 320, titolo: "Peonie sul braccio", artista: "serena", tipi: ["floreale"] },
    { foto: "gatto", w: 537, h: 659, piccola: 320, titolo: "Gatto a puntini", tipi: ["figure"] },
    { foto: "rose-dopo", w: 1016, h: 1482, piccola: 640, titolo: "Restyling: rose e mandala a puntini", artista: "francesca", tipi: ["floreale", "ornamentale", "ripartire"] },
    { foto: "hamsa", w: 537, h: 711, piccola: 320, titolo: "Mano di Fatima", tipi: ["ornamentale"] },
    { foto: "donna-gatto", w: 537, h: 544, piccola: 320, titolo: "Donna e gatto", tipi: ["figure", "ornamentale"] },
    { foto: "guardiano", w: 479, h: 719, piccola: 320, titolo: "Guardiano orientale", tipi: ["figure"] },
    { foto: "cicatrice", w: 539, h: 323, piccola: 320, titolo: "Fiori su una cicatrice", tipi: ["floreale", "ripartire"] },
    { foto: "fabio-braccio", w: 1162, h: 1447, piccola: 640, titolo: "Soggetti tradizionali incorniciati", artista: "fabio", tipi: ["tradizionale", "figure"] },
    { foto: "gamba-polinesiana", w: 479, h: 715, piccola: 320, titolo: "Motivi polinesiani e geometrici", tipi: ["geometrico"] },
    { foto: "polso", w: 479, h: 508, piccola: 320, titolo: "Nuova vita a un vecchio tatuaggio", tipi: ["ornamentale", "ripartire"] },
    { foto: "elefante", w: 299, h: 447, titolo: "Restyling: elefante", tipi: ["figure", "ripartire"] },
    { foto: "manica-mandala", w: 479, h: 357, piccola: 320, titolo: "Mandala sul braccio", artista: "francesca", tipi: ["ornamentale"] }
  ],

  modulo: {
    tipi: ["Tatuaggio nuovo", "Cover up", "Restyling", "Ne parliamo di persona"],
    zone: ["Braccio", "Avambraccio", "Polso o mano", "Spalla", "Schiena", "Petto o costato", "Pancia o fianco", "Coscia", "Polpaccio", "Caviglia o piede", "Altro", "Non so ancora"],
    misure: ["Fino a 5 cm", "Da 5 a 15 cm", "Oltre 15 cm", "Non so ancora"],
    giorni: ["Lun", "Mar", "Mer", "Gio", "Ven", "Sab"]            // DA CONFERMARE · togliere i giorni di chiusura
  },

  domande: [
    ["Come mi preparo al tatuaggio?", "Arriva riposato, mangia qualcosa prima di venire e bevi acqua. Evita l’alcol già dal giorno prima. Metti vestiti comodi, che lascino libera la zona da tatuare. Se hai dubbi legati alla tua salute, chiedi prima al tuo medico e poi parlane con l’artista."],
    ["Quanto dura una seduta?", "Dipende dalla misura, dalla zona e da quanto dettaglio c’è nel disegno. Un pezzo piccolo di solito si fa in una volta sola, uno grande può chiedere più appuntamenti. Un’idea dei tempi te la diamo dopo aver visto cosa vuoi fare."],
    ["Meglio un cover up o un restyling?", "Il cover up copre il vecchio tatuaggio con un disegno nuovo. Il restyling lo tiene e lo migliora: si ripassano le linee, si aggiungono dettagli. Quale dei due convenga si capisce guardandolo: contano quanto è scuro, quanto è grande e se a quel disegno sei ancora legato. Mandaci una foto su WhatsApp e partiamo da lì."],
    ["Si può tatuare una cicatrice?", "A volte sì, a volte è meglio aspettare o lasciar perdere. Ogni cicatrice è diversa e va vista di persona, senza impegno. Se è recente, o se hai dubbi, senti prima il tuo medico."],
    ["Come curo il tatuaggio appena fatto?", "Segui le indicazioni che ti dà l’artista: valgono sempre più di quello che leggi qui. In generale: toccalo solo con le mani pulite, non grattarlo, non staccare le crosticine e tienilo lontano da sole, mare e piscina finché non è guarito. Se qualcosa non ti convince, per esempio un rossore che aumenta, dolore o febbre, rivolgiti al medico."]
  ]
};
