const phrase = prompt("Digite uma frase:").toLowerCase();

let vowels = 0;
let consonants = 0;
let spaces = 0;
let numbers = 0;

for (let i = 0; i < phrase.length; i++) {
    const char = phrase.charAt(i);

    switch (char) {
        case "a":
        case "á":
        case "à":
        case "â":
        case "ã":
        case "e":
        case "é":
        case "ê":
        case "i":
        case "í":
        case "o":
        case "ó":
        case "ô":
        case "õ":
        case "u":
        case "ú":
            vowels++;
            break;
        case " ":
            spaces++;
            break;
        default:
            if (char >= "0" && char <= "9") {
                numbers++;
            } else if ((char >= "a" && char <= "z") || char === "ç") {
                consonants++;
            }
    }
}

console.log("Vogais: " + vowels);
console.log("Consonantes: " + consonants);
console.log("Espaços: " + spaces);
console.log("Números: " + numbers);