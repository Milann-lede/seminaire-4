// Tableau de nombres
const tableau = [1, 3, 5, 7, 9];

// Boucle while : répète tant que la condition est vraie
let i = 0;
while (i < tableau.length) {
    console.log(tableau[i]); // Affiche chaque élément du tableau
    i = i + 1; // Incrémente i
}

// Boucle do...while : exécute au moins une fois avant de tester la condition
let j = 0;
do {
    console.log(tableau[j]); // Affiche chaque élément
    j = j + 1; // Incrémente j
} while (j < tableau.length);

// Boucle for classique : compteur de 0 à la fin du tableau
for (let i = 0; i < tableau.length; i++) {
    console.log(tableau[i]); // Affiche chaque élément
}

// Boucle for...in : parcourt les index (positions) du tableau
for (let i in tableau) {
    console.log(i); // Affiche l'index
}

// Boucle for...of : parcourt directement les valeurs du tableau
for (let element of tableau) {
    console.log(element); // Affiche la valeur
}
