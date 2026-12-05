// Demostración del ejercicio 7.
// Uso desde la raíz:  node ejercicio07/demo.js [ruta_de_la_base]
const path = require("node:path");
const { conectar, cambiarEstado, consultar, cerrar } = require("./cambiarEstado");

const ruta = path.resolve(process.argv[2] || path.join(__dirname, "paquetes.sqlite"));

const intentos = [
  { titulo: "id 1: recibido -> despachado (saltar un estado, inválido)", id: 1, estado: "despachado" },
  { titulo: "id 1: recibido -> clasificado (permitido)", id: 1, estado: "clasificado" },
  { titulo: "id 2: clasificado -> recibido (retroceder, inválido)", id: 2, estado: "recibido" },
  { titulo: "id 999 (no existe)", id: 999, estado: "clasificado" },
  { titulo: "id 1: clasificado -> clasificado (repetir, inválido)", id: 1, estado: "clasificado" },
  { titulo: "id 3: despachado -> clasificado (retroceder, inválido)", id: 3, estado: "clasificado" },
  { titulo: "id 2: clasificado -> despachado (permitido)", id: 2, estado: "despachado" },
  { titulo: "Argumento inválido: id -5", id: -5, estado: "clasificado" },
  { titulo: "Argumento inválido: estado 'perdido'", id: 1, estado: "perdido" },
];

async function main() {
  await conectar(ruta);
  console.log("Base:", ruta);

  for (const intento of intentos) {
    console.log("\n==========", intento.titulo, "==========");
    const antes = Number.isInteger(intento.id) && intento.id > 0 ? await consultar(intento.id) : undefined;
    console.log("Antes:  ", antes ? `${antes.codigo} estado=${antes.estado}` : "(sin registro)");
    const r = await cambiarEstado(intento.id, intento.estado);
    console.log("Resultado:", JSON.stringify(r));
    const despues = Number.isInteger(intento.id) && intento.id > 0 ? await consultar(intento.id) : undefined;
    console.log("Después:", despues ? `${despues.codigo} estado=${despues.estado}` : "(sin registro)");
  }

  await cerrar();
  console.log("\nConexión cerrada.");
}

main().catch((err) => {
  console.error("Error en la demostración:", err.message);
  process.exitCode = 1;
});