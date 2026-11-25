console.log("Pense em um número de 1 a 100. Eu vou tentar adivinhar!");

let low = 1;
let high = 100;
let attempts = 0;
let found = false;

while (!found && low <= high) {
    const guess = Math.floor((low + high) / 2);
    const answer = prompt("Meu chute: " + guess + ". Seu número é maior, menor ou acertei? (digite maior, menor ou acertou)").trim().toLowerCase();

    if (answer === "acertou") {
        attempts++;
        found = true;
    } else if (answer === "maior") {
        attempts++;
        low = guess + 1;
    } else if (answer === "menor") {
        attempts++;
        high = guess - 1;
    } else {
        console.log("Resposta inválida! Digite maior, menor ou acertou.");
    }
}

if (found) {
    console.log("Acertei em " + attempts + " tentativa(s)!");
} else {
    console.log("Suas respostas não batem... você mudou de número?");
}