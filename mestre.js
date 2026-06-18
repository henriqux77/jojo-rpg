async function carregarJogadores(){

    const div =
    document.getElementById(
        "listaJogadores"
    );

    const { data:fichas } =
    await window.db
    .from("fichas")
    .select("*");

    const { data:stands } =
    await window.db
    .from("stands")
    .select("*");

    div.innerHTML = "";

    if(!fichas || fichas.length === 0){

        div.innerHTML =
        "Nenhuma ficha";

        return;
    }

    fichas.forEach(ficha=>{

        let nomeStand =
        "Sem Stand";

        const stand =
        stands.find(
            s=>s.jogador===ficha.jogador
        );

        if(stand){

            nomeStand =
            stand.nome_stand;

        }

        div.innerHTML += `
        <div class="card">

            <h3>${ficha.jogador}</h3>

            <p>
            Personagem:
            ${ficha.nome_personagem || "-"}
            </p>

            <p>
            HP:
            ${ficha.vida_atual || 0}
            /
            ${ficha.vida_maxima || 0}
            </p>

            <p>
            Stand:
            ${nomeStand}
            </p>

        </div>
        `;
    });

}

async function carregarNPCs(){

    const div =
    document.getElementById(
        "listaNPCs"
    );

    const { data } =
    await window.db
    .from("npcs")
    .select("*");

    div.innerHTML = "";

    if(!data || data.length===0){

        div.innerHTML =
        "Nenhum NPC";

        return;
    }

    data.forEach(npc=>{

        div.innerHTML += `
        <div class="card">

            <h3>${npc.nome}</h3>

            <p>${npc.descricao}</p>

        </div>
        `;

    });

}

async function carregarInimigos(){

    const div =
    document.getElementById(
        "listaInimigos"
    );

    const { data } =
    await window.db
    .from("inimigos")
    .select("*");

    div.innerHTML = "";

    if(!data || data.length===0){

        div.innerHTML =
        "Nenhum inimigo";

        return;
    }

    data.forEach(inimigo=>{

        div.innerHTML += `
        <div class="card">

            <h3>${inimigo.nome}</h3>

            <p>
            HP:
            ${inimigo.vida_atual}
            /
            ${inimigo.vida_maxima}
            </p>

        </div>
        `;

    });

}

async function criarNPC(){

    const nome =
    prompt("Nome do NPC");

    if(!nome) return;

    await window.db
    .from("npcs")
    .insert([
        {
            nome:nome
        }
    ]);

    carregarNPCs();

}

async function criarInimigo(){

    const nome =
    prompt("Nome do inimigo");

    if(!nome) return;

    await window.db
    .from("inimigos")
    .insert([
        {
            nome:nome,
            vida_atual:100,
            vida_maxima:100
        }
    ]);

    carregarInimigos();

}

function iniciarCombate(){

    window.location.href =
    "combate.html";

}

carregarJogadores();
carregarNPCs();
carregarInimigos();