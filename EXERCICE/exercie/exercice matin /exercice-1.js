// exervice : Afficher si le nombre saisi est positif, négatif ou null
const readline = require("readline").createInterface({
    input: process.stdin,
    output: process.stdout,
});

readline.question("Entrez un nombre : ", (input) => {

    if (input > 0) {
        console.log("positive")
    } else if (input < 0) {
        console.log("negative")
    } else { 
        console.log("null")
    }

})