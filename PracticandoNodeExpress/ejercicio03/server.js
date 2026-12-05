// Ejercicio 3 · Validaciones mediante middleware
// Ejecutar desde la raíz: node ejercicio03/server.js   (puerto 3003)
const express = require("express");
const validarCoordenadas = require("./validarCoordenadas");

const app = express();
const PUERTO = 3003;

app.use(express.json());

// El middleware se ejecuta primero; el manejador solo corre si llamó next().
app.post("/api/coordenadas", validarCoordenadas, (req, res) => {
  const { latitud, longitud } = req.body;
  res.status(200).json({ valida: true, coordenadas: { latitud, longitud } });
});

app.use((req, res) => {
  res.status(404).json({ error: "Ruta no encontrada" });
});
app.use((err, req, res, next) => {
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ errores: [{ campo: "cuerpo", motivo: "JSON inválido" }] });
  }
  console.error(err);
  res.status(500).json({ error: "Error interno del servidor" });
});

app.listen(PUERTO, () => {
  console.log(`Ejercicio 3 escuchando en http://localhost:${PUERTO}`);
});