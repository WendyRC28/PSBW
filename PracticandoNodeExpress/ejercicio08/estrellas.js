// Ejercicio 8 · Relaciones y consultas agregadas (SQLite3 sin Express)
const fs = require("node:fs");
const path = require("node:path");
const sqlite3 = require("sqlite3").verbose();

let db = null;

function conectar(ruta) {
  return new Promise((resolve, reject) => {
    // Esta base la crea nuestro código, por eso se permite crearla si no existe.
    db = new sqlite3.Database(ruta, (err) => (err ? reject(err) : resolve()));
  });
}

function run(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.run(sql, params, function (err) {
      if (err) reject(err);
      else resolve({ changes: this.changes });
    });
  });
}

function get(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.get(sql, params, (err, fila) => (err ? reject(err) : resolve(fila)));
  });
}

function all(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.all(sql, params, (err, filas) => (err ? reject(err) : resolve(filas)));
  });
}

// 1) Activa las claves foráneas EN ESTA CONEXIÓN y comprueba que quedaron activas.
async function activarClavesForaneas() {
  await run("PRAGMA foreign_keys = ON");
  const fila = await get("PRAGMA foreign_keys");
  if (fila.foreign_keys !== 1) {
    throw new Error("No se pudieron activar las claves foráneas");
  }
  return fila.foreign_keys;
}

async function crearTablas() {
  await run(`CREATE TABLE IF NOT EXISTS constelaciones (
    id INTEGER PRIMARY KEY,
    nombre TEXT NOT NULL UNIQUE CHECK (length(trim(nombre)) > 0)
  )`);
  await run(`CREATE TABLE IF NOT EXISTS estrellas (
    id INTEGER PRIMARY KEY,
    nombre TEXT NOT NULL CHECK (length(trim(nombre)) > 0),
    brillo_registrado REAL NOT NULL CHECK (brillo_registrado >= 0),
    constelacion_id INTEGER NOT NULL REFERENCES constelaciones(id)
  )`);
}

// 2) Inserta los datos iniciales. ON CONFLICT(id) DO NOTHING evita duplicar
//    si el script se ejecuta otra vez (se usan los id del JSON).
async function insertarDatosIniciales() {
  const datos = JSON.parse(fs.readFileSync(path.join(__dirname, "..", "material_apoyo", "ejercicio08", "datos.json"), "utf8"));
  let nuevas = 0;

  for (const c of datos.constelaciones) {
    const r = await run("INSERT INTO constelaciones(id, nombre) VALUES (?, ?) ON CONFLICT(id) DO NOTHING", [c.id, c.nombre]);
    nuevas += r.changes;
  }

  // Antes de insertar estrellas se verifica que las claves foráneas estén activas.
  await activarClavesForaneas();

  for (const e of datos.estrellas) {
    const r = await run(
      "INSERT INTO estrellas(id, nombre, brillo_registrado, constelacion_id) VALUES (?, ?, ?, ?) ON CONFLICT(id) DO NOTHING",
      [e.id, e.nombre, e.brillo_registrado, e.constelacion_id]
    );
    nuevas += r.changes;
  }
  return nuevas;
}

async function prepararBase() {
  await activarClavesForaneas();
  await crearTablas();
  return insertarDatosIniciales();
}

async function contar() {
  const c = await get("SELECT COUNT(*) AS n FROM constelaciones");
  const e = await get("SELECT COUNT(*) AS n FROM estrellas");
  return { constelaciones: c.n, estrellas: e.n };
}

// 3) y 4) Resumen con LEFT JOIN + agregación. LEFT JOIN conserva las constelaciones
// sin estrellas: COUNT(e.id) da 0 y AVG da NULL.
function resumenConstelaciones() {
  return all(`
    SELECT c.id,
           c.nombre,
           COUNT(e.id) AS cantidad_estrellas,
           AVG(e.brillo_registrado) AS promedio_brillo
    FROM constelaciones c
    LEFT JOIN estrellas e ON e.constelacion_id = c.id
    GROUP BY c.id, c.nombre
    ORDER BY c.id
  `);
}

function insertarEstrella({ id, nombre, brillo_registrado, constelacion_id }) {
  return run(
    "INSERT INTO estrellas(id, nombre, brillo_registrado, constelacion_id) VALUES (?, ?, ?, ?)",
    [id, nombre, brillo_registrado, constelacion_id]
  );
}

function buscarEstrella(id) {
  return get("SELECT * FROM estrellas WHERE id = ?", [id]);
}

function cerrar() {
  return new Promise((resolve, reject) => db.close((err) => (err ? reject(err) : resolve())));
}

module.exports = {
  conectar, activarClavesForaneas, prepararBase, contar,
  resumenConstelaciones, insertarEstrella, buscarEstrella, cerrar,
};