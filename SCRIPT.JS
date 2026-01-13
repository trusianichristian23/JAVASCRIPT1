/* =======================
   ESERCIZIO 1
   Datatype principali
======================= */
function esercizio1() {
  // Number: numeri interi o decimali
  document.getElementById("paragrafo1").innerText =
    "Number: sono numeri, come 5 o 7.5";

  // String: parole o frasi tra virgolette
  document.getElementById("paragrafo2").innerText =
    "String: sono parole o frasi, come 'Ciao'";

  // Boolean: può avere solo due valori
  document.getElementById("paragrafo3").innerText =
    "Boolean: può essere true o false";

  // Undefined: variabile dichiarata ma senza valore
  document.getElementById("paragrafo4").innerText =
    "Undefined: valore non ancora assegnato";

  // Null: valore volutamente vuoto
  document.getElementById("paragrafo5").innerText =
    "Null: valore intenzionalmente vuoto";
}


/* =======================
   ESERCIZIO 2
   Oggetto
======================= */
function esercizio2() {
  // Creazione di un oggetto con più proprietà
  let animale = {
    nome: "Cane",
    colore: "Nero",
    eta: 3
  };

  // Stampa dell'oggetto nella console
  console.log(animale);

  // Messaggio per avvisare l'utente
  alert("Ho creato un oggetto, controlla la console");
}


/* =======================
   ESERCIZIO 3
   Addizione 12 + 20
======================= */
function esercizio3() {
  // Somma di due numeri
  let somma = 12 + 20;

  // Visualizzazione del risultato
  alert("La somma è: " + somma);
}


/* =======================
   ESERCIZIO 4
   Variabile x = 12
======================= */
function esercizio4() {
  // Dichiarazione della variabile x
  let x = 12;

  // Stampa del valore
  alert("Il valore di x è: " + x);
}


/* =======================
   ESERCIZIO 5
   Variabile name
======================= */
function esercizio5() {
  // Variabile stringa con il mio nome
  let name = "Christian";

  // Stampa del nome
  alert("Il mio nome è: " + name);
}


/* =======================
   ESERCIZIO 6
   Sottrazione 4 - x
======================= */
function esercizio6() {
  // Variabile x con valore 12
  let x = 12;

  // Sottrazione tra 4 e x
  let risultato = 4 - x;

  // Visualizzazione del risultato
  alert("Il risultato della sottrazione è: " + risultato);
}


/* =======================
   ESERCIZIO 7
   Confronto stringhe
======================= */
function esercizio7() {
  // Dichiarazione delle due stringhe
  let name1 = "john";
  let name2 = "John";

  // Verifica che le due stringhe siano diverse
  console.log("name1 è diverso da name2:", name1 !== name2);

  // Verifica dell'uguaglianza trasformando name2 in lowercase
  console.log(
    "Sono uguali in lowercase:",
    name1 === name2.toLowerCase()
  );

  // Avviso per l'utente
  alert("Controlla la console per i risultati");
}
