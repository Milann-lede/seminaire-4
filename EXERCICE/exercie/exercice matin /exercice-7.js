const readline = require("readline").createInterface({
    input: process.stdin,
    output: process.stdout,
});


let atrouver = Math.floor(Math.random() * 10) + 1
let tentative = 0;

readline.question("Entrez un nombre : ", (input) => {
        if (input == random) {
            console.log("trouver")
            process.exit(1);
        } else if (input > random) {
            console.log("plus petit")
        } else if (input < random) {
            console.log("plus grand")
        }
});
