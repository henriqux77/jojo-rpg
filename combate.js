const jogador = localStorage.getItem("jogador");

async function carregarCombate() {

    document.getElementById("nomeJogador").innerText =
    jogador;

    // Ficha
    const { data: ficha } =
    await window.db
    .from("fichas")
    .select("*")
    .eq("jogador", jogador)
    .single();

    if (ficha) {

        atualizarHP(
            ficha.vida_atual || 100,
            ficha.vida_maxima || 100
        );

        atualizarEnergia(
            ficha.energia_atual || 100,
            ficha.energia_maxima || 100
        );

    }

    // Stand
    const { data: stand } =
    await window.db
    .from("stands")
    .select("*")
    .eq("jogador", jogador)
    .single();

    if (!stand) return;

    document.getElementById("nomeStand").innerText =
    stand.nome_stand || "Sem Stand";

    carregarLista(
        "listaGolpes",
        stand.golpes
    );

    carregarLista(
        "listaHabilidades",
        stand.habilidades
    );

    carregarLista(
        "listaCombos",
        stand.combos
    );

}

function atualizarHP(atual,maximo){

    const porcentagem =
    (atual/maximo)*100;

    document
    .getElementById("barraHP")
    .style.width =
    porcentagem + "%";

    document
    .getElementById("textoHP")
    .innerText =
    atual + " / " + maximo;

}

function atualizarEnergia(atual,maximo){

    const porcentagem =
    (atual/maximo)*100;

    document
    .getElementById("barraEnergia")
    .style.width =
    porcentagem + "%";

    document
    .getElementById("textoEnergia")
    .innerText =
    atual + " / " + maximo;

}

function carregarLista(id, texto){

    const div =
    document.getElementById(id);

    div.innerHTML = "";

    if(!texto){

        div.innerHTML =
        "<p>Nenhum</p>";

        return;
    }

    const lista =
    texto.split("\n");

    lista.forEach(item=>{

        if(item.trim()==="") return;

        div.innerHTML +=
        `
        <button onclick="usarHabilidade('${item}')">
            ${item}
        </button>
        `;

    });

}

function usarHabilidade(nome){

    const efeito =
    document.getElementById("efeitoTela");

    efeito.innerText =
    nome.toUpperCase();

    efeito.style.transition =
    "all 0.2s";

    efeito.style.opacity =
    "1";

    efeito.style.transform =
    "translate(-50%,-50%) scale(2)";

    efeito.classList.add("explosao");

    setTimeout(()=>{

        efeito.style.opacity =
        "0";

        efeito.style.transform =
        "translate(-50%,-50%) scale(1)";

        efeito.classList.remove("explosao");

    },2000);

}

carregarCombate();