let mavariable = ; //peut être modifiée

const mavariable1 = 10; //ne peut pas être modifiée

let tableau = [1, 2, 3, 4, 5]; // création d'un tableau

mavariable = mavariable * 2; // modification de la valeur de mavariable

console.log(mavariable); // pour afficher la valeur de mavariable

console.log(typeof mavariable); // pour afficher le type de mavariable



// structure conditionnelle
if (mavariable > 10) {
    console.log("mavariable est plus grand que 10");
} else if (mavariable > 4) {
    console.log("mavariable est plus grand que 4 mais pas plus petit que 10");
} else {
    console.log("mavariable est 10 ou moins");
}


/*
switch (mavariable) { // structure conditionnelle alternative
    case 1: // chaque case vérifie une valeur possible de mavariable
        onsole.log("mavariable est égal à 1"); // chaque case doit se terminer par un break
        break;
    case 5:
        console.log("mavariable est égal à 5");
        break;
    case 10:
        console.log("mavariable est égal à 10");
        break;
    default:
        console.log("mavariable n'est pas égal à 1, 5 ou 10");
}
*/


