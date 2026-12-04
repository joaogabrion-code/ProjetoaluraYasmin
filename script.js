document.addEventListener("DOMContentLoaded", function () {
    const btnAumentar = document.getElementById("btn-aumentar");
    const btnDiminuir = document.getElementById("btn-diminuir");
    const btnResetar = document.getElementById("btn-resetar");
    const btnContraste = document.getElementById("btn-contraste");
    const avisoAcessibilidade = document.getElementById("aviso-acessibilidade");

    // Configuração do tamanho da letra (em porcentagem)
    const TAMANHO_PADRAO = 100;
    const TAMANHO_MINIMO = 80;
    const TAMANHO_MAXIMO = 150;
    const PASSO = 10;

    let tamanhoAtual = TAMANHO_PADRAO;

    // Função para anunciar mudanças para leitores de tela
    function anunciar(mensagem) {
        avisoAcessibilidade.textContent = "";
        setTimeout(function () {
            avisoAcessibilidade.textContent = mensagem;
        }, 50);
    }

    // Aplica o tamanho da fonte na página
    function aplicarTamanhoFonte(novoTamanho) {
        tamanhoAtual = novoTamanho;
        document.documentElement.style.fontSize = tamanhoAtual + "%";
        try {
            localStorage.setItem("preferenciaFonte", tamanhoAtual);
        } catch (e) {
            // Ignora caso o navegador bloqueie armazenamento local
        }
    }

    // Carrega preferências salvas anteriormente, se existirem
    try {
        const fonteSalva = parseInt(localStorage.getItem("preferenciaFonte"), 10);
        if (!isNaN(fonteSalva) && fonteSalva >= TAMANHO_MINIMO && fonteSalva <= TAMANHO_MAXIMO) {
            aplicarTamanhoFonte(fonteSalva);
        }

        const contrasteSalvo = localStorage.getItem("preferenciaContraste");
        if (contrasteSalvo === "ativo") {
            document.body.classList.add("alto-contraste");
            btnContraste.setAttribute("aria-pressed", "true");
        }
    } catch (e) {
        // Segue com configuração padrão
    }

    // Botão: Aumentar fonte
    btnAumentar.addEventListener("click", function () {
        if (tamanhoAtual < TAMANHO_MAXIMO) {
            aplicarTamanhoFonte(tamanhoAtual + PASSO);
            anunciar("Tamanho da letra aumentado para " + tamanhoAtual + " por cento.");
        } else {
            anunciar("Tamanho máximo da letra atingido.");
        }
    });

    // Botão: Diminuir fonte
    btnDiminuir.addEventListener("click", function () {
        if (tamanhoAtual > TAMANHO_MINIMO) {
            aplicarTamanhoFonte(tamanhoAtual - PASSO);
            anunciar("Tamanho da letra diminuído para " + tamanhoAtual + " por cento.");
        } else {
            anunciar("Tamanho mínimo da letra atingido.");
        }
    });

    // Botão: Voltar ao tamanho original
    btnResetar.addEventListener("click", function () {
        aplicarTamanhoFonte(TAMANHO_PADRAO);
        anunciar("Tamanho da letra restaurado para o original.");
    });

    // Botão: Alto contraste
    btnContraste.addEventListener("click", function () {
        const ativado = document.body.classList.toggle("alto-contraste");
        btnContraste.setAttribute("aria-pressed", ativado ? "true" : "false");

        try {
            localStorage.setItem("preferenciaContraste", ativado ? "ativo" : "inativo");
        } catch (e) {
            // Ignora caso o navegador bloqueie armazenamento local
        }

        if (ativado) {
            anunciar("Modo de alto contraste ativado.");
        } else {
            anunciar("Modo de alto contraste desativado.");
        }
    });
});
