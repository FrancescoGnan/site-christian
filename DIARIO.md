# Diario di bordo — Il sito di Christian

Documento di teoria del percorso di creazione del sito, dalla prima riga di HTML alla pubblicazione online. Aggiornato a ogni lezione.

---

## Lezione 0 — Le decisioni di partenza (6 luglio 2026)

Il progetto nasce come vetrina per Christian, liutaio formatosi in una scuola civica e poi in bottega, oggi studente di design del prodotto industriale. Il sito deve raccontare il suo percorso ed esporre due famiglie di lavori: le chitarre e gli oggetti di design. Come riferimento estetico abbiamo scelto annettevonfischer.ch, un sito di liuteria minimale, guidato dalle immagini, con navigazione semplice e due lingue.

Abbiamo preso quattro decisioni fondamentali. Primo: scriveremo il codice da zero (HTML, CSS, JavaScript) invece di usare un website builder, perché l'obiettivo è anche imparare come funziona il web. Secondo: la vendita sarà "su richiesta" — ogni pezzo avrà un pulsante di contatto invece di un carrello — perché è la norma nella liuteria e azzera la complessità tecnica e legale iniziale. Terzo: il sito sarà bilingue, italiano e inglese. Quarto: non avendo ancora foto e testi reali, costruiamo tutto con contenuti segnaposto da sostituire in seguito.

---

## Lezione 1 — Come funziona il web e la prima pagina HTML

### La teoria

Un sito è solo un insieme di file di testo che il browser sa interpretare. Tre linguaggi si dividono i ruoli. L'HTML definisce il contenuto e la struttura: titoli, paragrafi, immagini, link — è lo scheletro. Il CSS definisce l'aspetto: colori, font, layout — è il vestito. Il JavaScript definisce il comportamento: menu che si aprono, immagini che si ingrandiscono — sono i muscoli, e per un sito vetrina ne serve pochissimo.

Quando si visita un sito, il browser scarica questi file da un computer remoto (il server) e li disegna sullo schermo. Ma il browser sa aprire anche file locali: per questo si può sviluppare tutto sul proprio computer, gratis, e pubblicare solo alla fine. Il ciclo di lavoro è sempre lo stesso: modifica il file nell'editor, salva, ricarica la pagina nel browser.

L'HTML è fatto di tag annidati: `<h1>Titolo</h1>` è un tag di apertura, un contenuto, un tag di chiusura. Alcuni tag hanno attributi, cioè coppie nome-valore dentro il tag di apertura: `<img src="foto.jpg" alt="descrizione">`. Non c'è altro da capire — il resto è vocabolario.

### Cosa abbiamo costruito

La prima pagina, `index.html`. Il nome è speciale: è il file che i server mostrano di default quando si visita un indirizzo, quindi la home si chiama sempre così.

Ogni pagina HTML ha due parti. Il `<head>` contiene informazioni *sulla* pagina, invisibili: la codifica dei caratteri (`charset="UTF-8"`, senza cui gli accenti si rompono), il viewport (che adatta la pagina agli schermi dei telefoni) e il `<title>` che appare nella linguetta del browser e su Google. Il `<body>` contiene tutto ciò che si vede.

Dentro il body abbiamo usato i tag semantici: `<header>` per la testata con nome e menu, `<main>` per il contenuto principale, `<footer>` per il piè di pagina. Non sono obbligatori — si potrebbe usare solo `<div>` — ma dicono a Google e agli screen reader che cosa è ogni blocco. Il menu è un `<nav>` con dentro dei link `<a href="...">`: l'attributo `href` è la destinazione, il testo tra i tag è ciò che si clicca. I link puntano a pagine che ancora non esistono e che creeremo nella Lezione 3.

Regole raccolte per strada: un solo `<h1>` per pagina (poi `h2`...`h6` in ordine gerarchico); ogni immagine deve avere un attributo `alt` con la descrizione, per accessibilità e per i motori di ricerca.

