/* ============================================================
   Questo sito è stato realizzato da Francesco Gnan
   mail: francesco.gnan10@gmail.com
   data: 6 luglio 2026
   ============================================================ */

/* script.js — [FILE CREATO NELLA LEZIONE 5]
   Unico file JavaScript del sito: menu mobile + lightbox.
   I commenti su una riga in JS iniziano con // */


/* ---- 1. MENU MOBILE ---- */

// document = l'intera pagina caricata (il DOM).
// querySelector trova il PRIMO elemento che corrisponde a un
// selettore CSS — gli stessi selettori che usi nel foglio di stile.
const bottoneMenu = document.querySelector('.menu-toggle');
const menu = document.querySelector('nav');

// addEventListener = "quando succede questo evento, esegui questa
// funzione". () => { ... } è una funzione anonima (arrow function).
bottoneMenu.addEventListener('click', () => {
  // toggle: aggiunge la classe se manca, la toglie se c'è.
  // Il lavoro visivo lo fa il CSS (regola "nav.aperto").
  // Questo è il pattern chiave: JS cambia le classi, CSS le veste.
  menu.classList.toggle('aperto');
});


/* ---- 2. LIGHTBOX ---- */

// JavaScript può anche CREARE elementi. Costruiamo l'overlay una
// volta sola qui, così non serve aggiungere HTML a ogni pagina.
const lightbox = document.createElement('div');
lightbox.className = 'lightbox';
lightbox.innerHTML = '<img src="" alt="">';   // HTML interno dell'overlay
document.body.appendChild(lightbox);          // lo aggancia in fondo al body

const fotoGrande = lightbox.querySelector('img');

// querySelectorAll trova TUTTI gli elementi corrispondenti.
// "main > img" = solo le immagini figlie DIRETTE di main:
// le foto delle schede in galleria sono escluse (stanno dentro
// dei link <a> e cliccarle deve navigare, non ingrandire).
document.querySelectorAll('main > img').forEach((foto) => {
  foto.style.cursor = 'zoom-in';   // il cursore suggerisce il clic

  foto.addEventListener('click', () => {
    fotoGrande.src = foto.src;     // copia la foto nell'overlay
    fotoGrande.alt = foto.alt;
    lightbox.classList.add('visibile');
  });
});

// Un clic qualsiasi sull'overlay lo chiude
lightbox.addEventListener('click', () => {
  lightbox.classList.remove('visibile');
});

// ... e anche il tasto Esc. L'evento keydown porta con sé
// un oggetto con i dettagli: quale tasto, quali modificatori, ecc.
document.addEventListener('keydown', (evento) => {
  if (evento.key === 'Escape') {
    lightbox.classList.remove('visibile');
  }
});


/* ---- 3. CAROSELLO ---- [LEZIONE 10, riscritto nella 10c] */

// LEZIONE IMPARATA A CARO PREZZO: la prima versione dichiarava le
// funzioni dentro un blocco "if (carosello) { ... }". Le funzioni
// dichiarate dentro i blocchi hanno semantiche storicamente ambigue
// (retaggio "Annex B" delle specifiche): su Safari perdevano il
// collegamento con le variabili del blocco → ReferenceError.
// Regola d'oro: le funzioni si definiscono dentro altre FUNZIONI,
// mai dentro gli if. Il guardiano diventa un "return anticipato".
function avviaCarosello() {
  const carosello = document.querySelector('.carosello');
  if (!carosello) return;   // pagine senza carosello: si esce subito

  const binario = carosello.querySelector('.carosello-track');
  const slides = binario.children;        // le slide, in ordine
  const contenitorePunti = carosello.querySelector('.carosello-punti');
  let corrente = 0;                       // indice della slide visibile

  // Sposta il binario alla slide i.
  // L'operatore % (modulo, resto della divisione) fa "girare in
  // tondo" l'indice: dopo l'ultima slide si torna alla prima.
  function vaiA(i) {
    corrente = (i + slides.length) % slides.length;
    // Template literal: la stringa con `...${...}` incorpora valori.
    binario.style.transform = `translateX(-${corrente * 100}%)`;
    // aggiorna il puntino attivo
    contenitorePunti.querySelectorAll('.punto').forEach((punto, j) => {
      punto.classList.toggle('attivo', j === corrente);
    });
  }

  // Crea un puntino cliccabile per ogni slide
  for (let i = 0; i < slides.length; i++) {
    const punto = document.createElement('button');
    punto.className = 'punto' + (i === 0 ? ' attivo' : '');
    punto.setAttribute('aria-label', 'Vai alla foto ' + (i + 1));
    punto.addEventListener('click', () => vaiA(i));
    contenitorePunti.appendChild(punto);
  }

  // [LEZIONE 10b] Le frecce laterali per lo scorrimento manuale.
  // Anche loro create dal JS: l'HTML resta pulito e identico
  // nelle due lingue. La funzione evita di scrivere tutto due volte.
  function creaFreccia(classe, etichetta, direzione) {
    const freccia = document.createElement('button');
    freccia.className = 'freccia ' + classe;
    freccia.innerHTML = etichetta;
    freccia.setAttribute('aria-label',
      direzione > 0 ? 'Foto successiva' : 'Foto precedente');
    freccia.addEventListener('click', () => vaiA(corrente + direzione));
    carosello.appendChild(freccia);
  }
  creaFreccia('freccia-sx', '&#8249;', -1);   // ‹
  creaFreccia('freccia-dx', '&#8250;', +1);   // ›

  // Scorrimento automatico: setInterval esegue la funzione
  // ogni 4000 millisecondi.
  const avvia = () => setInterval(() => vaiA(corrente + 1), 4000);
  let timer = avvia();

  // Cortesia: in pausa finché il mouse è sopra (l'utente sta
  // guardando o sta per cliccare), riparte quando esce.
  carosello.addEventListener('mouseenter', () => clearInterval(timer));
  carosello.addEventListener('mouseleave', () => { timer = avvia(); });
}

avviaCarosello();
