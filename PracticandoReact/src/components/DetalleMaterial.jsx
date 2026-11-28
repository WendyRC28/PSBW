import { describirMaterial, estaDisponible } from "../utils/materiales.js";

function DetalleMaterial({ idSeleccionado, material, onCerrar, onCambiarReserva }) {
  if (idSeleccionado === null) {
    return (
      <section className="panel detalle">
        <h2>Detalle</h2>
        <p className="aviso">Selecciona un material para consultar sus datos</p>
      </section>
    );
  }

  if (!material) {
    return (
      <section className="panel detalle">
        <h2>Detalle</h2>
        <p className="mensaje error">El material seleccionado ya no existe en el banco.</p>
        <button type="button" onClick={onCerrar}>Cerrar detalle</button>
      </section>
    );
  }

  const disponible = estaDisponible(material);

  return (
    <section className="panel detalle">
      <h2>Detalle</h2>
      <p className="subtitulo">{describirMaterial(material)}</p>
      <dl>
        <dt>Identificador</dt><dd>{material.id}</dd>
        <dt>Nombre</dt><dd>{material.nombre}</dd>
        <dt>Descripción</dt><dd>{material.descripcion}</dd>
        <dt>Categoría</dt><dd>{material.categoria}</dd>
        <dt>Ubicación</dt><dd>{material.ubicacion}</dd>
        <dt>Disponibilidad</dt>
        <dd className={disponible ? "estado disponible" : "estado reservado"}>
          {disponible ? "Disponible" : "Reservado"}
        </dd>
      </dl>
      <div className="acciones">
        <button type="button" onClick={() => onCambiarReserva(material.id)}>
          {disponible ? "Reservar" : "Liberar"}
        </button>
        <button type="button" className="boton-secundario" onClick={onCerrar}>Cerrar detalle</button>
      </div>
    </section>
  );
}

export default DetalleMaterial;