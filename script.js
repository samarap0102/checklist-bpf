const botoes = document.querySelectorAll(
    ".btn-conforme, .btn-nao-conforme, .btn-nao-se-aplica"
);

botoes.forEach(function(botao) {

    botao.addEventListener("click", function() {

        const grupoBotoes = botao.parentElement;

        const opcoes = grupoBotoes.querySelectorAll(
            ".btn-conforme, .btn-nao-conforme, .btn-nao-se-aplica"
        );

        opcoes.forEach(function(opcao) {
            opcao.classList.remove("selecionado");
        });

        botao.classList.add("selecionado");

    });

});