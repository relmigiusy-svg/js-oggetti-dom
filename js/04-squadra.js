// Traccia 04 · La pagina della squadra
// La consegna è nel README, alla voce "04 · La pagina della squadra".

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
  1 - Preparazione: quali elementi della pagina mi servono?
  2 -
  3 -
*/

// # Il tuo codice

//Scrivi la funzione creaCardGiocatrice(giocatrice): prende una giocatrice, 
// la scompone con il destructuring e restituisce il testo HTML della sua card, fatto così 

function creaCardGiocatrice(giocatrice) {
  const { nome, ruolo, numero } = giocatrice;
  return `<article class="card-giocatrice">
  <span class="numero-maglia">${numero}</span>
  <h2>${nome}</h2>
  <p>${ruolo}</p>
</article>
 `;
}

//Scrivi la funzione mostraSquadra(). Mette nel section #contenitore-squadra le card di tutte le giocatrici, 
// con una sola scrittura alla fine, e scrive Giocatrici: 6 nel paragrafo #conteggio-squadra. 
// Il numero lo conta JavaScript.

//ora mi trovo con il get element le i due ID dell'HTML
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