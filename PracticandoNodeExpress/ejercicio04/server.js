// Ejercicio 4 · Router y manejo centralizado de errores
// Ejecutar desde la raíz: node ejercicio04/server.js   (puerto 3004)
const express = require("express");
const operaciones = require("./rutas/operaciones");
const { rutaNoEncontrada, manejadorErrores } = require("./errores");

const app = express();
const PUERTO = 3004;

app.use(express.json());

// Todas las rutas del router quedan bajo /api/operaciones
app.use("/api/operaciones", operaciones);

// Siempre al final: primero el 404 y después el manejador central.
app.use(rutaNoEncontrada);
app.use(manejadorErrores);

app.listen(PUERTO, () => {
  console.log(`Ejercicio 4 escuchando en http://localhost:${PUERTO}`);
});