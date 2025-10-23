// 🔹 Exercice 2 — Calcul simple

// Créer deux variables a et b, puis afficher :

// leur somme

// leur différence

// leur produit

// leur quotient

// ➡️ Variante : arrondir le quotient à 2 décimales.

let a = 5
let b = 2

function som(a, b){
    return a + b 
}
console.log("la som de a, b et " + som(a, b))


function différence(a, b){
    return a - b 
}
console.log("la différence de a, b et " + différence(a, b))

function produit(a, b){
    return a * b 
}
console.log("le produit de a, b et " + produit(a, b))

function quotient(a, b){
    return a / b 
}
console.log("le quotient de a, b et " + quotient(a, b))