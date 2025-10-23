// Saisire un nombre entre 0 et 20 pour une note Une mention est précisé selon la note :
const readline = require("readline").createInterface({
    input: process.stdin,
    output: process.stdout,
});

readline.question("Entrez un nombre : ", (input) => {

    if (input > 20) {
        console.log("Erreur: nombre inferieur à 20")
    }
    else if (input < 0) {
        console.log("Erreur: nombre superieur à 0")
    }
    if (input > 18) {
        console.log("très bien")
    } else if (input > 16) {
        console.log("bien")
    } else if (input > 14) {
        console.log("assez bien")
    }
    else if (input > 12) {
        console.log("moyen")
    }
    else if (input > 10) {
        console.log("faible")
    }
    else {
        console.log("Echec")
    } 

})