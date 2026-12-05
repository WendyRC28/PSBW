// Crea una COPIA DE PRUEBA sin la tabla registros para provocar un error controlado
// de consulta (SQLITE_ERROR: no such table) y comprobar que la API responde 500.
// No toca ni elimina registros.sqlite.
// Uso desde la raíz:  node ejercicio09/crear_base_error.js
const path = require("node:path");
const sqlite3 = require("sqlite3").verbose();

const ruta = path.join(__dirname, "prueba_error.sqlite");
const db = new sqlite3.Database(ruta, (err) => {
  if (err) {
    console.error(err.message);
    process.exitCode = 1;
    return;
  }
  db.run("CREATE TABLE IF NOT EXISTS otra_tabla (id INTEGER PRIMARY KEY)", (err2) => {
    if (err2) console.error(err2.message);
    else console.log("Copia de prueba lista (sin tabla registros):", ruta);
    db.close();
  });
});