### Prossimo passo

Lezione 2: il CSS. La pagina funziona ma è brutta, perché il browser applica solo il suo stile di default. Creeremo un foglio di stile condiviso e definiremo tipografia, colori e layout ispirati al sito di riferimento.

---

## Lezione 2 — Il CSS: tipografia, colori e layout

### La teoria

Il CSS è un elenco di regole nella forma `selettore { proprietà: valore; }`. Il selettore dice a chi si applica la regola: un tag (`h1`, tutti i titoli h1), una classe assegnata nell'HTML (`.galleria`), o una combinazione (`nav a`, i link dentro il menu). Esistono anche pseudo-classi come `:hover`, che si attivano in certe condizioni, per esempio col mouse sopra l'elemento.

Quando due regole toccano lo stesso elemento, decide la cascata: vince la regola più specifica (una classe batte un tag), e a parità di specificità vince l'ultima scritta. Da qui il nome Cascading Style Sheets.

Ogni elemento della pagina è un rettangolo descritto dal box model: contenuto, padding (spazio interno), border, margin (spazio esterno). Gran parte del layout consiste nel dosare questi spazi. Abbiamo impostato `box-sizing: border-box` su tutto, così padding e bordi sono inclusi nella larghezza dichiarata e i conti tornano sempre. Il trucco `margin: 0 auto` su un blocco con larghezza massima lo centra orizzontalmente: i margini laterali automatici si spartiscono lo spazio in parti uguali.

Lo stile vive in un file separato (`css/style.css`) collegato con `<link rel="stylesheet" href="...">` nell'head. Il percorso è relativo al file HTML. Il vantaggio: tutte le pagine condividono lo stesso foglio, e una modifica si propaga ovunque.

Altri concetti incontrati. Le custom properties (`--nome: valore` dentro `:root`, lette con `var(--nome)`) sono variabili CSS: definiamo la palette una volta sola e la riusiamo ovunque. Le unità `rem` sono multipli della dimensione base del browser, preferibili ai pixel perché rispettano le preferenze dell'utente. `font-family` accetta un elenco di font di riserva. `display: flex` su un contenitore mette i figli in fila: con `gap` si distanzia, con `justify-content: center` si centra, con `flex-wrap: wrap` si manda a capo sugli schermi stretti — è così che è fatto il menu. Ogni browser applica stili di default leggermente diversi, quindi si parte con un mini-reset (`* { margin: 0; padding: 0; }`) per avere una base identica ovunque. Infine `max-width: 100%` sulle immagini impedisce che sbordino sugli schermi piccoli.

### Le scelte di design

Palette ispirata alla liuteria: fondo bianco caldo come la carta, testo quasi nero, accento marrone legno. Tipografia serif (Georgia) con titoli senza grassetto e spaziatura tra le lettere: eleganza artigianale, non urlata. Contenuto limitato a 900px di larghezza e centrato, perché le righe troppo lunghe stancano l'occhio. Tanto spazio vuoto: è lo spazio bianco a dare il senso di calma del sito di riferimento.

### Prossimo passo

Lezione 3: le altre pagine (Chitarre, Design, Chi sono, Contatti) e il problema del menu ripetuto su ogni pagina.

---

## Lezione 3 — Il sito multi-pagina e la navigazione

### La teoria

Un sito è un insieme di file HTML autonomi collegati da link: cliccare `<a href="chitarre.html">` fa semplicemente caricare quel file al browser. Il "sito" come entità unica emerge dai collegamenti e dalla coerenza visiva, garantita dal foglio di stile condiviso.

Qui si incontra il primo vero limite dell'HTML puro: non esiste un modo nativo per includere un pezzo condiviso (header, menu, footer) in più pagine. Le strade sono tre. Copiare il blocco in ogni file: semplice, ma ogni modifica va ripetuta ovunque. Iniettarlo con JavaScript al caricamento. Oppure usare un generatore di siti statici (come Astro o Eleventy) che assembla le pagine da componenti condivisi prima della pubblicazione. Con cinque pagine la copia è gestibile, quindi per ora copiamo — sapendo che è proprio questo dolore che i generatori statici sono nati per eliminare. Se il sito crescerà, migreremo.

