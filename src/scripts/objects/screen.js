const screen = {
    userProfile: document.querySelector('.profile-data'),
    renderUser(user) {
        this.userProfile.innerHTML = 
        `<div class="info">
            <img src="${user.avatarUrl}" alt="foto do perfil do usuário">
            <div class="data">
                <h1>${user.name ?? 'não possui nome cadastrado 😢'}</h1>
                <p>${user.bio ?? 'não possui bio cadastrada 😢'} </p>
                <p>👥 Seguidores: ${user.followers ?? 'não possui seguidores 😢'}</p>
                <p>👾 Seguindo: ${user.following ?? 'não segue ninguém 😢'}</p>
            </div>
        </div>`

        let repositorieItems = ''
        user.repositories.forEach(repo => repositorieItems += 
        `<li>
            <a href="${repo.html_url} target="_blank"">${repo.name} 
                <h3 >${repo.name}</h3>
                <p class="repositorie-item">🍴${repo.forks}</p>
                <p class="repositorie-item">⭐${repo.stars}</p>
                <p class="repositorie-item">👀${repo.watchers}</p>
                <p class="repositorie-item">💻${repo.language ?? 'Não informada'}</p>
            </a>
        </li>`)

        if (user.repositories.length > 0) {
            this.userProfile.innerHTML += `<div class="repositories section">
                                            <h2>Repositórios</h2>
                                            <ul>${repositorieItems}</ul>
                                           </div>`
        }
    },
    renderNotFound() {
        this.userProfile.innerHTML = "<h3>Usuário não encontrado</h3>"
    }
}
export { screen }