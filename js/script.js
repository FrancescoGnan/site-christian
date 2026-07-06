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
