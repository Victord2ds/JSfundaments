const waterPrice = 3.50;
const sodaPrice = 6.00;
const chipsPrice = 7.50;
const chocolatePrice = 5.00;

let waterStock = 3;
let sodaStock = 2;
let chipsStock = 2;
let chocolateStock = 1;

let revenue = 0;
let sales = 0;

const menu = "MÁQUINA DE SNACKS\n" +
    "A1 - Água - R$ " + waterPrice.toFixed(2) + "\n" +
    "A2 - Refrigerante - R$ " + sodaPrice.toFixed(2) + "\n" +
    "B1 - Salgadinho - R$ " + chipsPrice.toFixed(2) + "\n" +
    "B2 - Chocolate - R$ " + chocolatePrice.toFixed(2) + "\n" +
    "Digite o código do produto ou 'sair':";

let productCode = prompt(menu).trim().toLowerCase();

while (productCode !== "sair") {
    let productName = "";
    let price = 0;
    let stock = 0;

    switch (productCode) {
        case "a1":
            productName = "Água";
            price = waterPrice;
            stock = waterStock;
            break;
        case "a2":
            productName = "Refrigerante";
            price = sodaPrice;
            stock = sodaStock;
            break;
        case "b1":
            productName = "Salgadinho";
            price = chipsPrice;
            stock = chipsStock;
            break;
        case "b2":
            productName = "Chocolate";
            price = chocolatePrice;
            stock = chocolateStock;
            break;
        default:
            console.log("Código inválido!");
    }

    if (price > 0) {
        if (stock === 0) {
            console.log("Produto esgotado: " + productName);
        } else {
            let money = 0;

            while (money < price) {
                const inserted = parseFloat(prompt("Insira o dinheiro. Faltam R$ " + (price - money).toFixed(2) + ":"));

                if (isNaN(inserted) || inserted <= 0) {
                    console.log("Valor inválido!");
                } else {
                    money += inserted;
                }
            }

            const change = money - price;

            switch (productCode) {
                case "a1":
                    waterStock--;
                    break;
                case "a2":
                    sodaStock--;
                    break;
                case "b1":
                    chipsStock--;
                    break;
                case "b2":
                    chocolateStock--;
                    break;
            }

            revenue += price;
            sales++;

            console.log("Venda realizada: " + productName);
            console.log("Troco: R$ " + change.toFixed(2));
        }
    }

    productCode = prompt(menu).trim().toLowerCase();
}

console.log("Máquina desligada.");
console.log("Faturamento total: R$ " + revenue.toFixed(2));
console.log("Vendas realizadas: " + sales);