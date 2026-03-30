/*
Crear una función que determine si una cadena es palíndromo (se lee igual al derecho y 
al revés). 
let band = miFuncion(“oruro”) 
console.log(band) // true 
let band = miFuncion(“hola”) 
console.log(band) // false
*/
const miFuncion = (palabra) => {
    palabra = palabra.toLowerCase();
    let palInv = "";
    for (const i in palabra) {
        palInv=palabra[i]+palInv;        
    }
    return palabra === palInv;
}
let band = miFuncion("Oruro");
console.log(band);