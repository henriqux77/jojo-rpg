const jogador =
localStorage.getItem("jogador");

document
.getElementById("nomeJogador")
.innerText =
jogador || "Jogador";

function abrirFicha() {

    window.location.href =
    "ficha.html";

}

function abrirStand() {

    window.location.href =
    "stand.html";

}

function abrirInventario() {

    window.location.href =
    "inventario.html";

}

function abrirDiario() {

    window.location.href =
    "diario.html";

}