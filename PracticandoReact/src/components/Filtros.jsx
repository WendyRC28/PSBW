import { CATEGORIAS } from "../data/materiales.js";

function Filtros({ busqueda, categoria, soloDisponibles, onCambiarBusqueda, onCambiarCategoria, onCambiarSoloDisponibles, onLimpiar }) {
  return (
    <section className="panel">
      <h2>Buscar y filtrar</h2>
      <div className="filtros">
        <label>
          Buscar por nombre
          <input type="text" value={busqueda} onChange={(e) => onCambiarBusqueda(e.target.value)} placeholder="Ej. cart" />
        </label>
        <label>
          Categoría
          <select value={categoria} onChange={(e) => onCambiarCategoria(e.target.value)}>
            <option value="Todas">Todas</option>
            {CATEGORIAS.map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </label>
        <label className="casilla">
          <input type="checkbox" checked={soloDisponibles} onChange={(e) => onCambiarSoloDisponibles(e.target.checked)} />
          Solo disponibles
        </label>
        <button type="button" className="boton-secundario" onClick={onLimpiar}>
          Limpiar filtros
        </button>
      </div>
    </section>
  );
}

export default Filtros;