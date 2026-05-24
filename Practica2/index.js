import express from "express"; 
import db from "./db.js";
const app = express();
app.use(express.json());

app.post("/categorias", async(req, res) => {
    const { nombre, descripcion } = req.body;
    const resultado = await db.query(
        "INSERT INTO categorias (nombre, descripcion) VALUES (?, ?)",
        [nombre, descripcion]
    );
    res.status(201).json({resultado});
});

app.get("/categorias", async (req, res) => {
    const [resultado] = await db.query("SELECT * FROM categorias");
    res.json(resultado);
});

app.get("/categorias/:id", async (req, res) => {

    const { id } = req.params;

    const [resultado] = await db.query(

        `SELECT
            c.id AS categoria_id,
            c.nombre AS categoria_nombre,
            c.descripcion,
            p.id AS producto_id,
            p.nombre AS producto_nombre,
            p.precio
        FROM categorias c
        LEFT JOIN productos p
        ON c.id = p.categoria_id
        WHERE c.id = ?`,
        [id]
    );
    if (resultado.length === 0) {
        return res.status(404).json({
            mensaje: "Categoria no encontrada"
        });
    }
    const categoria = {
        id: resultado[0].categoria_id,
        nombre: resultado[0].categoria_nombre,
        descripcion: resultado[0].descripcion,
        productos: []
    };

    resultado.forEach((row) => {
        if (row.producto_id) {
            categoria.productos.push({
                id: row.producto_id,
                nombre: row.producto_nombre,
                precio: row.precio
            });
        }
    });
    res.status(200).json(categoria);
});

app.patch("/categorias/:id", async(req, res) => {
    const { id } = req.params;
    const { nombre, descripcion } = req.body;
    const resultado = await db.query(
        "UPDATE categorias SET nombre = ?, descripcion = ? WHERE id = ?",
        [nombre, descripcion, id]
    );
    res.status(200).json({resultado});
    
});

app.delete("/categorias/:id",async (req, res) => {

    const { id } = req.params;

    const resultadio = await db.query(
        "DELETE FROM categorias WHERE id = ?",
        [id]
    );
    res.status(200).json({mesaje: "Categoria eliminada"});

});

app.listen(3000, () => {
    console.log("Servidor corriendo en puerto 3000");
});