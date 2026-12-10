// Traccia 01 · La prenotazione
// La consegna è nel README, alla voce "01 · La prenotazione".

// # I dati: sono già pronti, non cambiarli.
const nomeCliente = 'Elena';
const numeroPersone = 4;
const orario = '20:30';

/*
  STEPS
  1 - Preparazione: come si chiamano le chiavi, se uso lo shorthand?
  2 - in una variabile chiamata prenotazioneTavolo scrivo la shorthand e lo stampo
  3 - Stampo Tavolo per 4 alle 20:30, a nome di Elena, con i valori letti dall'oggetto.
  4 - Scrivo la funzione creaRichiesta(tipoRichiesta, dettaglio). con le parentesi quadre.
*/

// # Il tuo codice
const prenotazioneTavolo = { nomeCliente, numeroPersone, orario };
console.log(prenotazioneTavolo);
console.log(`Tavolo per ${prenotazioneTavolo.numeroPersone} alle ${prenotazioneTavolo.orario}, a nome di ${prenotazioneTavolo.nomeCliente}`);

function creaRichiesta(tipoRichiesta, dettaglio) {
  return { [tipoRichiesta]: dettaglio };
}

// con la funzione ho creato una chiave di cui non ho il valore ancora e nemmeno il nome della chiave

console.log(creaRichiesta('allergia', 'glutine'));
console.log(creaRichiesta('seggiolone', 1));