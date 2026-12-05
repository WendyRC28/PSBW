// Módulo de acceso a datos del ejercicio 9: aquí vive TODO el SQL.
const sqlite3 = require("sqlite3").verbose();

let db = null;

function conectar(ruta) {
  return new Promise((resolve, reject) => {
    // OPEN_READWRITE: no crea una base vacía si la ruta está mal escrita.
    db = new sqlite3.Database(ruta, sqlite3.OPEN_READWRITE, (err) => (err ? reject(err) : resolve()));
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

// Recibe filtros YA validados: { estacion?, minimo?, maximo?, pagina, limite }
async function buscarRegistros({ estacion, minimo, maximo, pagina, limite }) {
  const condiciones = [];
  const params = [];

  if (estacion !== undefined) {
    // COLLATE NOCASE ignora mayúsculas/minúsculas solo en A-Z.
    condiciones.push("estacion = ? COLLATE NOCASE");
    params.push(estacion);
  }
  if (minimo !== undefined) {
    condiciones.push("temperatura >= ?");
    params.push(minimo);
  }
  if (maximo !== undefined) {
    condiciones.push("temperatura <= ?");
    params.push(maximo);
  }
  const where = condiciones.length > 0 ? "WHERE " + condiciones.join(" AND ") : "";

  const { total } = await get(`SELECT COUNT(*) AS total FROM registros ${where}`, params);
  const datos = await all(
    `SELECT id, estacion, temperatura, fecha FROM registros ${where}
     ORDER BY id ASC LIMIT ? OFFSET ?`,
    [...params, limite, (pagina - 1) * limite]
  );

  return { total, pagina, limite, datos };
}

module.exports = { conectar, buscarRegistros };
