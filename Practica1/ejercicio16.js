// Proporcione un ejemplo para migrar una función con promesas a async/await. 
function obtenerUsuario(id) {
    return new Promise((resolve, reject) => {
        if (id === 1) {
            resolve({ id: 1, nombre: "Juan" });
        } else {
            reject("Usuario no encontrado");
        }
    });
}
obtenerUsuario(1)
    .then(usuario => {
        console.log(usuario);
    })
    .catch(error => {
        console.error(error);
    });
async function mostrarUsuario() {
    try {
        const usuario = await obtenerUsuario(1);
        console.log(usuario);
    } catch (error) {
        console.error(error);
    }
}

mostrarUsuario();