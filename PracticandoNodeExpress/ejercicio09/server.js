// Ejercicio 9 · API con filtros combinados y SQLite3
// Ejecutar desde la raíz:  node ejercicio09/server.js            (puerto 3009)
// Prueba de error 500:     node ejercicio09/server.js ejercicio09/prueba_error.sqlite
const path = require("node:path");
const express = require("express");
const { conectar, buscarRegistros } = require("./consultas");

const app = express();
const PUERTO = 3009;
const RUTA_BD = path.resolve(process.argv[2] || path.join(__dirname, "registros.sqlite"));

class ErrorValidacion extends Error {}

// Lee un query param como texto único. Devuelve undefined si no viene.
function leerTexto(query, nombre) {
  const valor = query[nombre];
  if (valor === undefined) return undefined;
  if (Array.isArray(valor)) throw new ErrorValidacion(`El parámetro ${nombre} está repetido`);
  if (typeof valor !== "string" || valor.trim() === "") throw new ErrorValidacion(`El parámetro ${nombre} está vacío`);
  return valor;
}

function leerNumero(query, nombre) {
  const texto = leerTexto(query, nombre);
  if (texto === undefined) return undefined;
  const numero = Number(texto);
  if (!Number.isFinite(numero)) throw new ErrorValidacion(`El parámetro ${nombre} debe ser un número finito`);
  return numero;
}

// Mismas reglas del ejercicio 6, pero aquí llegan como texto.
function leerEntero(query, nombre, predeterminado, min, max) {
  const texto = leerTexto(query, nombre);
  if (texto === undefined) return predeterminado;
  if (!/^-?\d+$/.test(texto.trim())) throw new ErrorValidacion(`El parámetro ${nombre} debe ser un número entero`);
  const numero = Number(texto);
  if (numero < min || numero > max) {
    throw new ErrorValidacion(
      max === Infinity ? `${nombre} debe ser mayor o igual a ${min}` : `${nombre} debe estar entre ${min} y ${max}`
    );
  }
  return numero;
}

function validarFiltros(query) {
  const filtros = {
    estacion: leerTexto(query, "estacion"),
    minimo: leerNumero(query, "minimo"),
    maximo: leerNumero(query, "maximo"),
    pagina: leerEntero(query, "pagina", 1, 1, Infinity),
    limite: leerEntero(query, "limite", 5, 1, 20),
  };
  if (filtros.minimo !== undefined && filtros.maximo !== undefined && filtros.minimo > filtros.maximo) {
    throw new ErrorValidacion("minimo no puede ser mayor que maximo");
  }
  return filtros;
}

// GET /api/registros — el manejador no contiene SQL: llama al módulo consultas.js
app.get("/api/registros", async (req, res) => {
  let filtros;
  try {
    filtros = validarFiltros(req.query);
  } catch (err) {
    return res.status(400).json({ error: err.message });
  }

  try {
    const resultado = await buscarRegistros(filtros); // se responde al terminar la consulta
    res.status(200).json(resultado);
  } catch (err) {
    console.error("Error de SQLite3:", err.message); // detalle solo en la terminal
    res.status(500).json({ error: "Error interno al consultar los registros" });
  }
});

app.use((req, res) => {
  res.status(404).json({ error: "Ruta no encontrada" });
});
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: "Error interno del servidor" });
});

conectar(RUTA_BD)
  .then(() => {
    app.listen(PUERTO, () => {
      console.log(`Ejercicio 9 escuchando en http://localhost:${PUERTO}`);
      console.log("Base de datos:", RUTA_BD);
    });
  })
  .catch((err) => {
    console.error(`No se pudo abrir ${RUTA_BD}. ¿Ya ejecutaste preparar.cjs? (${err.message})`);
    process.exitCode = 1;
  });