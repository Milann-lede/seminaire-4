// Quand l'utilisateur saisie un caractère dans le champ firstname
// On récupère la valeur complète saisie dans le champ
// On vérifie si la valeur correspond aux critère (regex.test)
//  - Si le format correspond => bordure en gris
//  - Si le format ne correspond pas => bordure en rouge

let firstname = document.querySelector("#firstname");
function test(event){
    let firstnameValue = firstname.value;
    if(/^[A-Za-z\-]*$/.test(firstnameValue)){
        firstname.classList.remove("error");
    } else {
        firstname.classList.add("error");
    }
}
firstname.addEventListener("keyup",test);






/*
Afficher sous le champ "Format du prénom incorrect" quand la saisie est incorrect
*/
