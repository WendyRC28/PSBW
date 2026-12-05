// Ejercicio 2 · Estadísticas con filtros
// Ejecutar desde la raíz: node ejercicio02/server.js   (puerto 3002)
const express = require("express");

const app = express();
const PUERTO = 3002;

app.use(express.json());

const esNumeroFinito = (valor) => typeof valor === "number" && Number.isFinite(valor);

app.post("/api/estadisticas", (req, res) => {
  const cuerpo = req.body;

  if (!cuerpo || typeof cuerpo !== "object" || Array.isArray(cuerpo)) {
    return res.status(400).json({ error: "El cuerpo debe ser un objeto JSON" });
  }

  const { mediciones, minimo, maximo } = cuerpo;

  // 1) Validar primero el arreglo completo.
  if (!Array.isArray(mediciones) || mediciones.length === 0) {
    return res.status(400).json({ error: "mediciones debe ser un arreglo no vacío" });
  }
  const errores = [];
  mediciones.forEach((valor, indice) => {
    if (!esNumeroFinito(valor)) {
      errores.push({ indice, valor, motivo: "Debe ser un número finito" });
    }
  });

  // Límites opcionales: si vienen, deben ser números finitos.
  if (minimo !== undefined && !esNumeroFinito(minimo)) {
    errores.push({ campo: "minimo", valor: minimo, motivo: "Debe ser un número finito" });
  }
  if (maximo !== undefined && !esNumeroFinito(maximo)) {
    errores.push({ campo: "maximo", valor: maximo, motivo: "Debe ser un número finito" });
  }
  if (errores.length > 0) {
    return res.status(400).json({ errores });
  }

  if (minimo !== undefined && maximo !== undefined && minimo > maximo) {
    return res.status(400).json({ error: "minimo no puede ser mayor que maximo" });
  }

  // 2) Filtrar (filter crea un arreglo nuevo; no se modifica el recibido).
  const seleccion = mediciones.filter(
    (m) => (minimo === undefined || m >= minimo) && (maximo === undefined || m <= maximo)
  );

  // 3) Sin coincidencias: no se divide entre cero.
  if (seleccion.length === 0) {
    return res.status(200).json({ cantidad: 0, promedio: null, minimo: null, maximo: null });
  }

  const suma = seleccion.reduce((acc, m) => acc + m, 0);
  const promedio = Math.round((suma / seleccion.length) * 100) / 100; // número, no texto

  res.status(200).json({
    cantidad: seleccion.length,
    promedio,
    minimo: Math.min(...seleccion),
    maximo: Math.max(...seleccion),
  });
});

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
  console.log(`Ejercicio 2 escuchando en http://localhost:${PUERTO}`);
});