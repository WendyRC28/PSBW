import { useEffect, useState } from "react";
import "./App.css";
import Encabezado from "./components/Encabezado.jsx";
import FormularioMaterial from "./components/FormularioMaterial.jsx";
import Filtros from "./components/Filtros.jsx";
import ListaMateriales from "./components/ListaMateriales.jsx";
import DetalleMaterial from "./components/DetalleMaterial.jsx";
import Resumen from "./components/Resumen.jsx";
import {
  CLAVE_STORAGE, cargarMateriales, crearId, describirMaterial,
  estaDisponible, normalizarTexto, obtenerMaterialesIniciales, validarMaterial,
} from "./utils/materiales.js";

function App() {
  // Ej. 8: se lee localStorage ANTES de que el useEffect guarde
  const [materiales, setMateriales] = useState(() => cargarMateriales());
  const [busqueda, setBusqueda] = useState("");
  const [categoria, setCategoria] = useState("Todas");
  const [soloDisponibles, setSoloDisponibles] = useState(false);
  const [idSeleccionado, setIdSeleccionado] = useState(null);
  const [mensaje, setMensaje] = useState(null);

  // Ej. 8: guardar cada vez que cambian los materiales
  useEffect(() => {
    localStorage.setItem(CLAVE_STORAGE, JSON.stringify(materiales));
  }, [materiales]);

  // Ej. 3: registrar
  const agregarMaterial = (datos) => {
    const error = validarMaterial(datos, materiales);
    if (error !== "") {
      setMensaje({ tipo: "error", texto: error });
      return false;
    }
    const nuevoMaterial = {
      id: crearId(),
      nombre: datos.nombre.trim(),
      descripcion: datos.descripcion.trim(),
      categoria: datos.categoria,
      ubicacion: datos.ubicacion.trim(),
      reservado: false,
    };
    setMateriales([...materiales, nuevoMaterial]);
    setMensaje({ tipo: "exito", texto: `Material registrado: ${describirMaterial(nuevoMaterial)}` });
    return true;
  };

  // Ej. 6: reservar / liberar con map + spread
  const cambiarReserva = (id) => {
    setMateriales((anteriores) =>
      anteriores.map((m) => (m.id === id ? { ...m, reservado: !m.reservado } : m))
    );
  };

  // Ej. 4: filtros combinados
  const textoBuscado = normalizarTexto(busqueda);
  const materialesFiltrados = materiales.filter((m) => {
    const coincideNombre = normalizarTexto(m.nombre).includes(textoBuscado);
    const coincideCategoria = categoria === "Todas" || m.categoria === categoria;
    const coincideDisponible = !soloDisponibles || estaDisponible(m);
    return coincideNombre && coincideCategoria && coincideDisponible;
  });

  const limpiarFiltros = () => {
    setBusqueda("");
    setCategoria("Todas");
    setSoloDisponibles(false);
  };

  // Ej. 5: find sobre el arreglo completo
  const materialSeleccionado = materiales.find((m) => m.id === idSeleccionado);

  // Ej. 7: valores derivados
  const total = materiales.length;
  const disponibles = materiales.filter(estaDisponible).length;
  const reservados = total - disponibles;
  const resultados = materialesFiltrados.length;

  // Ej. 8: restablecer
  const restablecerDatos = () => {
    setMateriales(obtenerMaterialesIniciales());
    limpiarFiltros();
    setIdSeleccionado(null);
    setMensaje(null);
  };

  return (
    <div className="app">
      <Encabezado onRestablecer={restablecerDatos} />
      <Resumen total={total} disponibles={disponibles} reservados={reservados} resultados={resultados} />
      <div className="contenido">
        <div className="columna">
          <FormularioMaterial onAgregar={agregarMaterial} mensaje={mensaje} />
          <DetalleMaterial
            idSeleccionado={idSeleccionado}
            material={materialSeleccionado}
            onCerrar={() => setIdSeleccionado(null)}
            onCambiarReserva={cambiarReserva}
          />
        </div>
        <div className="columna">
          <Filtros
            busqueda={busqueda}
            categoria={categoria}
            soloDisponibles={soloDisponibles}
            onCambiarBusqueda={setBusqueda}
            onCambiarCategoria={setCategoria}
            onCambiarSoloDisponibles={setSoloDisponibles}
            onLimpiar={limpiarFiltros}
          />
          <ListaMateriales
            materiales={materialesFiltrados}
            idSeleccionado={idSeleccionado}
            onVerDetalle={setIdSeleccionado}
            onCambiarReserva={cambiarReserva}
          />
        </div>
      </div>
    </div>
  );
}

export default App;