/*
Realizar un código para ejecutar una función callback después 2 segundos.
*/
const saludar = (nombre,apPat,apMat) => {
    console.log("Hola " + nombre +" "+ apPat +" "+ apMat );
}

const Usuario = (callback) => {
    let nombre = "Juan";
    let apPat = "Perez";
    let apMat = "Paz";
    
    setTimeout(() => {
        callback(nombre,apPat,apMat);
    }, 2000);
}
Usuario(saludar);