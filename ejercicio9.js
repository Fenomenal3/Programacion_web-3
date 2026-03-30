/*
Crear una promesa que devuelva un mensaje de éxito después de 3 segundos.
*/
const promesa = new Promise((resolve) => {

    setTimeout(() => {
        resolve("Datos enviados exitosamente.");
    }, 3000);

});

promesa.then(res => console.log(res));