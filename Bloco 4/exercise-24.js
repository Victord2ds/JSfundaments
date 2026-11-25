const monthlyRate = 0.005;
const deposit = parseFloat(prompt("Digite o depósito mensal (R$):"));
const months = Number(prompt("Digite a quantidade de meses:"));

let balance = 0;

for (let month = 1; month <= months; month++) {
    balance = (balance + deposit) * (1 + monthlyRate);
    console.log("Mês " + month + ": R$ " + balance.toFixed(2));
}

const totalDeposited = deposit * months;
const earned = balance - totalDeposited;

console.log("Total depositado: R$ " + totalDeposited.toFixed(2));
console.log("Total rendido: R$ " + earned.toFixed(2));