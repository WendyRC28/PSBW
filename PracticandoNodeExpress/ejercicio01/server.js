// Ejercicio 1 · Conversión de duraciones por lote
// Ejecutar desde la raíz: node ejercicio01/server.js   (puerto 3001)
const express = require("express");

const app = express();
const PUERTO = 3001;

app.use(express.json());

// Devuelve el motivo por el que un valor NO es válido, o null si es válido.
function motivoInvalido(valor) {
  if (typeof valor !== "number") return "Debe ser un número, no " + (valor === null ? "null" : typeof valor);
  if (!Number.isFinite(valor)) return "Debe ser un número finito";
  if (!Number.isInteger(valor)) return "Debe ser un número entero (sin decimales)";
  if (!Number.isSafeInteger(valor)) return "Está fuera del rango de enteros seguros";
  if (valor < 0) return "No puede ser negativo";
  return null;
}

// Convierte segundos totales en horas, minutos y segundos restantes.
function convertir(total) {
  const horas = Math.floor(total / 3600);
  const minutos = Math.floor((total % 3600) / 60);
  const segundos = total % 60;
  return { segundosOriginales: total, horas, minutos, segundos };
}

app.post("/api/duraciones", (req, res) => {
  const cuerpo = req.body;

  // Error general: no hay objeto, no hay arreglo o está vacío.
  if (!cuerpo || typeof cuerpo !== "object" || Array.isArray(cuerpo)) {
    return res.status(400).json({ error: "El cuerpo debe ser un objeto JSON con la propiedad segundos" });
  }
  if (!Array.isArray(cuerpo.segundos)) {
    return res.status(400).json({ error: "Falta la propiedad segundos o no es un arreglo" });
  }
  if (cuerpo.segundos.length === 0) {
    return res.status(400).json({ error: "El arreglo segundos no puede estar vacío" });
  }

  // 1) Validar TODOS los elementos antes de convertir.
  const errores = [];
  cuerpo.segundos.forEach((valor, indice) => {
    const motivo = motivoInvalido(valor);
    if (motivo) errores.push({ indice, valor, motivo });
  });

  // 3) Si hay al menos uno inválido, se rechaza el lote completo.
  if (errores.length > 0) {
    return res.status(400).json({ errores });
  }

  // 2) Todos válidos: se convierten conservando el orden.
  const resultados = cuerpo.segundos.map(convertir);
  res.status(200).json({ resultados });
});

// JSON mal escrito u otros errores: siempre se responde en JSON.
app.use((req, res) => {
  res.status(404).json({ error: "Ruta no encontrada" });
});
app.use((err, req, res, next) => {
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ error: "El cuerpo no es un JSON válido" });
  }
  console.error(err);
  res.status(500).json({ error: "Error interno del servidor" });
});

app.listen(PUERTO, () => {
  console.log(`Ejercicio 1 escuchando en http://localhost:${PUERTO}`);
});