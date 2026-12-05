// Ejercicio 6 · Consultas con filtros y paginación (SQLite3 sin Express)
const sqlite3 = require("sqlite3").verbose();

let db = null;

function conectar(ruta) {
  return new Promise((resolve, reject) => {
    db = new sqlite3.Database(ruta, sqlite3.OPEN_READWRITE, (err) => {
      if (err) reject(new Error(`No se pudo abrir ${ruta}. ¿Ya ejecutaste preparar.cjs? (${err.message})`));
      else resolve();
    });
  });
}

function get(sql, params) {
  return new Promise((resolve, reject) => {
    db.get(sql, params, (err, fila) => (err ? reject(err) : resolve(fila)));
  });
}

function all(sql, params) {
  return new Promise((resolve, reject) => {
    db.all(sql, params, (err, filas) => (err ? reject(err) : resolve(filas)));
  });
}

// pagina y limite: enteros. pagina >= 1, limite entre 1 y 20.
function validarPaginacion(pagina, limite) {
  if (!Number.isInteger(pagina) || pagina < 1) {
    throw new Error("pagina debe ser un entero mayor o igual a 1");
  }
  if (!Number.isInteger(limite) || limite < 1 || limite > 20) {
    throw new Error("limite debe ser un entero entre 1 y 20");
  }
}

async function buscarObservaciones({ categoria, texto, pagina = 1, limite = 5 } = {}) {
  // 2) Se valida ANTES de ejecutar cualquier consulta.
  validarPaginacion(pagina, limite);
  if (categoria !== undefined && typeof categoria !== "string") {
    throw new Error("categoria debe ser texto");
  }
  if (texto !== undefined && typeof texto !== "string") {
    throw new Error("texto debe ser texto");
  }

  // 1) Se arma el WHERE solo con los filtros presentes, siempre con "?".
  const condiciones = [];
  const params = [];
  if (categoria !== undefined) {
    condiciones.push("categoria = ?");
    params.push(categoria);
  }
  if (texto !== undefined) {
    condiciones.push("descripcion LIKE ?");
    params.push(`%${texto}%`);
  }
  const where = condiciones.length > 0 ? "WHERE " + condiciones.join(" AND ") : "";

  // 3) total cuenta TODAS las coincidencias, no solo las de la página.
  const { total } = await get(`SELECT COUNT(*) AS total FROM observaciones ${where}`, params);

  const offset = (pagina - 1) * limite;
  const datos = await all(
    `SELECT id, categoria, descripcion, fecha FROM observaciones ${where}
     ORDER BY id ASC LIMIT ? OFFSET ?`,
    [...params, limite, offset]
  );

  // 4) Sin coincidencias o página fuera de rango: datos = [] y total real.
  return { total, pagina, limite, datos };
}

function cerrar() {
  return new Promise((resolve, reject) => db.close((err) => (err ? reject(err) : resolve())));
}

module.exports = { conectar, buscarObservaciones, cerrar };