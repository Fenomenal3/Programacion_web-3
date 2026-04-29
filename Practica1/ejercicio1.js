/*
Crear una función que cuente cuántas veces aparece cada vocal en un texto y devuelva el 
resultado en un objeto. 
let obj = miFuncion(“euforia”) 
console.log(obj) // { a: 1, e: 1, i: 1, o: 1, u: 1 }
*/
const miFuncion = (texto) => {
    const vocales = ['a','e','i','o','u'];
    const resultado = { 
        a:0, 
        e:0, 
        i:0, 
        o:0, 
        u:0 
    };
    texto = texto.toLowerCase();
    for (const i of texto) {
        if (vocales.includes(i))
            resultado[i]++;
    }
    return resultado;
};
let obj = miFuncion("euforia");
console.log(obj); 