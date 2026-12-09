document.addEventListener("DOMContentLoaded", () => {

    let listaFavoritos = JSON.parse(localStorage.getItem("musichub_favoritos")) || [];

    const cardsMusica = document.querySelectorAll(".musica");

    cardsMusica.forEach((card) => {
        const botao = card.querySelector(".favorito");
        const icone = botao.querySelector("i");
        const titulo = card.querySelector(".musica-dados h3").textContent.trim();


        const jaFavoritada = listaFavoritos.some((m) => m.titulo === titulo);
        if (jaFavoritada) {
            botao.classList.add("favoritado");
            icone.classList.replace("fa-regular", "fa-solid");
        }

        botao.addEventListener("click", () => {

            listaFavoritos = JSON.parse(localStorage.getItem("musichub_favoritos")) || [];
            const indice = listaFavoritos.findIndex((m) => m.titulo === titulo);

            if (indice === -1) {

                const novaMusica = {
                    titulo: titulo,
                    artista: card.querySelector(".musica-dados p").textContent.trim(),
                    capa: card.querySelector(".capa-musica").getAttribute("src"),
                    duracao: card.querySelector(".duracao").textContent.trim()
                };

                listaFavoritos.push(novaMusica);
                botao.classList.add("favoritado");
                icone.classList.replace("fa-regular", "fa-solid");
            } else {

                listaFavoritos.splice(indice, 1);
                botao.classList.remove("favoritado");
                icone.classList.replace("fa-solid", "fa-regular");
            }


            localStorage.setItem("musichub_favoritos", JSON.stringify(listaFavoritos));
        });
    });
});