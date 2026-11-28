import { estaDisponible } from "../utils/materiales.js";

function TarjetaMaterial({ material, seleccionado, onVerDetalle, onCambiarReserva }) {
  const { id, nombre, categoria, ubicacion } = material;
  const disponible = estaDisponible(material);

  return (
    <article className={seleccionado ? "tarjeta seleccionada" : "tarjeta"}>
      <h3>{nombre}</h3>
      <p><strong>Categoría:</strong> {categoria}</p>
      <p><strong>Ubicación:</strong> {ubicacion}</p>
      <p className={disponible ? "estado disponible" : "estado reservado"}>
        {disponible ? "Disponible" : "Reservado"}
      </p>
      <div className="acciones">
        <button type="button" onClick={() => onVerDetalle(id)}>Ver detalle</button>
        <button type="button" className="boton-secundario" onClick={() => onCambiarReserva(id)}>
          {disponible ? "Reservar" : "Liberar"}
        </button>
      </div>
    </article>
  );
}

export default TarjetaMaterial;