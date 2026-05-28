/* =========================
   VARIÁVEIS
========================= */

const buracos = document.querySelectorAll(".buraco");

const placarAcertos = document.getElementById("acertos");
const placarPerdidos = document.getElementById("perdidos");
const placarErrados = document.getElementById("errados");
const placarSaldo = document.getElementById("saldo");

const botaoStart = document.getElementById("start");



let acertos = 0;
let perdidos = 0;
let errados = 0;

let jogoAtivo = false;

let loopJogo;

let nomeJogador = "";



/* =========================
   CRIAR NÚMEROS
========================= */

function criarNumero(valor){

    let texto = valor.toString().padStart(3, "0");

    let html = "";

    for(let numero of texto){

        html += `
            <img src="imagens/caractere_${numero}.gif"
                 alt="${numero}">
        `;
    }

    return html;
}



/* =========================
   ATUALIZAR PLACAR
========================= */

function atualizarPlacar(){

    placarAcertos.innerHTML = criarNumero(acertos);

    placarPerdidos.innerHTML = criarNumero(perdidos);

    placarErrados.innerHTML = criarNumero(errados);

    const saldo = Math.max(acertos - errados, 0);

    placarSaldo.innerHTML = criarNumero(saldo);
}



/* =========================
   ESCONDER YOSHIS
========================= */

function esconderTodos(){

    const yoshis =
    document.querySelectorAll(".yoshi");

    yoshis.forEach((yoshi) => {

        yoshi.style.display = "none";
    });
}



/* =========================
   BURACO ALEATÓRIO
========================= */

function escolherBuraco(){

    const indice =
    Math.floor(Math.random() * buracos.length);

    return buracos[indice];
}



/* =========================
   MOSTRAR YOSHI
========================= */

function mostrarYoshi(){

    if(!jogoAtivo){

        return;
    }

    esconderTodos();

    const buraco = escolherBuraco();

    const yoshi =
    buraco.querySelector(".yoshi");

    yoshi.style.display = "block";



    setTimeout(() => {

        if(yoshi.style.display === "block"){

            yoshi.style.display = "none";

            perdidos++;

            atualizarPlacar();
        }

    }, 900);
}



/* =========================
   CLIQUE NO YOSHI
========================= */

const yoshis =
document.querySelectorAll(".yoshi");

yoshis.forEach((yoshi) => {

    yoshi.addEventListener("click", () => {

        if(yoshi.style.display === "block"){

            acertos++;

            atualizarPlacar();

            yoshi.style.display = "none";
        }

    });

});



/* =========================
   CLIQUE ERRADO
========================= */

buracos.forEach((buraco) => {

    buraco.addEventListener("click", (event) => {

        if(event.target.classList.contains("yoshi")){

            return;
        }

        errados++;

        atualizarPlacar();

    });

});



/* =========================
   LOOP DO JOGO
========================= */

function iniciarLoop(){

    loopJogo = setInterval(() => {

        mostrarYoshi();

    }, 1200);
}



/* =========================
   TIMER
========================= */

let tempo = 30;

function iniciarTimer(){

    const intervaloTempo = setInterval(() => {

        tempo--;

        console.log("Tempo:", tempo);

        if(tempo <= 0){

            clearInterval(intervaloTempo);

            clearInterval(loopJogo);

            jogoAtivo = false;

            esconderTodos();

            salvarPontuacao();

            alert(
                `Fim de jogo!\n\nJogador: ${nomeJogador}\nPontuação: ${Math.max(acertos - errados, 0)}`
            );
        }

    }, 1000);
}



/* =========================
   SALVAR PONTUAÇÃO
========================= */

function salvarPontuacao(){

    const saldo =
    Math.max(acertos - errados, 0);

    const hoje = new Date();

    const data =
    hoje.toLocaleDateString("pt-BR");



    const jogador = {

        nome: nomeJogador,

        pontos: saldo,

        data: data
    };



    let ranking =
    JSON.parse(
        localStorage.getItem("ranking")
    ) || [];



    ranking.push(jogador);



    ranking.sort((a, b) => {

        return b.pontos - a.pontos;
    });



    ranking = ranking.slice(0, 10);



    localStorage.setItem(
        "ranking",
        JSON.stringify(ranking)
    );
}



/* =========================
   START
========================= */

botaoStart.addEventListener("click", () => {

    if(jogoAtivo){

        return;
    }



    nomeJogador =
    prompt("Digite seu nome:");



    if(!nomeJogador){

        nomeJogador = "Player";
    }



    jogoAtivo = true;

    tempo = 30;

    acertos = 0;
    perdidos = 0;
    errados = 0;

    atualizarPlacar();

    iniciarLoop();

    iniciarTimer();

});