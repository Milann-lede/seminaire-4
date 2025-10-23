// 🧩 Exercice 2 — Validation d’un mot de passe

// Objectif : vérifier plusieurs conditions sur une chaîne.

// const motDePasse = "Abc123";


// Règles :

// au moins 6 caractères

// contient au moins une majuscule

// contient au moins un chiffre

// ➡️ Afficher “Mot de passe valide” ou “Mot de passe invalide”. 


const motDePasse = "Abc123"; 

if (motDePasse.length >= 6 && /[A-Z]/.test(motDePasse) && /[0-9]/.test(motDePasse)){
    console.log("Mot de passe validé !");
}else {
        console.log("Mot de passe invalide !");
}
