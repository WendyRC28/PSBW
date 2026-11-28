function Resumen({ total, disponibles, reservados, resultados }) {
  return (
    <section className="panel">
      <h2>Resumen</h2>
      <div className="resumen">
        <div className="dato"><span className="numero">{total}</span><span>Registrados</span></div>
        <div className="dato"><span className="numero">{disponibles}</span><span>Disponibles</span></div>
        <div className="dato"><span className="numero">{reservados}</span><span>Reservados</span></div>
        <div className="dato"><span className="numero">{resultados}</span><span>Resultados del filtro</span></div>
      </div>
      {disponibles === 0 && (
        <p className="mensaje error">Atención: no hay materiales disponibles en este momento.</p>
      )}
    </section>
  );
}

export default Resumen;