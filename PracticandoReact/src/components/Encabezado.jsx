function Encabezado({ onRestablecer }) {
  return (
    <header className="encabezado">
      <div>
        <h1>Segunda Vida</h1>
        <p>Banco de materiales para maquetas</p>
      </div>
      <button type="button" className="boton-secundario" onClick={onRestablecer}>
        Restablecer datos iniciales
      </button>
    </header>
  );
}

export default Encabezado;