const readline = require("readline").createInterface({
    input: process.stdin,
    output: process.stdout,
});

readline.question("Entrez un nombre : ", (input) => {
    switch(input){
        case "1":
            console.log("lundi");
        break;
        case "2":
            console.log("mardi");
        break;
        case "3":
            console.log("mercredi");
        break;
        case "4":
            console.log("jeudi");
        break;
        case "5":
            console.log("vendredi");
        break;
        case "6":
            console.log("samedi");
        break;
        case "7":
            console.log("dimanche");
        break;
        default:
            console.log("saisie invalide")
        break;
    }
})

/*  
  readline.question("Entrez un nombre : ", (input) => {
    if (input == 1){
        console.log("Lundi");
    }
    else if (input == 2){
        console.log("Mardi");
    }
    else if (input == 3){
        console.log("Mercredi");
    }
    else if (input == 4){
        console.log("Jeudi");
    }
    else if (input == 5){
        console.log("Vendredi");
    }
    else if (input == 6){
        console.log("Samedi");
    }
    else if (input == 7){
        console.log("Dimanche");
    }
    else {
        console.log("Erreur : Veuillez entrer un nombre entre 1 et 7.");
    }
  })
*/
