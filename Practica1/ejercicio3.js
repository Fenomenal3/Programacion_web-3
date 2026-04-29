/*
Crear una función que reciba un arreglo de números y devuelva en un objeto a los pares 
e impares: 
let obj = miFuncion([1,2,3,4,5]) 
console.log(obj) // { pares: [2,4], impares: [1,3,5]}
*/
const miFuncion = (arreglo) => {
    const resultado = {
        par:[],
        impar:[]
    }
    for (let i = 0; i < arreglo.length; i++) {
        if (arreglo[i]%2==0){
            resultado.par.push(arreglo[i]);
        }
        if(arreglo[i]%2==1){
            resultado.impar.push(arreglo[i]);
        }
        
    }
    return resultado;
}

let obj = miFuncion([1,2,3,4,5]);
console.log(obj);