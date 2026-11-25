
console.log("Apuração da eleição do grêmio");

const totalVotos = Number(prompt("Quantidade de votos:"));

let c1 = 0;
let c2 = 0;
let c3 = 0;
let nulos = 0;

for (let i = 1; i <= totalVotos; i++) {
    let voto = Number(prompt("Voto " + i + " (1, 2, 3 ou 0 para nulo):"));

    // repete até digitar um voto válido
    while (isNaN(voto) || voto < 0 || voto > 3 || !Number.isInteger(voto)) {
        console.log("Voto inválido!");
        voto = Number(prompt("Voto " + i + " (1, 2, 3 ou 0 para nulo):"));
    }

    switch (voto) {
        case 1:
            c1++;
            break;
        case 2:
            c2++;
            break;
        case 3:
            c3++;
            break;
        default:
            nulos++;
    }
}

console.log("Candidato 1: " + c1);
console.log("Candidato 2: " + c2);
console.log("Candidato 3: " + c3);
console.log("Nulos: " + nulos);

let maior = c1;
if (c2 > maior) maior = c2;
if (c3 > maior) maior = c3;

let empatados = 0;
if (c1 === maior) empatados++;
if (c2 === maior) empatados++;
if (c3 === maior) empatados++;

if (maior === 0) {
    console.log("Nenhum voto válido.");
} else if (empatados > 1) {
    console.log("Houve empate!");
} else if (c1 === maior) {
    console.log("Vencedor: Candidato 1");
} else if (c2 === maior) {
    console.log("Vencedor: Candidato 2");
} else {
    console.log("Vencedor: Candidato 3");
}