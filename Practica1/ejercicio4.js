/*
Crear una función que reciba un arreglo de números y devuelva el número mayor y el 
menor, en un objeto. 
let obj = miFuncion([3,1,5,4,2]) 
console.log(obj) // { mayor: 5, menor: 1 }
*/
const miFuncion = (arreglo) => {
    let menor = arreglo[0];
    let mayor = arreglo[0];
    const resultado = {
        men:0,
        may:0
    }
    for (let i = 0; i < arreglo.length; i++) {
        if (menor >= arreglo[i])
            menor = arreglo[i];
        if (mayor <= arreglo[i])
            mayor = arreglo[i]        
    }
    resultado.men = menor;
    resultado.may = mayor;
    return resultado; 
}
let obj = miFuncion([11,22,33,44,55]);
console.log(obj)