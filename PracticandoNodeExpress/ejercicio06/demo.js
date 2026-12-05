// Demostración del ejercicio 6.
// Uso desde la raíz:  node ejercicio06/demo.js [ruta_de_la_base]
const path = require("node:path");
const { conectar, buscarObservaciones, cerrar } = require("./buscarObservaciones");

const ruta = path.resolve(process.argv[2] || path.join(__dirname, "observaciones.sqlite"));

const casos = [
  { titulo: "Ejemplo del PDF (esperado total=5, ids 6 y 10)", filtros: { categoria: "flora", texto: "hojas", pagina: 2, limite: 2 } },
  { titulo: "Sin filtros, valores predeterminados (pagina 1, limite 5)", filtros: {} },
  { titulo: "Solo categoría fauna", filtros: { categoria: "fauna" } },
  { titulo: "Página fuera de rango (datos=[] pero total real)", filtros: { categoria: "flora", texto: "hojas", pagina: 10, limite: 2 } },
  { titulo: "Sin coincidencias (total=0)", filtros: { categoria: "flora", texto: "cuarzo" } },
  { titulo: "Paginación inválida: pagina=0", filtros: { pagina: 0 } },
  { titulo: "Paginación inválida: limite=21", filtros: { limite: 21 } },
  { titulo: "Paginación inválida: limite=2.5", filtros: { limite: 2.5 } },
  { titulo: "Paginación inválida: pagina='2' (texto)", filtros: { pagina: "2" } },
];

async function main() {
  await conectar(ruta);
  console.log("Base:", ruta);

  for (const caso of casos) {
    console.log("\n==========", caso.titulo, "==========");
    console.log("Entrada:", JSON.stringify(caso.filtros));
    try {
      const r = await buscarObservaciones(caso.filtros);
      console.log(`total=${r.total} pagina=${r.pagina} limite=${r.limite} ids=[${r.datos.map((d) => d.id).join(", ")}]`);
      if (r.datos.length > 0) console.table(r.datos);
      else console.log("datos: []");
    } catch (err) {
      console.log("ERROR (no se ejecutó la consulta):", err.message);
    }
  }

  await cerrar();
  console.log("\nConexión cerrada.");
}

main().catch((err) => {
  console.error("Error en la demostración:", err.message);
  process.exitCode = 1;
});