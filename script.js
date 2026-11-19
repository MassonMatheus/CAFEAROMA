// ============================================================
// Café Aroma - script.js
// Um único arquivo para as 4 páginas. Cada parte do site fica
// em uma função "iniciar...", chamada no fim do arquivo.
// ============================================================

console.log("O Script.js esta funcionando nessa Bomba"); 

// ---------- Chamadas: liga cada parte do site ----------

function iniciarAnoAtual(){
    const elementoAno = document.querySelector("#ano-atual");
    if (elementoAno === null){
        return;
    }

    const ano = new Date().getFullYear();
    elementoAno.textContent = ano;
}

function iniciarStatusLoja(){
    const elementoStatus = document.querySelector("#status-loja");
    if(elementoStatus === null){
        return;
    }

    const HORA_ABERTURA = 7;
    const HORA_FECHAMENTO = 19;
    const hora = new Date().getHours();
    const aberto = hora >= HORA_ABERTURA && hora < HORA_FECHAMENTO;

    if(aberto){
        elementoStatus.textContent = "Aberto Agora";
        elementoStatus.classList.add("status-aberto");
    }else if (hora < HORA_ABERTURA){
        elementoStatus.textContent = `Fechado agora. Abrimos hoje às ${HORA_ABERTURA}h.`;
        elementoStatus.classList.add("status-fechado");
    } else {
        elementoStatus.textContent = `Fechado agora. Abrimos amanhã as ${HORA_ABERTURA}h.`;
        elementoStatus.classList.add("status-fechado");
    }

}

function iniciarMenuCelular(){
    const botaoMenu = document.querySelector("#botao-menu");
    const menu = document.querySelector(".menu");
    if(botaoMenu === null || menu === null){
        return;
    }

    botaoMenu.addEventListener("click", function(){
        const estaAberto = menu.classList.toggle("aberto");
        botaoMenu.setAttribute("aria-expanded", estaAberto);
    });
}

function mostrarAviso(elemento, texto, tipo){
    elemento.textContent = texto;
    elemento.className = "aviso aviso-" + tipo;
}

function iniciarFormularioContato(){
    const formulario = document.querySelector("#formulario-contato");
    if(formulario === null){
        return;
    }

    const aviso = document.querySelector("#aviso-contato");

    formulario.addEventListener("submit", function(evento){
        evento.preventDefault();

        const nome = document.querySelector("#nome").value.trim();
        const email = document.querySelector("#email").value.trim();
        const mensagem = document.querySelector("#mensagem").value.trim();

        if(nome === "" || email === "" || mensagem === ""){
            mostrarAviso(aviso, "Preencha todos os campos.", "erro");
            return;
        }

        if(mensagem.length < 10){
            mostrarAviso(aviso, "A mensagem precisa ter pelo menos 10 caracteres.", "erro");
            return;
        }

        mostrarAviso(aviso, `Obrigado, ${nome}! Recebemos sua mensagem.`,"sucesso" );
        formulario.reset();
    });
}

// ---------- 5. Depoimentos ----------
function criarCartaoDepoimento(nome, nota, mensagem) {
    const cartao = document.createElement("article");
    cartao.className = "cartao";

    const etiquetaNota = document.createElement("span");
    etiquetaNota.className = "nota";
    etiquetaNota.textContent = `Nota: ${nota}/5`;
    
    const texto = document.createElement("p");
    texto.textContent = `"${mensagem}"`;
    
    const autor = document.createElement("span");
    autor.className = "autor";
    autor.textContent = nome;
    
    cartao.append(etiquetaNota, texto, autor);
    return cartao;
}

function iniciarDepoimentos() {
    const formulario = document.querySelector("#formulario-depoimento");
    if (formulario === null) {
        return;
    }
    const lista = document.querySelector("#lista-depoimentos");
    const aviso = document.querySelector("#aviso-depoimento");

    formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();
    
    const nome = document.querySelector("#nome-depoimento").value.trim();
    const nota = document.querySelector("#nota-depoimento").value;
    const mensagem = document.querySelector("#mensagem-depoimento").value.trim();
    
    if (nome === "" || mensagem === "") {
        mostrarAviso(aviso, "Preencha o nome e a mensagem.", "erro");
        return;
    }
    
    const cartao = criarCartaoDepoimento(nome, nota, mensagem);
    lista.prepend(cartao);

    mostrarAviso(aviso, "Obrigado! Seu depoimento foi publicado.", "sucesso");
    formulario.reset();

    });
}

function semAcento(texto) {
    return texto.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCas
}

function iniciarBuscaCardapio(){
    const campoBusca = document.querySelector("#busca-cardapio");
    if (camposBusca === null){
        return;
    }

    const aviso = document.querySelector("#aviso-busca");
    const secoes = document.querySelectorAll(".secao");

    campoBusca.addEventListener("input", function(){
        const termo = semAcento(campoBusca.value.trim());
        let totalEncontrados = 0;


        for (const secao of secoes){
            const itens = secao.querySelectorAll(".lista-precos li, .cartao");
            if(itens.length === 0){
                continue;
            }

            let encontradosNaSecao = 0;
            for (const item of itens) {
                const nome = semAcento(item.querySelector("span, h3").textContent);
                const combina = nome.includes(termo);
                item.classList.toggle("escondido", !combina);
                if (combina){
                    encontradosNaSecao++;
                }
            }

            secao.classList.toggle("escondido", encontradosNaSecao === 0);
            totalEncontrados += encontradosNaSecao;
        }

        if (totalEncontrados === 0){
            aviso.textContent = "Nenhum item encontrado.";
        }else {
            aviso.textContent = "";
        }
    });
}

// ---------- 7. Monte seu pedido ----------
// Transforma o texto "R$ 12,00" no número 12.
function lerPreco(texto){
    const numero = texto.replace("R$", "").replace(",",".").trim();
    return Number(numero);
}

// Transforma o número 12 no texto "R$ 12,00".
function formatarPreco(valor) {
    return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

//function iniciarPedido()


iniciarAnoAtual();
iniciarStatusLoja();
iniciarMenuCelular();
iniciarFormularioContato();
iniciarDepoimentos();
iniciarBuscaCardapio();
