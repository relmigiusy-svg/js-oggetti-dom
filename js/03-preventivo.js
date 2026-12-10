// Traccia 03 · Il preventivo urgente
// La consegna è nel README, alla voce "03 · Il preventivo urgente".

// # I dati: sono già pronti, non cambiarli.
const preventivoBase = {
  cliente: 'Studio Verdi',
  pagine: 5,
  prezzoPagina: 120,
  giorniConsegna: 20,
};

const datiFatturazione = {
  partitaIva: '01234567890',
  citta: 'Pavia',
};

/*
  STEPS
  1 - Preparazione: come faccio una copia di preventivoBase che posso cambiare?
  2 -
  3 -
*/

// # Il tuo codice

//adesso devo usare lo spread

const preventivoUrgente = { ...preventivoBase, prezzoPagina: 150, giorniConsegna: 7 };
console.log(preventivoBase);
console.log(preventivoUrgente);

const totaleBase = preventivoBase.pagine * preventivoBase.prezzoPagina
const totaleUrgente = preventivoUrgente.pagine * preventivoUrgente.prezzoPagina

//Stampa Base: 600 € in 20 giorni e Urgente: 750 € in 7 giorni. 
// I totali li calcola JavaScript: pagine per prezzo di una pagina.
console.log(`Base: ${totaleBase} € in ${preventivoBase.giorniConsegna} giorni`);
console.log(`Urgente: ${totaleUrgente} € in ${preventivoUrgente.giorniConsegna} giorni`)

//Crea preventivoCompleto, che unisce il preventivo urgente e datiFatturazione

const preventivoCompleto = { ...preventivoUrgente, ...datiFatturazione };
console.log(`${preventivoCompleto.cliente} · P.IVA ${preventivoCompleto.partitaIva} · ${preventivoCompleto.citta} · ${preventivoCompleto.giorniConsegna} giorni`)