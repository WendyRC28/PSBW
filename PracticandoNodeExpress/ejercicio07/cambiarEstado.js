// Ejercicio 7 · Actualizaciones condicionadas (SQLite3 sin Express)
const sqlite3 = require("sqlite3").verbose();

let db = null;

const ESTADOS = ["recibido", "clasificado", "despachado"];

// Para cada estado nuevo, el ÚNICO estado anterior desde el que se permite llegar.
// "recibido" no aparece: nunca se puede llegar a él.
const ANTERIOR_PERMITIDO = {
  clasificado: "recibido",
  despachado: "clasificado",
};

function conectar(ruta) {
  return new Promise((resolve, reject) => {
    db = new sqlite3.Database(ruta, sqlite3.OPEN_READWRITE, (err) => {
      if (err) reject(new Error(`No se pudo abrir ${ruta}. ¿Ya ejecutaste preparar.cjs? (${err.message})`));
      else resolve();
    });
  });
}

function run(sql, params) {
  return new Promise((resolve, reject) => {
    db.run(sql, params, function (err) {
      if (err) reject(err);
      else resolve({ changes: this.changes });
    });
  });
}

function get(sql, params) {
  return new Promise((resolve, reject) => {
    db.get(sql, params, (err, fila) => (err ? reject(err) : resolve(fila)));
  });
}

function consultar(id) {
  return get("SELECT id, codigo, estado FROM paquetes WHERE id = ?", [id]);
}

async function cambiarEstado(id, nuevoEstado) {
  // 1) Validación de argumentos.
  if (!Number.isInteger(id) || id <= 0) {
    return { resultado: "argumentos_invalidos", motivo: "id debe ser un entero positivo" };
  }
  if (!ESTADOS.includes(nuevoEstado)) {
    return { resultado: "argumentos_invalidos", motivo: `estado debe ser uno de: ${ESTADOS.join(", ")}` };
  }

  // 3) El UPDATE incluye en el WHERE el estado anterior esperado.
  const anterior = ANTERIOR_PERMITIDO[nuevoEstado];
  if (anterior) {
    const { changes } = await run(
      "UPDATE paquetes SET estado = ? WHERE id = ? AND estado = ?",
      [nuevoEstado, id, anterior]
    );
    if (changes === 1) {
      return { resultado: "actualizado", de: anterior, a: nuevoEstado };
    }
  }

  // 2) No se actualizó nada: ¿no existe o la transición no se permite?
  const paquete = await consultar(id);
  if (!paquete) {
    return { resultado: "no_encontrado" };
  }
  return {
    resultado: "transicion_invalida",
    motivo: `No se permite pasar de ${paquete.estado} a ${nuevoEstado}`,
  };
}

function cerrar() {
  return new Promise((resolve, reject) => db.close((err) => (err ? reject(err) : resolve())));
}

module.exports = { conectar, cambiarEstado, consultar, cerrar };