Ogni pagina ha il proprio `<title>` nell'head, diverso dalle altre: è ciò che appare nella linguetta del browser e come titolo del risultato su Google.

Per evidenziare nel menu la pagina corrente si usa una classe: nell'HTML della pagina Chitarre il link a se stessa porta `class="active"`, e nel CSS la regola `nav a.active` (il punto indica una classe) gli dà colore e sottolineatura. È il primo esempio del pattern più comune del web: l'HTML marca gli elementi con classi, il CSS le veste.

Dettagli incontrati: `mailto:` in un href apre il programma di posta dell'utente; `<br>` forza un a capo dentro un paragrafo; `<em>` è il corsivo con valore di enfasi.

### Cosa abbiamo costruito

Quattro nuove pagine — `chitarre.html`, `design.html`, `about.html`, `contatti.html` — con header e footer identici alla home, ognuna con il proprio title, la propria classe active nel menu e un contenuto segnaposto. Le gallerie di Chitarre e Design arriveranno nella Lezione 4, il form di contatto nella Lezione 7.

### Prossimo passo

Lezione 4: la galleria dei lavori — griglia di immagini responsive e schede prodotto con il pulsante "contattami per acquistare".

---

## Lezione 4 — La galleria e le schede prodotto

### La teoria

CSS Grid è lo strumento per i layout a griglia (Flexbox resta quello per le file singole, come il menu). La regola chiave è `grid-template-columns: repeat(auto-fit, minmax(250px, 1fr))`: crea tante colonne quante ne stanno nel contenitore, larghe almeno 250px, che si spartiscono equamente lo spazio (`1fr` = una frazione). Il risultato è una griglia che da sola diventa a tre colonne su desktop e a una colonna su telefono, senza media query né altro codice: questo è il design responsive nella sua forma più pulita.

Le foto dei lavori avranno formati diversi tra loro. Per una griglia ordinata si impone a ogni immagine una proporzione fissa con `aspect-ratio: 4 / 3` e le si dice di riempire il riquadro ritagliando l'eccesso con `object-fit: cover` — riempie senza deformare. La proprietà `transition` rende graduale un cambiamento di stile (per esempio l'opacità al passaggio del mouse) invece che istantaneo.

Il pattern strutturale è quello di ogni negozio online: una card nella griglia (foto, nome, prezzo) che linka alla pagina dettaglio del pezzo (foto grande, descrizione, specifiche, prezzo, pulsante di contatto). La card è un unico `<a>` che contiene immagine e testi, così l'intera area è cliccabile. Il "pulsante" della pagina dettaglio non è un elemento speciale: è un normale link vestito da bottone con bordo, padding e `display: inline-block`. Una lezione generale del CSS: l'aspetto non dipende dal tag ma dallo stile che gli si dà.

Dettagli incontrati: `<ul>`/`<li>` per gli elenchi (con `list-style: none` per togliere i pallini), `style="..."` direttamente su un elemento è il CSS "inline", comodo per un ritocco singolo ma da non abusare perché sfugge al foglio di stile condiviso.

### Cosa abbiamo costruito

Le gallerie di Chitarre (tre strumenti, di cui uno segnato "Venduta") e Design (tre oggetti), più `chitarra-01.html`, il template della pagina dettaglio: foto grande, descrizione, elenco specifiche, prezzo e pulsante "Contattami per questo pezzo" che porta ai contatti. Per ogni nuovo pezzo reale basterà copiare il template, rinominarlo, sostituire testi e foto e aggiungere la scheda in galleria. Le immagini sono ancora segnaposto (picsum.photos con "seed" fisso, così non cambiano a ogni ricaricamento).

### Prossimo passo

