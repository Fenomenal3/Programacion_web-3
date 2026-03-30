/* 
 Proporcione un ejemplo para convertir una promesa en un callback. 
*/
function dividir(a, b) {
    return new Promise((resolve, reject) => {
        if (b === 0) {
            reject("División por cero");
        } else {
            resolve(a / b);
        }
    });
}
function dividirCallback(a, b, callback) {
    dividir(a, b)
        .then(res => callback(null, res))
        .catch(err => callback(err, null));
}
dividirCallback(10, 2, (err, res) => {
    if (err) console.log(err);
    else console.log(res);
});