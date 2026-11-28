import TarjetaMaterial from "./TarjetaMaterial.jsx";

function ListaMateriales({ materiales, idSeleccionado, onVerDetalle, onCambiarReserva }) {
  return (
    <section className="panel">
      <h2>Materiales</h2>
      {materiales.length === 0 ? (
        <p className="aviso">No hay materiales que coincidan con los filtros</p>
      ) : (
        <div className="lista">
          {materiales.map((material) => (
            <TarjetaMaterial
              key={material.id}
              material={material}
              seleccionado={material.id === idSeleccionado}
              onVerDetalle={onVerDetalle}
              onCambiarReserva={onCambiarReserva}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default ListaMateriales;