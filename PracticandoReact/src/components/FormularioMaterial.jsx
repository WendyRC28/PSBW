import { useState } from "react";
import { CATEGORIAS } from "../data/materiales.js";

const formularioVacio = { nombre: "", descripcion: "", categoria: "", ubicacion: "" };

function FormularioMaterial({ onAgregar, mensaje }) {
  const [datos, setDatos] = useState(formularioVacio);

  const manejarCambio = (evento) => {
    const { name, value } = evento.target;
    setDatos({ ...datos, [name]: value });
  };

  const manejarEnvio = (evento) => {
    evento.preventDefault();
    const seRegistro = onAgregar(datos);
    if (seRegistro) setDatos(formularioVacio);
  };

  return (
    <section className="panel">
      <h2>Registrar material</h2>
      <form onSubmit={manejarEnvio} className="formulario">
        <label>
          Nombre
          <input type="text" name="nombre" value={datos.nombre} onChange={manejarCambio} />
        </label>
        <label>
          Descripción
          <textarea name="descripcion" value={datos.descripcion} onChange={manejarCambio} rows="2" />
        </label>
        <label>
          Categoría
          <select name="categoria" value={datos.categoria} onChange={manejarCambio}>
            <option value="">Selecciona una categoría</option>
            {CATEGORIAS.map((categoria) => (
              <option key={categoria} value={categoria}>{categoria}</option>
            ))}
          </select>
        </label>
        <label>
          Ubicación
          <input type="text" name="ubicacion" value={datos.ubicacion} onChange={manejarCambio} />
        </label>
        <button type="submit">Registrar</button>
      </form>

      {mensaje && (
        <p className={mensaje.tipo === "error" ? "mensaje error" : "mensaje exito"}>
          {mensaje.texto}
        </p>
      )}
    </section>
  );
}

export default FormularioMaterial;