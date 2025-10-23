// 🧩 Exercice 1 — Calcul du tarif de cinéma

// Objectif : combiner plusieurs conditions simples.
// // Entrées : âge du client
// // - moins de 12 ans : 5 €
// // - de 12 à 17 ans : 7 €
// // - adulte : 10 €
// // - senior (65 ans ou +) : 6 €

let ageClient = 12; 

if (ageClient < 12){
    console.log("5€");
} else if (ageClient >= 12 && ageClient <= 17){
    console.log("7€");
} else if (ageClient >= 65){
    console.log("6€");
}else {
    console.log("10€");
}

