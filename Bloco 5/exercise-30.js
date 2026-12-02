const estoque = {
    A1: { produto: "Água", preco: 3.5, quantidade: 3 },
    A2: { produto: "Refrigerante", preco: 6, quantidade: 2 },
    B1: { produto: "Salgadinho", preco: 7.5, quantidade: 2 },
    B2: { produto: "Chocolate", preco: 5, quantidade: 1 }
};

let faturamento = 0;
let vendas = 0;

function formatarDinheiro(valor) {
    return "R$ " + valor.toFixed(2).replace(".", ",");
}

while (true) {
    const resposta = prompt("Escolha A1 (Água), A2 (Refrigerante), B1 (Salgadinho), B2 (Chocolate) ou sair:");
    const codigo = resposta === null ? "SAIR" : resposta.trim().toUpperCase();

    if (codigo === "SAIR") {
        break;
    }

    let produto;
    switch (codigo) {
        case "A1":
            produto = estoque.A1;
            break;
        case "A2":
            produto = estoque.A2;
            break;
        case "B1":
            produto = estoque.B1;
            break;
        case "B2":
            produto = estoque.B2;
            break;
        default:
            console.log("Código inválido. Escolha A1, A2, B1 ou B2.");
            continue;
    }

    if (produto.quantidade === 0) {
        console.log(produto.produto + " está esgotado.");
        continue;
    }

    console.log(produto.produto + ": " + formatarDinheiro(produto.preco) +
        " | Estoque: " + produto.quantidade);

    let valorInserido = 0;
    while (valorInserido < produto.preco) {
        const entrada = prompt("Preço: " + formatarDinheiro(produto.preco) + ". Insira dinheiro:");

        if (entrada === null) {
            console.log("Compra cancelada.");
            console.log("Valor devolvido: " + formatarDinheiro(valorInserido));
            break;
        }

        const valor = Number(entrada.trim().replace(",", "."));

        if (isNaN(valor) || !isFinite(valor) || valor <= 0) {
            console.log("Valor inválido. Insira um valor maior que zero.");
            continue;
        }

        valorInserido += valor;
        if (valorInserido < produto.preco) {
            console.log("Dinheiro faltante: " +
                formatarDinheiro(produto.preco - valorInserido));
        }
    }

    if (valorInserido < produto.preco) {
        continue;
    }

    const troco = valorInserido - produto.preco;
    produto.quantidade--;
    faturamento += produto.preco;
    vendas++;

    console.log("Compra realizada: " + produto.produto + ".");
    console.log("Troco: " + formatarDinheiro(troco));
    console.log("Estoque restante: " + produto.quantidade);
}

console.log("Máquina desligada.");
console.log("Faturamento total: " + formatarDinheiro(faturamento));
console.log("Vendas realizadas: " + vendas);