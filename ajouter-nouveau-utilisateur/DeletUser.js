function deleteUser(event){
    let userId = event.currentTarget.dataset.user;
    let newUsers = [];
    
    for(let user of users){
        if(user.id != userId){
            newUsers.push(user);
        }
    }
    
    // Met à jour le tableau global
    users.length = 0;
    users.push(...newUsers);
    
    // Réaffiche les utilisateurs
    displayUsers();
    
    // Réinitialise les écouteurs d'événements
    initializeDeleteButtons();
}