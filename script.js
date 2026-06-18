

function entrar(nome) {

    localStorage.setItem(
        "jogador",
        nome
    );

    window.location.href =
    "pages/player.html";

}



function entrarMestre(){

    localStorage.setItem(
        "jogador",
        "Mestre"
    );

    window.location.href =
    "pages/mestre.html";

}