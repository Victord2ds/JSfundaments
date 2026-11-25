const invested = parseFloat(prompt("Digite o valor investido (R$):"));
const rate = parseFloat(prompt("Digite a taxa de rendimento mensal (%):"));

if (isNaN(invested) || isNaN(rate) || invested <= 0 || rate <= 0) {
    console.log("Valores inválidos!");
} else {
    const goal = invested * 2;
    let balance = invested;
    let months = 0;

    while (balance < goal) {
        balance = balance * (1 + rate / 100);
        months++;
    }

    console.log("O dinheiro dobra em " + months + " mês(es).");
    console.log("Saldo final: R$ " + balance.toFixed(2));
}