Lezione 5: JavaScript — menu mobile e lightbox per ingrandire le foto.

---

## Lezione 5 — JavaScript: menu mobile e lightbox

### La teoria

Quando il browser carica l'HTML lo trasforma in una struttura viva in memoria, il DOM (Document Object Model). JavaScript non tocca i file: modifica il DOM, e la pagina si ridisegna all'istante. Il pattern che copre il 90% del JavaScript di un sito vetrina è in tre mosse: trova un elemento (`document.querySelector('.classe')` — accetta gli stessi selettori del CSS), ascolta un evento (`addEventListener('click', ...)`), reagisci (una funzione, spesso scritta come arrow function `() => { ... }`).

La reazione più elegante è non disegnare nulla: JavaScript aggiunge o toglie una classe (`classList.toggle('aperto')`) e il CSS, che ha già una regola per quella classe, fa il lavoro visivo. Comportamento in JS, aspetto in CSS: ognuno il suo mestiere. JavaScript può anche creare elementi dal nulla (`document.createElement`, `appendChild`): il lightbox è un overlay costruito così, una volta sola, senza doverne copiare l'HTML in ogni pagina.

Il file JS è unico e condiviso (`js/script.js`), collegato nell'head con `<script src="..." defer>`: l'attributo `defer` dice al browser di scaricarlo subito ma eseguirlo solo a pagina caricata, quando gli elementi da cercare esistono già.

Sul versante CSS sono arrivate le media query: `@media (max-width: 600px) { ... }` racchiude regole valide solo sotto una certa larghezza di schermo. È il secondo pilastro del responsive, complementare alla griglia auto-adattante. Sotto i 600px il menu scompare e appare il bottone ☰; al clic il JS aggiunge la classe `aperto` e il menu ricompare in colonna. Altre novità: `position: fixed` con `inset: 0` per un overlay che copre la finestra, `rgba()` per colori semi-trasparenti, `z-index` per stare sopra tutto, l'unità `vh` (percentuale dell'altezza della finestra), e l'attributo `aria-label` che dà un nome ai bottoni-icona per gli screen reader.

### Cosa abbiamo costruito

`js/script.js` con due funzionalità: il menu hamburger per mobile e il lightbox (clic su una foto grande → si apre a schermo intero su fondo scuro; si chiude con un clic o con Esc). Ogni pagina ha guadagnato due righe: il `<script defer>` nell'head e il `<button class="menu-toggle">` prima del nav.

### Incidente di percorso, istruttivo

Uno script di modifica automatica dei file ha corrotto la codifica dei caratteri: ogni "è" era diventato "ÃÂ¨". È il classico errore di encoding: gli stessi byte letti con una codifica sbagliata (Latin-1 invece di UTF-8) e riscritti producono spazzatura. Riparato con la libreria Python ftfy. Morale: la codifica dei caratteri non è un dettaglio — è il motivo per cui ogni pagina dichiara `<meta charset="UTF-8">`.

### Secondo incidente istruttivo: la cache del browser

Su Safari il menu hamburger compariva anche a schermo intero e il lightbox sembrava non funzionare. I file erano corretti: era la cache. I browser conservano copie locali di CSS, JS e immagini per non riscaricarli a ogni visita — ottimo per gli utenti, insidioso durante lo sviluppo, perché si finisce a guardare una versione vecchia del proprio lavoro. Senza il CSS nuovo, il bottone ☰ non aveva la regola `display: none` (quindi appariva sempre) e l'overlay del lightbox, privo di stile, finiva invisibile in fondo alla pagina. Soluzione: svuotare la cache (in Safari: menu Sviluppo → Svuota le cache, poi ricaricare; il menu Sviluppo si abilita da Impostazioni → Avanzate). I professionisti prevengono il problema con il cache busting (`style.css?v=2`: cambiando l'URL il browser riscarica il file) o disabilitando la cache nei DevTools durante lo sviluppo.

### Prossimo passo

