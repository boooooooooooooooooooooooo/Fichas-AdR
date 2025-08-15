const personagens = [
    {
        nome: "Oráculo",
        imagem: "oraculo.png",
        poderes: "Nenhum, intelecto elevado",
        velocidade: "Média",
        habilidades: "Análise tática, hacking, criminologia"
    },
    {
        nome: "Canário Negro",
        imagem: "dinah4.webp",
        poderes: "Grito supersônico",
        velocidade: "Rápida",
        habilidades: "Artes marciais, análise investigativa, ápice físico"
    },
    {
        nome: "Caçadora",
        imagem: "huntress.jpg",
        poderes: "Nenhum",
        velocidade: "Ágil",
        habilidades: "Tiro com arco, aviação, espionagem, combate corpo a corpo"
    }
];

let atual = 0;
function trocarPersonagem() {
    atual = (atual + 1) % personagens.length;
    const personagem = personagens[atual];

    document.getElementById("personagem").src = personagem.imagem;
    document.getElementById("nome").textContent = personagem.nome;
    document.getElementById("poderes").textContent = personagem.poderes;
    document.getElementById("velocidade").textContent = personagem.velocidade;
    document.getElementById("habilidades").textContent = personagem.habilidades;

}

function mostrarInfo() {
    const info = document.getElementById("info");
    info.classList.toggle("hidden");
}