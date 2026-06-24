const jogador =
localStorage.getItem("jogador");

document
.getElementById("nomeJogador")
.innerText =
"Ficha de " + jogador;

async function carregarFicha() {

    const { data, error } =
    await window.db
    .from("fichas")
    .select("*")
    .eq("jogador", jogador)
    .single();

    if (error && error.code !== "PGRST116") {

        console.log(error);

        return;
    }

    if (!data) return;

    document.getElementById("nomePersonagem").value =
    data.nome_personagem || "";

    document.getElementById("ocupacao").value =
    data.ocupacao || "";

    document.getElementById("tipoPersonagem").value =
    data.tipo_personagem || "";

    document.getElementById("xp").value =
    data.xp || 0;

    document.getElementById("pp").value =
    data.pp || 0;

    document.getElementById("ps").value =
    data.ps || 0;

    document.getElementById("forca").value =
    data.forca || 0;

    document.getElementById("destreza").value =
    data.destreza || 0;

    document.getElementById("constituicao").value =
    data.constituicao || 0;

    document.getElementById("inteligencia").value =
    data.inteligencia || 0;

    document.getElementById("sabedoria").value =
    data.sabedoria || 0;

    document.getElementById("carisma").value =
    data.carisma || 0;

    document.getElementById("vidaAtual").value =
    data.vida_atual || 0;

    document.getElementById("vidaMaxima").value =
    data.vida_maxima || 0;

    document.getElementById("energiaAtual").value =
    data.energia_atual || 0;

    document.getElementById("energiaMaxima").value =
    data.energia_maxima || 0;
}

async function salvarFicha() {

    const ficha = {

        jogador: jogador,

        nome_personagem:
        document.getElementById("nomePersonagem").value,

        ocupacao:
        document.getElementById("ocupacao").value,

        tipo_personagem:
        document.getElementById("tipoPersonagem").value,

        xp:
        Number(document.getElementById("xp").value),

        pp:
        Number(document.getElementById("pp").value),

        ps:
        Number(document.getElementById("ps").value),

        forca:
        Number(document.getElementById("forca").value),

        destreza:
        Number(document.getElementById("destreza").value),

        constituicao:
        Number(document.getElementById("constituicao").value),

        inteligencia:
        Number(document.getElementById("inteligencia").value),

        sabedoria:
        Number(document.getElementById("sabedoria").value),

        carisma:
        Number(document.getElementById("carisma").value),

        vida_atual:
        Number(document.getElementById("vidaAtual").value),

        vida_maxima:
        Number(document.getElementById("vidaMaxima").value),

        energia_atual:
        Number(document.getElementById("energiaAtual").value),

        energia_maxima:
        Number(document.getElementById("energiaMaxima").value)

    };
    console.log(ficha);
    const { error } =
await window.db
.from("fichas")
.insert([ficha]);

    if (error) {

        alert(error.message);

        return;
    }

    alert("Ficha salva!");
}

function voltar() {

    window.location.href =
    "player.html";

}

carregarFicha();