Lezione 6: la versione bilingue italiano/inglese, con struttura a cartelle /it/ e /en/ e selettore di lingua.

---

## Lezione 6 — Il sito bilingue

### La teoria

L'approccio standard per un sito multilingue statico — lo stesso del sito di riferimento — è una cartella per lingua: `it/` ed `en/`, con dentro le stesse pagine, stessi nomi di file, contenuti tradotti. I vantaggi: URL puliti e prevedibili, Google indicizza le versioni separatamente, e il selettore lingua è banale perché da `it/pagina.html` basta linkare `../en/pagina.html`. Ogni versione dichiara la propria lingua nell'attributo `lang` del tag `<html>`.

Il concetto nuovo sono i percorsi relativi con `..`, che significa "sali di una cartella" (identico alla shell). Le pagine ora vivono dentro `it/` ed `en/`, ma CSS e JavaScript restano in radice, condivisi: ogni pagina li raggiunge con `../css/style.css` e `../js/script.js`. Una modifica allo stile continua a propagarsi a tutte le pagine di entrambe le lingue.

La radice del sito ha una nuova `index.html` minimale il cui unico compito è reindirizzare: `<meta http-equiv="refresh" content="0; url=it/index.html">` dice al browser "dopo 0 secondi vai lì". È il redirect più semplice; i servizi di hosting ne offrono di più eleganti, anche con rilevamento automatico della lingua del browser.

Il rovescio della medaglia del sito bilingue: ogni contenuto ora esiste in due copie. Una nuova chitarra va aggiunta in `it/chitarre.html` e in `en/chitarre.html`. La duplicazione raddoppia — altro argomento a favore dei generatori statici, quando il sito crescerà.

### Cosa abbiamo costruito

Le sei pagine italiane sono migrate in `it/` (con i percorsi corretti), le sei inglesi tradotte in `en/`, ognuna con il selettore lingua nel menu (la voce grigia EN/IT che porta alla stessa pagina nell'altra lingua, regola CSS `nav a.lingua`). In radice la nuova index di redirect. Abbiamo anche scritto un mini link checker in Python che estrae ogni `href` e `src` locale dalle pagine e verifica che il file di destinazione esista: tutti i collegamenti risultano validi. Automatizzare i controlli invece di cliccare a mano è un'abitudine che paga.

### Prossimo passo

Lezione 7: il form di contatto funzionante senza backend, con un servizio esterno.

---

## Intermezzo — Condividere una demo

Per far vedere il sito a Christian prima della pubblicazione vera: Netlify Drop (app.netlify.com/drop) permette di trascinare la cartella del sito nel browser e ottenere in pochi secondi un URL pubblico gratuito (es. christian-liutaio.netlify.app), visitabile da cellulare e PC. Per aggiornare la demo si ritrascina la cartella e l'URL resta lo stesso. Il sito è pubblico ma non indicizzato dai motori di ricerca, quindi di fatto lo vede solo chi ha il link. Nella Lezione 8 il flusso diventerà automatico con Git.

Materiali richiesti a Christian: biografia in tre paragrafi, due righe di presentazione per la home e, per ogni pezzo, nome, materiali, misure, anno, prezzo e breve descrizione. Foto in JPEG, lato lungo almeno 1600px, luce naturale, sfondo pulito; per ogni chitarra fronte, retro e un dettaglio. Andranno in una cartella img/, compresse — le foto pesanti sono la prima causa di siti lenti.

---

## Lezione 7 — Il form di contatto

### La teoria

Il tag `<form>` raccoglie campi e al clic sul bottone di invio (`type="submit"`) spedisce i dati all'URL nel suo attributo `action`, col metodo `POST` (i dati viaggiano nel corpo della richiesta, non nell'URL come col metodo GET). Ogni campo — `<input>` per una riga, `<textarea>` per più righe — ha un attributo `name` che diventa la chiave del dato. Ogni campo ha anche una `<label>` agganciata via `for`/`id`: cliccarla attiva il campo, e gli screen reader capiscono cosa chiede. Il browser offre validazione gratuita: `required` blocca l'invio a campo vuoto, `type="email"` pretende un indirizzo plausibile.

