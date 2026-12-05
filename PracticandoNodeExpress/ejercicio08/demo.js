// Demostración del ejercicio 8.
// Uso desde la raíz:  node ejercicio08/demo.js [ruta_de_la_base]
// Por defecto crea (o reutiliza) ejercicio08/estrellas.sqlite
const path = require("node:path");
const e8 = require("./estrellas");

const ruta = path.resolve(process.argv[2] || path.join(__dirname, "estrellas.sqlite"));

async function main() {
  await e8.conectar(ruta);
  console.log("Base:", ruta);

  const fk = await e8.activarClavesForaneas();
  console.log("PRAGMA foreign_keys =", fk, "(1 = activado)");

  console.log("\n========== Preparación (1.ª vez en esta ejecución) ==========");
  let nuevas = await e8.prepararBase();
  console.log("Filas nuevas insertadas:", nuevas, "| Conteo:", await e8.contar());

  console.log("\n========== Preparación (2.ª vez: no debe duplicar) ==========");
  nuevas = await e8.prepararBase();
  console.log("Filas nuevas insertadas:", nuevas, "| Conteo:", await e8.contar());

  console.log("\n========== resumenConstelaciones() ==========");
  const resumen = await e8.resumenConstelaciones();
  console.table(resumen);
  console.log(JSON.stringify(resumen));
  const cisne = resumen.find((c) => c.nombre === "Cisne");
  console.log("Constelación vacía (Cisne):", JSON.stringify(cisne));

  console.log("\n========== Estrella con constelacion_id = 999 ==========");
  const fantasma = { id: 100, nombre: "Estrella fantasma", brillo_registrado: 3, constelacion_id: 999 };
  try {
    await e8.insertarEstrella(fantasma);
    console.log("ERROR: se insertó y no debía");
  } catch (err) {
    console.log("Error capturado:", err.message);
  }
  const guardada = await e8.buscarEstrella(100);
  console.log("¿Quedó guardada la estrella 100?", guardada ? "Sí" : "No");
  console.log("Conteo final:", await e8.contar());

  await e8.cerrar();
  console.log("\nConexión cerrada.");
}

main().catch((err) => {
  console.error("Error en la demostración:", err.message);
  process.exitCode = 1;
});