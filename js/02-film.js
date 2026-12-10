// Traccia 02 · Il film della sera
// La consegna è nel README, alla voce "02 · Il film della sera".

// # I dati: sono già pronti, non cambiarli.
const filmDellaSera = {
  titolo: 'La vita è bella',
  regista: 'Roberto Benigni',
  anno: 1997,
  durataMinuti: 116,
  attori: ['Roberto Benigni', 'Nicoletta Braschi', 'Giorgio Cantarini'],
};

const prossimiFilm = [
  { titolo: 'Nuovo Cinema Paradiso', anno: 1988 },
  { titolo: 'Il postino', anno: 1994 },
  { titolo: 'La grande bellezza', anno: 2013 },
];

/*
  STEPS
  1 - Preparazione: quali chiavi di filmDellaSera mi servono?
  2 -
  3 -
*/

// # Il tuo codice

//con il destrucutring riduco il tempo di scrittura di codice

const { titolo, anno, regista, durataMinuti, attori } = filmDellaSera;

// scrivo una nuova costante dicendo prendimi questo da filmDellaSera
console.log(`${titolo} (${anno}), regia di ${regista}, ${durataMinuti} minuti`);

//adesso devo stampare Protagonisti: Roberto Benigni e Nicoletta Braschi
// quindi devo fare il destructuring di un array, perchè attori è un array

const [attore1, attore2, attore3] = attori;
//console.log(Attore1, Attore2)

console.log(`Protagonisti: ${attore1} e ${attore2}`);

//ADESSO DEVO INVECE STAMPARE In programma: Nuovo Cinema Paradiso (1988). MA UNA RIGA PER OGNI FILM
//USO IL FOREACH

prossimiFilm.forEach((film) => {
  const { titolo, anno } = film;
  console.log(`In programma: ${titolo} (${anno})`);
});

//allora mi devo ricordare che con il ForEach usando il ciclo posso stampare tutte e tre i film
//senxa scrivere tre console.log