Ma a chi spedisce i dati? Qui sta la lezione grossa. Il nostro sito è statico: file che il server consegna e il browser interpreta. Ricevere dati e trasformarli in un'email richiede codice in esecuzione su un server — un backend — con costi e manutenzione. È il confine fondamentale del web: sito statico = consegna di file, sito dinamico = esecuzione di codice. Per un modulo di contatto non vale la pena costruire un backend: servizi come Formspree fanno da backend a noleggio. Il form punta al loro URL e loro inoltrano i messaggi via email (piano gratuito: 50 al mese). Il form inglese usa lo stesso ID di quello italiano, così tutto arriva nella stessa casella.

Sul CSS: i campi dei form non ereditano il font della pagina di default (`font: inherit` lo impone), i `<button>` arrivano con sfondo grigio e cursore normale da azzerare, e `:focus` è la pseudo-classe del campo selezionato, dove sostituiamo l'outline di default con il bordo color legno.

### Cosa abbiamo costruito

Form Nome/Email/Messaggio nelle pagine contatti di entrambe le lingue, con stile coerente col sito. Il form non è ancora attivo: nell'`action` c'è il segnaposto IL_TUO_ID, da sostituire con l'ID vero che Formspree assegna alla registrazione (gratuita, con l'email di Christian che riceverà i messaggi).

### Prossimo passo

Lezione 8: pubblicazione — Git, hosting, dominio.

---

## Lezione 8 — Git e la pubblicazione

### La teoria

Git è un sistema di controllo versione: fotografa lo stato dei file e conserva l'intera storia del progetto. I concetti: il repository è la cartella sotto controllo (`git init` la inizializza); lo staging (`git add`) sceglie cosa includere nella prossima fotografia; il commit (`git commit -m "messaggio"`) è la fotografia stessa, immutabile e descritta; il remote è una copia del repository su un server — per noi GitHub — e il push (`git push`) vi spedisce i commit locali. Il file `.gitignore` elenca ciò che Git deve ignorare (file di sistema come .DS_Store, artefatti temporanei). Con Git si può tornare a qualsiasi versione passata, vedere ogni differenza tra versioni, e collaborare in più persone sullo stesso progetto.

La pubblicazione moderna incatena tre servizi. GitHub ospita il repository. Netlify (hosting statico, gratuito per siti come il nostro) osserva il repository: a ogni push scarica i file e li ripubblica, in circa trenta secondi. Il ciclo di lavoro diventa: modifica → commit → push → sito aggiornato. Il terzo pezzo è il dominio: si compra da un registrar (10-15 euro l'anno), si collega a Netlify nelle impostazioni, e il certificato HTTPS — il lucchetto che cifra il traffico — viene emesso e rinnovato automaticamente e gratuitamente (Let's Encrypt). Prima del dominio vero, il sito vive su un sottodominio gratuito tipo christian-liutaio.netlify.app, che funge anche da demo.

Perché l'hosting statico è gratuito o quasi? Perché servire file senza eseguire codice costa pochissimo: è il premio dell'architettura statica scelta all'inizio. Il form Formspree diventerà operativo proprio con la pubblicazione, dato che rifiuta richieste da file locali.

### Checklist operativa (sul Mac, nel Terminale)

Nella cartella del sito: `git init`, `git add .`, `git commit -m "Prima versione del sito"`. Su github.com: nuovo repository "sito-christian", poi `git remote add origin URL`, `git branch -M main`, `git push -u origin main`. Su netlify.com: Add new site → Import an existing project → GitHub → sito-christian (build command vuoto, publish directory la radice). Ogni aggiornamento futuro: add, commit, push.

### Traguardo: il sito è online (6 luglio 2026)

