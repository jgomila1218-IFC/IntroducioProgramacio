const prompt = require('prompt-sync')();
const CONTRASENYA = "SMX2026"
while (true) {
    let intentada = prompt("Introdueix la contrasenya: ");
    if (intentada === CONTRASENYA) {
        console.log("acces autoritzat!!");
        break
    } else {
        console.log("Contrasenya incorrecta, torna-ho a provar");
    }
}