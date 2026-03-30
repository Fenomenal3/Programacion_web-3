// Proporcione un ejemplo para convertir un callback en una promesa.
function dividir(a, b, callback) {
    if (b === 0) {
        callback("División por cero", null);
    } else {
        callback(null, a / b);
    }
}
/*
dividir(10, 2, (error, resultado) => {
    if (error) {
        console.error(error);
    } else {
        console.log(resultado);
    }
});
*/
function dividirPromesa(a, b) {
    return new Promise((resolve, reject) => {
        if (b === 0) {
            reject("División por cero");
        } else {
            resolve(a / b);
        }
    });
}
dividirPromesa(10, 2)
    .then(resultado => {
        console.log(resultado);
    })
    .catch(error => {
        console.error(error);
    });