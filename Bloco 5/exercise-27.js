const saverLevel = 15;
const consumption = parseFloat(prompt("Quanto a bateria gasta por hora (%)?"));

let battery = 100;
let currentConsumption = consumption;
let hours = 0;
let saverHour = 0;
let isSaverOn = false;

if (isNaN(consumption) || consumption <= 0) {
    console.log("Valor inválido!");
} else {
    while (battery > 0) {
        hours++;
        battery -= currentConsumption;

        if (battery < 0) {
            battery = 0;
        }

        console.log("Hora " + hours + ": " + battery.toFixed(1) + "%");

        if (!isSaverOn && battery > 0 && battery <= saverLevel) {
            isSaverOn = true;
            currentConsumption = consumption / 2;
            saverHour = hours;
            console.log("Modo economia ligado!");
        }
    }

    if (isSaverOn) {
        console.log("O modo economia ligou na hora " + saverHour + ".");
    } else {
        console.log("O modo economia não chegou a ligar.");
    }

    console.log("A bateria acabou em " + hours + " hora(s).");
}