Percorso completato: repository su GitHub (github.com/FrancescoGnan/site-christian), pubblicazione automatica su Netlify, sito raggiungibile su https://christian-tracchi.netlify.app. Il ciclo di aggiornamento è: modifica → `git add .` → `git commit -m "messaggio"` → `git push` → il sito si aggiorna da solo in circa trenta secondi.

Aggiornamenti di contenuto già fatti: bio ufficiale nella pagina Chi sono (in italiano e in inglese), email vera ovunque, nome completo "Christian Tracchi" in intestazioni, titoli e footer di tutte le pagine.

Form di contatto attivato su Formspree e funzionante (6 luglio 2026). Il percorso di costruzione si ferma qui in attesa dei materiali di Christian.

---

## Lezione 9 — Tipografia: Helvetica e Georgia (provata e annullata)

*Nota: questa modifica è stata provata e poi annullata — la versione tutta-serif originale è rimasta quella ufficiale. La teoria resta valida e documentata qui sotto. Con Git, annullare modifiche non ancora committate si fa con `git restore <file>`; qui è bastato ripristinare le regole precedenti.*

### La teoria

Il CSS non incorpora i font: li chiede al sistema operativo di chi visita. Per questo `font-family` è sempre una lista di ripieghi (font stack): `'Helvetica Neue', Helvetica, Arial, sans-serif` userà Helvetica Neue sul Mac, Arial su Windows dove Helvetica non esiste, e in ultima istanza un sans-serif qualsiasi. Se serve un font identico ovunque, si usano i web font (es. Google Fonts), che il browser scarica insieme alla pagina — possibile evoluzione futura.

`font-weight` accetta valori numerici da 100 a 900: 400 è il regular, 600 il semibold, 700 il bold. Il sistema deve però possedere fisicamente quel peso: l'Helvetica classica ha solo regular e bold, Helvetica Neue ha una gamma più ampia; se un peso manca, il browser ripiega sul più vicino (o lo "finge" ingrossando i tratti, con risultati mediocri).

Il sistema tipografico scelto è un classico abbinamento sans + serif: Helvetica (bold per h1 e menu, semibold per sottotitolo, selettore lingua e h2/h3) per la struttura e la voce "design", Georgia — serif disegnata apposta per lo schermo — per il corpo testo, il calore e la leggibilità dei paragrafi lunghi. I due font sono ora variabili CSS (`--font-sans`, `--font-serif`): cambiare l'intera tipografia del sito significherà toccare due righe. Essendo tutto nel foglio di stile condiviso, la modifica si applica coerentemente a tutte le pagine in entrambe le lingue. Rimosso anche il corsivo dal sottotitolo: era un vezzo da serif, con l'Helvetica non ha senso.

---

## Lezione 10 — Il carosello in home e la bio in breve

### La teoria

Un carosello è un trucco di geometria più che di codice. Le slide stanno una accanto all'altra in un binario flex; il contenitore ha `overflow: hidden` e mostra solo una "finestra" larga una slide; il JavaScript sposta il binario con `transform: translateX(-100%)`, `-200%` e così via, e la `transition` CSS rende lo spostamento fluido. Ogni slide è un link `<a>`: cliccarla porta alla sezione che rappresenta (Chitarre o Design). La didascalia è un paragrafo con `position: absolute` ancorato in basso dentro la slide (che è il suo riferimento grazie a `position: relative`), su un velo scuro semitrasparente.

Il JavaScript ha introdotto pezzi nuovi. `setInterval(funzione, ms)` esegue una funzione a ripetizione — è il motore dello scorrimento automatico ogni 4 secondi — e `clearInterval` lo ferma: per cortesia il carosello si mette in pausa quando il mouse ci sta sopra. L'operatore modulo `%` (resto della divisione) fa girare in tondo l'indice: dopo l'ultima slide si torna alla prima. I template literal (`` `translateX(-${i * 100}%)` ``) incorporano valori nelle stringhe. I puntini di navigazione non sono scritti nell'HTML: li genera il JS, uno per slide trovata, così aggiungere una slide non richiede di toccare altro.

