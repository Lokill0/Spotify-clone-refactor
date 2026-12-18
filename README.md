# 🚀 Spotify Clone Refactor - Versione Portfolio (Seconda Build Week)

> Versione evoluta, rifattorizzata e aggiornata del progetto sviluppato durante la seconda build week, ottimizzata appositamente per il portfolio personale e per valorizzare le competenze native di front-end.

---

## 🌐 Link Utili
- **🔗 Live Demo:** [Clicca qui per provare l'applicazione](https://lokill0.github.io/Spotify-clone-refactor/)
- **📂 Repository GitHub:** [Spotify-clone-refactor](https://github.com/Lokill0/Spotify-clone-refactor.git)

---

## 📑 Indice
- [🌟 Panoramica del Progetto](#-panoramica-del-progetto)
- [🎯 Obiettivi e Scelte Architetturali](#-obiettivi-e-scelte-architetturali)
- [📊 KPI e Metriche di Riferimento](#-kpi-e-metriche-di-riferimento)
- [🔌 Integrazione delle API (Deezer)](#-integrazione-delle-api-deezer)
- [✨ Caratteristiche Principali](#-caratteristiche-principali)
- [🛠️ Tecnologie Utilizzate](#️-tecnologie-utilizzate)
- [💡 Sviluppi Futuri](#-sviluppi-futuri)
- [👥 Autore](#-autore)
- [🚀 Come Avviare il Progetto in Locale](#-come-avviare-il-progetto-in-locale)

---

## 🌟 Panoramica del Progetto

Questo progetto rappresenta un upgrade completo rispetto alla versione originaria della seconda build week. È stato concepito con una forte attenzione alla qualità dell'architettura del codice, alla pulizia visiva, alla tipizzazione e alle performance, risultando ideale da mostrare all'interno del proprio portfolio professionale.

---

## 🎯 Obiettivi e Scelte Architetturali

- **Niente Framework CSS (Scelta del CSS Puro):** Si è scelto deliberatamente di **non utilizzare Bootstrap** o altri framework CSS esterni. L'intera interfaccia è stata sviluppata da zero in **CSS puro** (struttura modulare con Flexbox/Grid e custom properties) allo scopo di consolidare in modo solido le fondamenta di stile, layout e responsive design.
- **Architettura Pulita e Refactoring:** L'architettura ereditata dalla build week è stata rivista e ottimizzata verso un modello a componenti React + TypeScript con separazione netta tra presentazione, stato applicativo e layer di recupero dati.
- **Pronto per il Portfolio:** Ottimizzato nella struttura, nella build di produzione (`vite`) e nella documentazione per dimostrare padronanza degli strumenti moderni di front-end.

---

## 📊 KPI e Metriche di Riferimento

Per valutare il successo del refactoring e la qualità del prodotto finale, sono stati presi in considerazione i seguenti indicatori chiave di performance (KPI):
- **Performance di Caricamento (Lighthouse / Core Web Vitals):** Ottimizzazione del peso della pagina eliminando dipendenze pesanti (come Bootstrap) e puntando su un CSS leggero e mirato.
- **Efficienza delle Chiamate API:** Minimizzazione dei tempi di risposta e gestione ottimizzata del ciclo di vita dei dati asincroni (`async/await`) per interagire fluidamente con gli endpoint Deezer.
- **Responsive & Cross-Browser Consistency:** Stabilità del layout su differenti viewports (da mobile a desktop) senza rompere la struttura visiva.
- **Manutenibilità del Codice:** Riduzione della duplicazione del codice rispetto alla versione originale della build week grazie a componenti tipizzati e a una struttura più modulare.

---

## 🔌 Integrazione delle API (Deezer)

L'applicazione si collega dinamicamente alle **API Deezer** per il recupero di brani, artisti, album e anteprime/metadati musicali, isolando le richieste in moduli dedicati così da non mescolare logica di rete e rendering UI.

> **Nota di trasparenza (Portfolio & GitHub Pages):** A seconda del contesto di esecuzione, le richieste verso Deezer possono subire limitazioni CORS, rate limit o assenza di autenticazione lato client; in caso di blocco o per garantire una demo sempre consultabile su GitHub Pages, il layer dati può appoggiarsi a fallback/dati locali o mock senza esporre chiavi sensibili.

- **Gestione asincrona:** stati di caricamento, risultati vuoti ed errori di rete sono intercettati a livello di service/hook per evitare blocchi dell'interfaccia.
- **Normalizzazione dati:** i payload ricevuti vengono mappati su modelli TypeScript coerenti prima di raggiungere i componenti.

---

## ✨ Caratteristiche Principali

- Interfaccia ispirata a Spotify con navigazione laterale, area principale e controlli di riproduzione.
- Ricerca e consultazione di contenuti musicali tramite integrazione Deezer.
- Componenti modulari e tipizzati in React + TypeScript.
- Layout responsive costruito in CSS nativo senza dipendenze da framework grafici.
- Build di produzione ottimizzata con Vite e pubblicazione su GitHub Pages.

---

## 🛠️ Tecnologie Utilizzate

- **React** (`react-jsx`)
- **TypeScript** (`tsconfig.app.json`, `tsconfig.node.json`)
- **Vite** (build tool e dev server, `6.4.6` nel log di build)
- **CSS Puro** (Flexbox, Grid, variabili CSS)
- **Deezer API** (recupero metadati e contenuti musicali)
- **ESLint / typescript-eslint** (qualità del codice, da mantenere allineati alla versione di TypeScript)
- **Git & GitHub Pages** (branch `gh-pages` tramite `gh-pages`)

---

## 💡 Sviluppi Futuri

- **Autenticazione e gestione account:** implementare un flusso di login/registrazione, gestione profilo, sessioni e sincronizzazione delle preferenze utente tra dispositivi.
- **Qualità e refactoring del codice:** rifinire ulteriormente i componenti, ridurre eventuali duplicazioni, migliorare la tipizzazione dei casi limite e aggiungere test automatizzati su hook e viste principali.
- **Ricerca e UX del player:** introdurre debounce sulle query, caching delle risposte API, scorciatoie da tastiera e feedback visivi ancora più curati.
- **Pipeline CI/CD:** allineare definitivamente `typescript` e `typescript-eslint` per ripristinare controlli automatici senza conflitti `ERESOLVE`.

---

## 👥 Autore

- **Lokill0** — [GitHub](https://github.com/Lokill0)

---

## 🚀 Come Avviare il Progetto in Locale

### Sviluppo locale

```bash
git clone [https://github.com/Lokill0/Spotify-clone-refactor.git](https://github.com/Lokill0/Spotify-clone-refactor.git)
cd Spotify-clone-refactor
npm install
npm run dev