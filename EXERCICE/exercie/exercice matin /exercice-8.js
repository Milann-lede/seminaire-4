const readline = require("readline").createInterface({
    input: process.stdin,
    output: process.stdout,
});

readline.question("Entrez un nombre : ", (input) => {
    for(let i =1;i<=10;i++){
        console.log(input + " * " + i + " = " + input*i)
    }
});