La lezione più importante è però il guardiano: `script.js` è condiviso da tutte le pagine ma il carosello esiste solo in home, quindi tutto il blocco è dentro `if (carosello) { ... }`. Senza, sulle altre pagine il codice cercherebbe elementi inesistenti e l'errore bloccherebbe anche menu e lightbox. Regola generale per codice condiviso: prima di usare un elemento, verificare che esista.

### Cosa abbiamo costruito

La home ristrutturata in entrambe le lingue: sotto la testata, la "vetrinetta" — carosello a scorrimento automatico con sei foto tratte dalle gallerie Chitarre e Design, ognuna cliccabile verso la propria sezione, con didascalia e puntini di navigazione — e sotto, il riassunto in un paragrafo della biografia con link alla versione completa.

Aggiunte in seconda battuta le frecce laterali semitrasparenti per lo scorrimento manuale: anche loro generate dal JavaScript (l'HTML resta identico nelle due lingue), posizionate con `position: absolute` rispetto al carosello e centrate verticalmente con `calc()`, che fa aritmetica tra unità diverse (percentuali e rem). I caratteri ‹ › sono inseriti come entità HTML (`&#8249;`, `&#8250;`).

Terzo scontro con la cache: il carosello "non scorreva" perché il browser serviva il CSS vecchio (il JavaScript nuovo creava i puntini, ma senza le regole flex le slide restavano impilate). Stavolta, anziché sperare nello svuotamento manuale, abbiamo applicato il cache busting per davvero: i collegamenti sono diventati `style.css?v=10` e `script.js?v=10`. Per il browser un URL diverso è un file diverso, quindi lo riscarica per forza. D'ora in poi, a ogni modifica di CSS o JS basterà incrementare il numero di versione.

### Caccia al bug: un caso di scuola

Risolta la cache, il carosello ancora non scorreva. La caccia è stata metodica e merita il verbale. Primo test, bypassare il JavaScript: dalla console del browser abbiamo applicato a mano `style.transform = 'translateX(-100%)'` al binario — la slide si è mossa, quindi CSS e geometria erano innocenti. Secondo test, leggere la console: `ReferenceError: Can't find variable: slides` dentro `vaiA`. La funzione non trovava più le variabili dichiarate nel suo stesso blocco.

Il colpevole: la prima versione dichiarava le funzioni dentro un blocco `if (carosello) { ... }`. Le dichiarazioni di funzione dentro i blocchi hanno semantiche storicamente ambigue — il retaggio di compatibilità noto come "Annex B" delle specifiche ECMAScript — e su Safari la funzione perdeva il collegamento con le variabili `const`/`let` del blocco, mentre Chrome perdonava. La cura, che è anche una regola d'oro di stile: le funzioni si definiscono dentro altre funzioni, mai dentro gli `if`. Il carosello ora vive in una funzione `avviaCarosello()` che sulle pagine senza carosello esce subito con un return anticipato (guard clause) — stesso effetto del guardiano, semantica pulita ovunque.

Le morali: la console è il confessionale del browser, e uno stack trace (file:riga) porta dritti al punto; il debugging efficace divide il problema a metà a ogni test (prima il rendering, poi gli eventi); e "funziona su Chrome" non significa "funziona". Già che c'eravamo: l'errore innocuo `favicon.ico` in console ricorda che al sito manca ancora l'icona della linguetta del browser — nella lista dei ritocchi futuri.

### Cose rimaste da fare

Inserire indirizzo e telefono veri del laboratorio. Sostituire le foto segnaposto e i pezzi di esempio con i lavori veri (cartella img/, JPEG compressi). Quando il sito è maturo: comprare il dominio e collegarlo a Netlify. Miglioramenti futuri possibili: meta description e favicon (SEO di base), pagine dettaglio individuali per ogni pezzo, eventuale migrazione a un generatore statico se la manutenzione doppia lingua diventa pesante.
