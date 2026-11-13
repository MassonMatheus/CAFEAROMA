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

iniciarAnoAtual();
iniciarStatusLoja();
iniciarMenuCelular();
iniciarFormularioContato();
