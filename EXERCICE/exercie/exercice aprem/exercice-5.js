const users = [
  { id: 1, prenom: "Alice", age: 22, actif: true, role: "étudiant" },
  { id: 2, prenom: "Bob", age: 31, actif: false, role: "formateur" },
  { id: 3, prenom: "Charlie", age: 27, actif: true, role: "étudiant" },
  { id: 4, prenom: "Diane", age: 19, actif: true, role: "étudiant" },
  { id: 5, prenom: "Éric", age: 45, actif: false, role: "administrateur" },
  { id: 6, prenom: "Fatima", age: 29, actif: true, role: "formateur" },
];


let sumAge = 0;
for (let i = 0; i < users.length; i++) {
  sumAge = sumAge + users[i].age;
}

let moyenne = sumAge / users.length;

console.log("La moyenne des âges est :", moyenne);