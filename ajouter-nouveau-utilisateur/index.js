// 1. Créer une fonction pour fetch les utilisateurs
const users = [];

async function getgoogle(){
    let result = await fetch('http://localhost:3000/user/1',{
        method: "GET"
    });
    let content = await result.json();
    
}



// 2. Adapter ton code actuel pour utiliser ces données

let userDom = "";
for (let user of users) {
  userDom += showUser(user);
}
let listUser = document.querySelector(".list-user");
listUser.innerHTML = userDom;

function showUser(user) {
  return `<div class="user" data-user="${user.id}">
            <div>
              <div class="firstname">${user.firstName}</div>
              <div class="age">${user.lastName} ans</div>
              <div class="role">${user.jobTitle}</div>
            </div>
            <button class="delete-user">
              <i class="fa-solid fa-trash"></i>
            </button>
        </div>`;
}


function addUser() {
  let firstname = document.querySelector('#firstname').value;
  let age = document.querySelector('#age').value;
  let role = document.querySelector('#role').value;

  let user = {
    prenom: firstname,
    age: age,
    role: role
  }

  users.push(user);

  let userDom = showUser(user);
  listUser.innerHTML += userDom;
}

document.querySelector("#addUser").addEventListener('click', addUser)





// document.querySelector("#addUser").onclick = function () {
//   let prenom = document.querySelector("#firstname").value;
//   let age = document.querySelector("#age").value;
//   let role = document.querySelector("#role").value;

//   let nouvelleCase = "";
//   nouvelleCase += `<div class='user'>
//                   <div class="firstname"> ${prenom} </div>
//                     <div class="age"> ${age}</div>
//                     <div class="role"> ${role}</div>
//                   </div>`;

//   document.querySelector(".list-user").innerHTML += nouvelleCase;
// };




