/* 
Crear una función que invierta el orden de las palabras en una frase. 
let cad = miFuncion(“abcd”) 
console.log(obj) // dcba 
*/
const miFuncion = (palabra) => {
    let palInv = "";
    for (const i in palabra) {
        palInv=palabra[i]+palInv;        
    }
    return palInv;
}
let cad = miFuncion("sol");
console.log(cad);
