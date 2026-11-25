const limit = 300;
const discountPercentage = 10;

let total = 0;
let items = 0;
let mostExpensive = 0;

let input = prompt("Digite o preço do item (ou 'fim' para encerrar):").trim().toLowerCase();

while (input !== "fim") {
    const price = parseFloat(input);

    if (isNaN(price) || price <= 0) {
        console.log("Preço inválido!");
    } else {
        total += price;
        items++;

        if (price > mostExpensive) {
            mostExpensive = price;
        }
    }

    input = prompt("Digite o preço do item (ou 'fim' para encerrar):").trim().toLowerCase();
}

console.log("Quantidade de itens: " + items);
console.log("Item mais caro: R$ " + mostExpensive.toFixed(2));
console.log("Total: R$ " + total.toFixed(2));

if (total > limit) {
    const discount = total * discountPercentage / 100;
    const finalTotal = total - discount;

    console.log("Desconto de 10%: R$ " + discount.toFixed(2));
    console.log("Total com desconto: R$ " + finalTotal.toFixed(2));
}