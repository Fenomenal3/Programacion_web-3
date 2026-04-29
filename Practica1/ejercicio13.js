/*
Proporcione un ejemplo concreto donde el anidamiento de promesas se puede 
reescribir mejor con async/await haciendo el código más limpio y mantenible.
*/
function obtenerUsuario() {
    return Promise.resolve({ id: 1, nombre: "Juan" });
}

function obtenerPedidos(usuarioId) {
    return Promise.resolve([{ id: 101 }, { id: 102 }]);
}

function obtenerDetalle(pedidoId) {
    return Promise.resolve({ id: pedidoId, producto: "Laptop" });
}
async function mostrarDetalle() {
    try {
        const usuario = await obtenerUsuario();
        const pedidos = await obtenerPedidos(usuario.id);
        const detalle = await obtenerDetalle(pedidos[0].id);

        console.log(detalle);
    } catch (err) {
        console.error(err);
    }
}

mostrarDetalle();