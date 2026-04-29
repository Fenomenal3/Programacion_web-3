import express from "express";
import { check, validationResult } from "express-validator";

const app = express();
app.use(express.json());

app.get(`/`, (req, res) => { res.send(`Desde Get`) });

app.post(`/`, async (req, res) => {
    await check(`nombre`)
        .notEmpty().withMessage(`El nombre no puede ir vacío`)
        .run(req)

    await check(`precio`)
        .notEmpty().withMessage("El precio no puede ir vacío")
        .isNumeric().withMessage(`El precio tiene que ser numérico`)
        .run(req)

    await check(`email`)
        .notEmpty().withMessage(`El email no puede ir vacío`)
        .isEmail().withMessage(`El email no tiene un formato válido`)
        .run(req)

    await check(`password`)
        .notEmpty().withMessage(`La contraseña no puede ir vacía`)
        .isLength({ min: 10 }).withMessage(`La contraseña debe tener mínimo 10 caracteres`)
        .isAlphanumeric().withMessage(`La contraseña solo puede contener letras y números`)
        .run(req)

    const resultado = validationResult(req)
    if (!resultado.isEmpty()) {
        return res.status(400).json({ errores: resultado.array() })
    }

    res.json({ mensaje: `Registro Insertado` })
});

const puerto = 3001;
app.listen(puerto, () => {
    console.log(`Servidor en http://localhost:${puerto}`)
});