/* 
Proporcione un ejemplo concreto de encadenamiento de promesas. 
*/
const promesa = new Promise((resolve) => {
    setTimeout(() => {
        resolve(5);
    }, 1000);
});

promesa
.then(num => {
    console.log("Número: ", num);
    return num * 2;
})
.then(resultado => {
    console.log("Multiplicado por 2:", resultado);
    return resultado + 3;
})
.then(final => {
    console.log("Resultado final:", final);
});