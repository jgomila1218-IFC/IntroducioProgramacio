const prompt = require('prompt-sync')();
let oct1 = 192
let oct2 = 168
let oct3
let oct4 = 0
let nombreAules
let nombreEquipsAula
let nombreEquip
let ipOct4
let fila = ""

do {
    oct3 = prompt("Tercer octet de la xarxa (192.168.X.0): ")
    nombreAules = Number(prompt("Nombre d'aules (1-4): "))
    nombreEquipsAula = Number(prompt("Equips per aula (1-30): "))
} while ((oct3 < 0 || oct3 > 255) || (nombreAules < 1 || nombreAules > 4) || (nombreEquipsAula < 1 || nombreEquipsAula > 30));

const XARXA = oct1 + "." + oct2 + "." + oct3 + "." + oct4 + "/24"
const ROUTER = oct1 + "." + oct2 + "." + oct3 + "." + "1"
console.log(`Xarxa: ${XARXA}, Router: ${ROUTER}`);

for (let i = 1; i <= nombreAules; i++) {
    switch (i) {
        case 1:
            ipOct4 = 50
            break;
        case 2:
            ipOct4 = 100
            break;
        case 3:
            ipOct4 = 150
            break;
        case 4:
            ipOct4 = 200
            break;
    }
    console.log(`=== Aula numero ${i} ===`)
    console.log(`Impresora --> ${oct1 + "." + oct2 + "." + oct3 + "." + ipOct4}`)
    for (let n = 1; n <= nombreEquipsAula; n++) {
        nombreEquip = n < 10 ? "0" + n : n;
        ipOct4++
        console.log(`A${i}-PC${nombreEquip} --> ${oct1 + "." + oct2 + "." + oct3 + "." + ipOct4}`)
    }
    console.log("Distribució:")
    nombreEquip = 1;
    for (let primer = 1; primer <= nombreEquipsAula; primer += 5) {

        let fila = "";
        for (let e = primer; e < primer + 5 && e <= nombreEquipsAula; e++) {
            nombreEquip = e < 10 ? "0" + e : e;
            fila += `[${nombreEquip}]`;
            nombreEquip++
        }
        console.log(fila);
    }
}






