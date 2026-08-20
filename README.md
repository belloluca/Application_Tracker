Job Application Tracker

Applicazione web realizzata con Angular per organizzare e monitorare le proprie candidature lavorative. Permette di registrare le aziende contattate, seguire l'avanzamento delle selezioni e consultare un riepilogo aggiornato delle candidature.

Funzionalità

visualizzazione dell'elenco delle candidature;

creazione, modifica ed eliminazione di una candidatura;

pagina di dettaglio per ogni candidatura;

ricerca per azienda o posizione;

filtro in base allo stato della candidatura;

statistiche aggiornate automaticamente;

gestione degli stati di caricamento, lista vuota ed errore;

validazione dei campi tramite Reactive Forms;

persistenza dei dati attraverso una REST API simulata.

Gli stati disponibili sono:

sent: candidatura inviata;

interview: colloquio;

offer: offerta ricevuta;

rejected: candidatura rifiutata.

Tecnologie utilizzate

Angular 22

TypeScript 6

Angular Router

Angular Reactive Forms

Angular HttpClient

Angular Signals e computed

RxJS

SCSS

JSON Server

Vitest e Angular HTTP Testing

Prettier

Struttura del progetto

src/app/
├── data/                         # Dati mock
├── features/applications/
│   ├── application-card/        # Card della candidatura
│   ├── application-detail/      # Pagina di dettaglio
│   ├── application-form/        # Form di creazione e modifica
│   └── application-list/        # Elenco, ricerca, filtri e statistiche
├── models/                       # Interfacce e tipi TypeScript
├── services/                     # Stato applicativo e richieste HTTP
├── shared/directives/            # Direttive condivise
├── app.config.ts
└── app.routes.ts

Rotte

Rotta

Descrizione

/applications

Elenco delle candidature

/applications/new

Inserimento di una nuova candidatura

/applications/:id

Dettaglio di una candidatura

/applications/:id/edit

Modifica di una candidatura

Le rotte non riconosciute vengono reindirizzate all'elenco principale.

Modello dei dati

Ogni candidatura segue questa struttura:

interface JobApplication {
  id: number;
  company: string;
  position: string;
  status: 'sent' | 'interview' | 'offer' | 'rejected';
  applicationDate: string;
  notes?: string;
}

API

Durante lo sviluppo, l'applicazione comunica con JSON Server all'indirizzo:

http://localhost:3000/applications

Metodo

Endpoint

Operazione

GET

/applications

Recupera tutte le candidature

GET

/applications/:id

Recupera una candidatura

POST

/applications

Crea una candidatura

PUT

/applications/:id

Aggiorna una candidatura

DELETE

/applications/:id

Elimina una candidatura

Il file db.json, presente nella cartella principale, contiene i dati utilizzati dall'API locale.

Installazione e avvio

Requisiti

Node.js

npm

1. Clona il repository

git clone https://github.com/belloluca/Application_Tracker.git
cd Application_Tracker

2. Installa le dipendenze

npm install

3. Avvia l'API locale

In un primo terminale esegui:

npx json-server db.json --port 3000

4. Avvia Angular

In un secondo terminale esegui:

npm start

Apri quindi http://localhost:4200 nel browser.

L'applicazione richiede che JSON Server sia attivo sulla porta 3000.

Comandi disponibili

npm start       # Avvia il server di sviluppo
npm run build   # Crea la build di produzione
npm run watch   # Esegue la build in modalità watch
npm test        # Avvia i test

Test

Il progetto include test unitari per componenti e servizi. I test del servizio utilizzano HttpTestingController per verificare le richieste HTTP senza contattare il server reale.

Per eseguirli:

npm test

Concetti Angular applicati

componenti standalone;

dependency injection tramite inject();

stato reattivo con Signals;

valori derivati con computed();

comunicazione tra componenti mediante input() e output();

navigazione con rotte statiche e parametriche;

form reattivi con validatori;

richieste asincrone con HttpClient e RxJS;

direttiva personalizzata per evidenziare lo stato;

template control flow con @if e @for.

Obiettivo del progetto

Il progetto è stato sviluppato come esercitazione pratica per consolidare le competenze necessarie a un ruolo da Junior Frontend Developer, simulando una piccola applicazione aziendale con gestione dello stato, navigazione, form, validazione, API REST e test.
