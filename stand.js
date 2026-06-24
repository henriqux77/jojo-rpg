const jogador =
localStorage.getItem("jogador");

document
.getElementById("nomeJogador")
.innerText =
"Stand de " + jogador;

async function carregarStand() {

    const { data, error } =
    await window.db
    .from("stands")
    .select("*")
    .eq("jogador", jogador)
    .single();

    if (error && error.code !== "PGRST116") {

        console.log(error);

        return;
    }

    if (!data) return;

    document.getElementById("nomeStand").value =
    data.nome_stand || "";

    document.getElementById("tipoStand").value =
    data.tipo || "";

    document.getElementById("descricao").value =
    data.descricao || "";

    document.getElementById("habilidade").value =
    data.habilidade || "";

    document.getElementById("imagem").value =
    data.imagem || "";

    document.getElementById("poder").value =
    data.poder || 0;

    document.getElementById("velocidade").value =
    data.velocidade || 0;

    document.getElementById("alcance").value =
    data.alcance || 0;

    document.getElementById("durabilidade").value =
    data.durabilidade || 0;

    document.getElementById("precisao").value =
    data.precisao || 0;

    document.getElementById("potencial").value =
    data.potencial || 0;
}

async function salvarStand() {

    const stand = {

        jogador: jogador,

        nome_stand:
        document.getElementById("nomeStand").value,

        tipo:
        document.getElementById("tipoStand").value,

        descricao:
        document.getElementById("descricao").value,

        habilidade:
        document.getElementById("habilidade").value,

        imagem:
        document.getElementById("imagem").value,

        poder:
        Number(document.getElementById("poder").value),

        velocidade:
        Number(document.getElementById("velocidade").value),

        alcance:
        Number(document.getElementById("alcance").value),

        durabilidade:
        Number(document.getElementById("durabilidade").value),

        precisao:
        Number(document.getElementById("precisao").value),

        potencial:
        Number(document.getElementById("potencial").value)

    };

    const { error } =
    await window.db
    .from("stands")
    .upsert(stand);

    if (error) {

        alert(error.message);

        return;
    }

    alert("Stand salvo!");
}

function voltar() {

    window.location.href =
    "player.html";

}
function notaParaValor(nota){

    switch(nota){

        case "A": return 5;
        case "B": return 4;
        case "C": return 3;
        case "D": return 2;
        case "E": return 1;

        default: return 0;

    }

}

function desenharGrafico(){

    const canvas =
    document.getElementById("graficoStand");

    if(!canvas) return;

    const ctx =
    canvas.getContext("2d");

    const centroX =
    canvas.width / 2;

    const centroY =
    canvas.height / 2;

    const raio =
    150;

    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );

    const atributos = [

        {
            nome:"PODER",
            valor:notaParaValor(
                document.getElementById("poder").value
            )
        },

        {
            nome:"VELOCIDADE",
            valor:notaParaValor(
                document.getElementById("velocidade").value
            )
        },

        {
            nome:"ALCANCE",
            valor:notaParaValor(
                document.getElementById("alcance").value
            )
        },

        {
            nome:"DURABILIDADE",
            valor:notaParaValor(
                document.getElementById("durabilidade").value
            )
        },

        {
            nome:"PRECISÃO",
            valor:notaParaValor(
                document.getElementById("precisao").value
            )
        },

        {
            nome:"POTENCIAL",
            valor:notaParaValor(
                document.getElementById("potencial").value
            )
        }

    ];

    ctx.strokeStyle =
    "#666";

    ctx.lineWidth = 1;

    for(let nivel = 1; nivel <= 5; nivel++){

        ctx.beginPath();

        for(let i = 0; i < 6; i++){

            const angulo =
            (Math.PI * 2 / 6) * i
            - Math.PI / 2;

            const x =
            centroX +
            Math.cos(angulo) *
            (raio * nivel / 5);

            const y =
            centroY +
            Math.sin(angulo) *
            (raio * nivel / 5);

            if(i === 0){

                ctx.moveTo(x,y);

            }else{

                ctx.lineTo(x,y);

            }

        }

        ctx.closePath();
        ctx.stroke();

    }

    atributos.forEach((a,i)=>{

        const angulo =
        (Math.PI * 2 / 6) * i
        - Math.PI / 2;

        const x =
        centroX +
        Math.cos(angulo) *
        raio;

        const y =
        centroY +
        Math.sin(angulo) *
        raio;

        ctx.beginPath();
        ctx.moveTo(centroX,centroY);
        ctx.lineTo(x,y);
        ctx.stroke();

        ctx.fillStyle =
        "white";

        ctx.font =
        "bold 16px Arial";

        ctx.fillText(
            a.nome,
            x - 40,
            y
        );

    });

    ctx.beginPath();

    atributos.forEach((a,i)=>{

        const angulo =
        (Math.PI * 2 / 6) * i
        - Math.PI / 2;

        const x =
        centroX +
        Math.cos(angulo) *
        (raio * a.valor / 5);

        const y =
        centroY +
        Math.sin(angulo) *
        (raio * a.valor / 5);

        if(i === 0){

            ctx.moveTo(x,y);

        }else{

            ctx.lineTo(x,y);

        }

    });

    ctx.closePath();

    ctx.fillStyle =
    "rgba(111,44,255,0.5)";

    ctx.fill();

    ctx.strokeStyle =
    "#b86cff";

    ctx.lineWidth = 4;

    ctx.stroke();

}
document
.querySelectorAll("select")
.forEach(select => {

    select.addEventListener(
        "change",
        desenharGrafico
    );

});

carregarStand();