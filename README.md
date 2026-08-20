# Job Application Tracker

Applicazione web sviluppata con **Angular** per organizzare e monitorare le proprie candidature lavorative.

L’applicazione permette di registrare le aziende contattate, controllare lo stato dei processi di selezione e visualizzare un riepilogo aggiornato delle candidature.

## Funzionalità

* Visualizzazione di tutte le candidature
* Inserimento di una nuova candidatura
* Modifica di una candidatura esistente
* Eliminazione delle candidature
* Pagina di dettaglio
* Ricerca per azienda o posizione
* Filtro in base allo stato
* Statistiche aggiornate automaticamente
* Validazione dei form
* Gestione del caricamento e degli errori HTTP
* Persistenza dei dati tramite REST API simulata

Gli stati disponibili sono:

* `sent`: candidatura inviata
* `interview`: colloquio
* `offer`: offerta ricevuta
* `rejected`: candidatura rifiutata

## Tecnologie utilizzate

* Angular 22
* TypeScript
* Angular Router
* Angular Reactive Forms
* Angular HttpClient
* Angular Signals
* RxJS
* SCSS
* JSON Server
* Vitest
* Angular HTTP Testing
* Prettier

## Struttura del progetto

```text
src/app/
├── data/
│   └── mock-application.ts
├── features/applications/
│   ├── application-card/
│   ├── application-detail/
│   ├── application-form/
│   └── application-list/
├── models/
│   └── job-application.ts
├── services/
│   └── job-applications.ts
├── shared/directives/
│   └── status-highlight.ts
├── app.config.ts
└── app.routes.ts
```

### Componenti principali

* `ApplicationList`: mostra l’elenco, i filtri, la ricerca e le statistiche
* `ApplicationCard`: rappresenta una singola candidatura
* `ApplicationDetail`: mostra tutte le informazioni della candidatura
* `ApplicationForm`: gestisce la creazione e la modifica
* `JobApplications`: gestisce stato e comunicazione con l’API
* `StatusHighlight`: applica una classe CSS in base allo stato

## Rotte

| Rotta                    | Descrizione                          |
| ------------------------ | ------------------------------------ |
| `/applications`          | Elenco delle candidature             |
| `/applications/new`      | Inserimento di una nuova candidatura |
| `/applications/:id`      | Dettaglio di una candidatura         |
| `/applications/:id/edit` | Modifica di una candidatura          |

Le rotte non riconosciute vengono reindirizzate automaticamente alla pagina principale.

## Modello dei dati

Ogni candidatura segue questa struttura:

```typescript
interface JobApplication {
  id: number;
  company: string;
  position: string;
  status: 'sent' | 'interview' | 'offer' | 'rejected';
  applicationDate: string;
  notes?: string;
}
```

## API

Durante lo sviluppo, l’applicazione utilizza JSON Server per simulare una REST API.

L’endpoint principale è:

```text
http://localhost:3000/applications
```

| Metodo   | Endpoint            | Operazione                    |
| -------- | ------------------- | ----------------------------- |
| `GET`    | `/applications`     | Recupera tutte le candidature |
| `GET`    | `/applications/:id` | Recupera una candidatura      |
| `POST`   | `/applications`     | Crea una candidatura          |
| `PUT`    | `/applications/:id` | Aggiorna una candidatura      |
| `DELETE` | `/applications/:id` | Elimina una candidatura       |

I dati utilizzati dall’API locale sono contenuti nel file `db.json`.

## Installazione

### Requisiti

Prima di iniziare è necessario avere installati:

* Node.js
* npm
* Git

### 1. Clona il repository

```bash
git clone https://github.com/belloluca/Application_Tracker.git
```

Entra nella cartella del progetto:

```bash
cd Application_Tracker
```

### 2. Installa le dipendenze

```bash
npm install
```

## Avvio del progetto

Per utilizzare l’applicazione è necessario avviare sia JSON Server sia Angular.

### 1. Avvia l’API locale

Apri un terminale nella cartella del progetto ed esegui:

```bash
npx json-server db.json --port 3000
```

L’API sarà disponibile all’indirizzo:

```text
http://localhost:3000/applications
```

### 2. Avvia Angular

Apri un secondo terminale nella stessa cartella ed esegui:

```bash
npm start
```

Apri quindi il browser all’indirizzo:

```text
http://localhost:4200
```

> L’applicazione richiede che JSON Server sia attivo sulla porta `3000`.

## Comandi disponibili

```bash
npm start
```

Avvia il server di sviluppo Angular.

```bash
npm run build
```

Genera la build di produzione nella cartella `dist/`.

```bash
npm run watch
```

Esegue la build in modalità watch.

```bash
npm test
```

Avvia i test del progetto.

## Test

Il progetto contiene test unitari per componenti e servizi.

I test del servizio utilizzano `HttpTestingController` per verificare le richieste HTTP senza comunicare con il server reale.

Per eseguire i test:

```bash
npm test
```

## Concetti Angular applicati

Il progetto utilizza diversi concetti fondamentali di Angular:

* componenti standalone
* dependency injection con `inject()`
* gestione dello stato tramite Signals
* valori derivati tramite `computed()`
* comunicazione tra componenti con `input()` e `output()`
* Angular Router
* rotte dinamiche con parametri
* Reactive Forms
* validatori sincroni
* richieste HTTP con `HttpClient`
* Observable e operatori RxJS
* direttive personalizzate
* template control flow con `@if` e `@for`
* gestione degli stati di caricamento ed errore

## Obiettivo del progetto

Il progetto è stato realizzato per consolidare le competenze richieste a un **Junior Frontend Developer**, simulando una piccola applicazione aziendale completa di:

* architettura organizzata per funzionalità
* gestione dello stato
* operazioni CRUD
* navigazione tra pagine
* form e validazione
* comunicazione con REST API
* gestione degli errori
* test unitari

## Possibili sviluppi futuri

* autenticazione degli utenti
* conferma prima dell’eliminazione
* ordinamento delle candidature
* paginazione
* filtri per intervallo di date
* salvataggio dei filtri nell’URL
* dashboard con grafici
* backend e database reali
* pubblicazione online dell’applicazione

GitHub: [@belloluca](https://github.com/belloluca)
