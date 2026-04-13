# Desafio JavaScript Avançado - Projeto de Mundo Real Utilizando Fetch Consumindo API do GitHub

Esse é um desafio proposto pelo curso DevQuest, da empresa Dev em Dobro.


## Índice

- [Visão geral](#visao-geral)
  - [O desafio](#o-desafio)
  - [Capturas de tela](#capturas-de-tela)
- [Meu processo](#meu-processo)
  - [Construído com](#construido-com)
  - [O que eu aprendi](#o-que-eu-aprendi)
- [Autor](#autor)


## Visão geral

### O desafio

Os usuário devem ser capazes fazer uma pesquisa de perfil de usuários do GitHub, em que apresenta nome, bio, quantidade de seguidores, quantos estão o seguindo e os últimos dez repositórios. Além disso, também exige uma mensagem de erro caso nenhum dado seja inserido ou o usuário não exista.

### Capturas de tela

![](./src/images/captura-de-tela-1.png)
![](./src/images/captura-de-tela-2.png)
![](./src/images/captura-de-tela-3.png)


## Meu processo

### Construído com

- HTML5
- CSS3
- JavaScript

### O que eu aprendi

Neste desafio devemos adicionar algumas funcionalidades de um código já existente. Interessante de se abordar porque nos coloca em uma situação que simula um trabalho em uma empresa; tanto no sentido de cumprir com uma nova exigência, quanto no sentido de mexer em um código que não foi completamente feito por mim, afinal, toda a estrutura HTML e CSS estava praticamente pronta, com apenas algumas pequenas alterações.

Me ajudou a entender um pouco mais sobre objetos e métodos, diferenciando melhor estes conteúdos. Além de que aos poucos o JavaScript vai se tornando menos confuso.

As partes que trabalhei muito neste código foram as seguintes:

```JavaScript
const user = {
    followers: '',
    following: '',
    setInfo(gitHubUser){
        this.followers = gitHubUser.followers
        this.following = gitHubUser.following
        },
    setRepositories(repositories){
        this.repositories = repositories.map(repo => ({
            name: repo.name,
            html_url: repo.html_url,
            forks: repo.forks_count,
            stars: repo.stargazers_count,
            watchers: repo.watchers_count,
            language: repo.language
        }))
    }
}
```

```JavaScript
const screen = {
    userProfile: document.querySelector('.profile-data'),
    renderUser(user) {
        this.userProfile.innerHTML = 
        `<div class="info">
            <div class="data">
                <p>👥 Seguidores: ${user.followers ?? 'não possui seguidores 😢'}</p>
                <p>👾 Seguindo: ${user.following ?? 'não segue ninguém 😢'}</p>
            </div>
        </div>`

        let repositorieItems = ''
        user.repositories.forEach(repo => repositorieItems += 
        `<li>
                <p class="repositorie-item">🍴${repo.forks}</p>
                <p class="repositorie-item">⭐${repo.stars}</p>
                <p class="repositorie-item">👀${repo.watchers}</p>
                <p class="repositorie-item">💻${repo.language ?? 'Não informada'}</p>
        </li>`)
   }
}
```


## Autor

- Linkedin - [Diassis Guerreiro](https://www.linkedin.com/in/diassis-guerreiro/)
- Instagram - [@_di4ssis](https://www.instagram.com/_di4ssis)