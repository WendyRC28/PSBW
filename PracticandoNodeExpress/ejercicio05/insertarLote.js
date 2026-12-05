// Ejercicio 5 · Inserción múltiple con transacción (SQLite3 sin Express)
const sqlite3 = require("sqlite3").verbose();

let db = null;

// Abre la base existente (no la crea: primero hay que prepararla).
function conectar(ruta) {
  return new Promise((resolve, reject) => {
    db = new sqlite3.Database(ruta, sqlite3.OPEN_READWRITE, (err) => {
      if (err) reject(new Error(`No se pudo abrir ${ruta}. ¿Ya ejecutaste preparar.cjs? (${err.message})`));
      else resolve();
    });
  });
}

// db.run con promesa. Se usa function() para poder leer this.lastID y this.changes.
function run(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.run(sql, params, function (err) {
      if (err) reject(err);
      else resolve({ lastID: this.lastID, changes: this.changes });
    });
  });
}

function listar() {
  return new Promise((resolve, reject) => {
    db.all("SELECT id, codigo, masa_gramos FROM muestras ORDER BY id", (err, filas) => {
      if (err) reject(err);
      else resolve(filas);
    });
  });
}

// 1) Valida TODO el lote antes de tocar la base.
function validarLote(muestras) {
  if (!Array.isArray(muestras) || muestras.length === 0) {
    return ["El lote debe ser un arreglo no vacío"];
  }
  const errores = [];
  muestras.forEach((m, i) => {
    if (!m || typeof m !== "object") {
      errores.push(`Muestra ${i}: debe ser un objeto`);
      return;
    }
    if (typeof m.codigo !== "string" || m.codigo.trim() === "") {
      errores.push(`Muestra ${i}: codigo debe ser texto no vacío`);
    }
    if (typeof m.masa_gramos !== "number" || !Number.isFinite(m.masa_gramos) || m.masa_gramos <= 0) {
      errores.push(`Muestra ${i}: masa_gramos debe ser un número finito positivo`);
    }
  });
  return errores;
}

// Inserta todo el lote o nada. Devuelve una promesa.
async function insertarLote(muestras) {
  const errores = validarLote(muestras);
  if (errores.length > 0) {
    throw new Error("Lote rechazado sin modificar la base: " + errores.join("; "));
  }

  // 2) Transacción: los INSERT van con parámetros (?).
  await run("BEGIN TRANSACTION");
  console.log("  BEGIN TRANSACTION");
  try {
    for (const m of muestras) {
      // await: el siguiente INSERT empieza solo cuando terminó el anterior.
      const r = await run("INSERT INTO muestras(codigo, masa_gramos) VALUES (?, ?)", [m.codigo.trim(), m.masa_gramos]);
      console.log(`  INSERT ${m.codigo.trim()} -> correcto dentro de la transacción (id ${r.lastID})`);
    }
    await run("COMMIT"); // solo si TODOS terminaron bien
    console.log("  COMMIT");
    return { insertadas: muestras.length };
  } catch (err) {
    // 3) Cualquier fallo: se deshace todo lo del lote.
    console.log("  INSERT falló:", err.message);
    await run("ROLLBACK");
    console.log("  ROLLBACK");
    throw new Error("Se ejecutó ROLLBACK, no se guardó ninguna muestra del lote: " + err.message);
  }
}

function cerrar() {
  return new Promise((resolve, reject) => {
    db.close((err) => (err ? reject(err) : resolve()));
  });
}

module.exports = { conectar, insertarLote, listar, cerrar };