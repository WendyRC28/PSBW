// Demostración del ejercicio 5.
// Uso desde la raíz:  node ejercicio05/demo.js [ruta_de_la_base]
// Por defecto usa ejercicio05/muestras.sqlite
const path = require("node:path");
const { conectar, insertarLote, listar, cerrar } = require("./insertarLote");

const ruta = path.resolve(process.argv[2] || path.join(__dirname, "muestras.sqlite"));

const lotes = [
  {
    titulo: "Lote correcto",
    datos: [
      { codigo: "M011", masa_gramos: 1.1 },
      { codigo: "M012", masa_gramos: 2.2 },
    ],
  },
  {
    titulo: "Lote con código repetido (M001 viola UNIQUE en el 2.º INSERT)",
    datos: [
      { codigo: "M010", masa_gramos: 1.2 },
      { codigo: "M001", masa_gramos: 5 },
    ],
  },
  {
    titulo: "Lote con masa inválida (negativa)",
    datos: [
      { codigo: "M020", masa_gramos: 3 },
      { codigo: "M021", masa_gramos: -4 },
    ],
  },
  {
    titulo: "Lote vacío",
    datos: [],
  },
];

async function main() {
  await conectar(ruta);
  console.log("Base:", ruta);

  for (const lote of lotes) {
    console.log("\n==========", lote.titulo, "==========");
    console.log("Entrada:", JSON.stringify(lote.datos));
    console.log("ANTES:");
    console.table(await listar());
    try {
      const r = await insertarLote(lote.datos);
      console.log(`ÉXITO: COMMIT, se insertaron ${r.insertadas} muestras`);
    } catch (err) {
      console.log("ERROR:", err.message);
    }
    console.log("DESPUÉS:");
    console.table(await listar());
  }

  await cerrar(); // se cierra cuando TODO terminó
  console.log("\nConexión cerrada.");
}

main().catch((err) => {
  console.error("Error en la demostración:", err.message);
  process.exitCode = 1;
});