const users = [
  { id: 1, prenom: "Alice", age: 22, actif: true, role: "étudiant" },
  { id: 2, prenom: "Bob", age: 31, actif: false, role: "formateur" },
  { id: 3, prenom: "Charlie", age: 27, actif: true, role: "étudiant" },
  { id: 4, prenom: "Diane", age: 19, actif: true, role: "étudiant" },
  { id: 5, prenom: "Éric", age: 45, actif: false, role: "administrateur" },
  { id: 6, prenom: "Fatima", age: 29, actif: true, role: "formateur" },
];

console.log("")
console.log("exercice-3")
console.log("")

for(let element of users){
    if (element.role == "étudiant")
      console.log(element.prenom)
}