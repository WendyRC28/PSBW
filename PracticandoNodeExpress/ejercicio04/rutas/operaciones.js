// Router de operaciones. Las rutas solo lanzan errores; no arman respuestas de error.
const express = require("express");
const { ErrorHttp } = require("../errores");

const router = express.Router();

// Lee un query param numérico. Lanza 400 si falta, está vacío, repetido,
// no es numérico o no es finito.
function leerNumero(query, nombre) {
  const texto = query[nombre];
  if (texto === undefined) {
    throw new ErrorHttp(400, `Falta el parámetro ${nombre}`);
  }
  if (Array.isArray(texto)) {
    throw new ErrorHttp(400, `El parámetro ${nombre} está repetido`);
  }
  if (typeof texto !== "string" || texto.trim() === "") {
    throw new ErrorHttp(400, `El parámetro ${nombre} está vacío`);
  }
  const numero = Number(texto);
  if (!Number.isFinite(numero)) {
    throw new ErrorHttp(400, `El parámetro ${nombre} debe ser un número finito`);
  }
  return numero;
}

// GET /api/operaciones/division?a=...&b=...
router.get("/division", (req, res) => {
  const a = leerNumero(req.query, "a");
  const b = leerNumero(req.query, "b");
  if (b === 0) {
    throw new ErrorHttp(422, "Operación no permitida: división entre cero");
  }
  res.status(200).json({ resultado: a / b });
});

// GET /api/operaciones/raiz?valor=...
router.get("/raiz", (req, res) => {
  const valor = leerNumero(req.query, "valor");
  if (valor < 0) {
    throw new ErrorHttp(422, "Operación no permitida: raíz cuadrada de un número negativo");
  }
  res.status(200).json({ resultado: Math.sqrt(valor) });
});

// Ruta SOLO de prueba: simula un fallo inesperado para demostrar el 500 genérico.
router.get("/prueba-error", () => {
  throw new Error("Fallo interno simulado con detalles que no deben mostrarse");
});

module.exports = router;