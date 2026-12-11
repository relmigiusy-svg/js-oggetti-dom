// Traccia 05 · La nuova giocatrice
// La consegna è nel README, alla voce "05 · La nuova giocatrice".

// # I dati: sono già pronti, non cambiarli.
const squadraPallavolo = [
  { nome: 'Giulia Neri', ruolo: 'Palleggiatrice', numero: 7 },
  { nome: 'Sofia Russo', ruolo: 'Opposto', numero: 11 },
  { nome: 'Marta Colombo', ruolo: 'Schiacciatrice', numero: 4 },
  { nome: 'Elisa Ricci', ruolo: 'Schiacciatrice', numero: 9 },
  { nome: 'Chiara Gallo', ruolo: 'Centrale', numero: 13 },
  { nome: 'Irene Moretti', ruolo: 'Libero', numero: 1 },
];

/*
  STEPS
  1 - Preparazione: che cosa riprendo dalla traccia 04? Quali elementi del form mi servono?
  2 -
  3 -
*/

// # Il tuo codice

//richiamo le funzioni dell'esercizio precedente

function creaCardGiocatrice(giocatrice) {
  const { nome, ruolo, numero } = giocatrice;
  return `<article class="card-giocatrice">
  <span class="numero-maglia">${numero}</span>
  <h2>${nome}</h2>
  <p>${ruolo}</p>
</article>
 `;
}

const contenitoreSquadra = document.getElementById("contenitore-squadra");
const conteggioSquadra = document.getElementById("conteggio-squadra")

function mostraSquadra() {
  let cardGiocatrice = " "; // creo una variabile vuota dove all'interno vado a mettere
  squadraPallavolo.forEach((giocatrice) => {
    cardGiocatrice += creaCardGiocatrice(giocatrice)
  })

  //devo aggiungerlo nel conteggio squadra
  contenitoreSquadra.innerHTML = cardGiocatrice;

  // lo devo aggiungere nel paragrafo quini sarà un inner text
  conteggioSquadra.innerText = `Giocatrici: ${squadraPallavolo.length}`
}

// si mette questo per visualizzare
mostraSquadra();

//leggi il nome (senza gli spazi intorno), il ruolo e il numero di maglia.
//  Il numero va trasformato in un numero: dal campo arriva sempre un testo;

const Nome = document.getElementById("campo-nome");
const Ruolo = document.getElementById("campo-ruolo");
const Numero = document.getElementById("campo-numero")

// mi devo salvare l'intero form all'interno del quale andranno salvati tutti i dati
const moduloGiocatrice = document.getElementById("modulo-giocatrice");

const messaggioErrore = document.getElementById("messaggio-form");

/* se manca anche solo uno dei tre, nel paragrafo #messaggio-form 
scrivi Compila tutti i campi con la classe errore;  */

moduloGiocatrice.addEventListener('submit', function (event) {
  event.preventDefault()

  //per poter leggere il valore delle costanti uso value, richiamando le costanti

  const campoNome = campoNome.value.trim();
  const campoRuolo = campoRuolo.value.trim();
  const campoNumero = campoNumero.value.trim();
  // ricorda che per leggere il valore senza spazi devo utilizzare trim.

  if (campoNome === '' || campoRuolo === '' || campoNumero === '') {
    messaggioErrore.innerText = 'Compila tutti i campi';
  }


})



