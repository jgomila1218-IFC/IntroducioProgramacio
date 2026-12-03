const prompt = require('prompt-sync')();
const CONTRASENYA = "LLEVANT"
let i = 1
while (i <= 5) {
    console.log()
    console.log(`Intent ${i} de 5`);
    let introduida = prompt("Introdueix la contrasenya: ")
    if (introduida === CONTRASENYA) {
        console.log("Acces autoritzat");
        break;
    } else {
        console.log("ontrasenya incorrecta");
    }
    i++
}