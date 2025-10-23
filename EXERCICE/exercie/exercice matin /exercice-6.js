const readline = require("readline").createInterface({
    input: process.stdin,
    output: process.stdout,
});

readline.question("Entrez un nombre : ", (input) => {

   let i = 0;
    while (i < input) {       
        i = i + 1;
        console.log(i);


}})