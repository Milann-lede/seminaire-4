let searchInput = document.querySelector("#searchInput");
let listUserDom = document.querySelector("#listUser");

function searchUser(){
    listUserDom.innerHTML = "";
    for(let user of users){
        // Recherche dans le prénom ET le nom
        let fullName = `${user.firstName} ${user.lastName}`.toLowerCase();
        if(fullName.includes(searchInput.value.toLowerCase())){
            listUserDom.innerHTML += showUser(user);
        }
    }
    initializeDeleteButtons(); // Réinitialise les boutons après la recherche
}

searchInput.addEventListener('keyup', searchUser);