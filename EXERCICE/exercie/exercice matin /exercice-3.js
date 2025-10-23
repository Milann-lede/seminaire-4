// Exercice 3 : Saisir une année, afficher si l'année est bisextile ou non

const readline = require("readline").createInterface({
    input: process.stdin,
    output: process.stdout,
});

readline.question("Entrez un nombre : ", (input) => {
    if (input % 4 == 0) {
        if (input % 100 != 0) {
            console.log("L'année est bissextile")
        } else if (input % 400 == 0) {
            console.log("L'année est bissextile")
        } else {
            console.log("L'année n'est pas bissextile")
        }
    } else {
        console.log("L'année n'est pas bissextile")
    }

})