const word = prompt("Digite uma palavra:").trim().toLowerCase();

let reversed = "";

for (let i = word.length - 1; i >= 0; i--) {
    reversed += word.charAt(i);
}

console.log("Palavra invertida: " + reversed);

if (word === reversed) {
    console.log("É um palíndromo!");
} else {
    console.log("Não é um palíndromo.");
}