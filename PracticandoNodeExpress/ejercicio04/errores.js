// Errores con código HTTP y middleware central de cuatro parámetros.

// Error "esperado": lleva el código HTTP que debe responderse.
class ErrorHttp extends Error {
  constructor(status, mensaje) {
    super(mensaje);
    this.status = status;
  }
}

// 404 para cualquier ruta que no exista.
function rutaNoEncontrada(req, res, next) {
  next(new ErrorHttp(404, `Ruta no encontrada: ${req.method} ${req.originalUrl}`));
}

// Middleware central: es el ÚNICO lugar donde se arman las respuestas de error.
function manejadorErrores(err, req, res, next) {
  if (err instanceof ErrorHttp) {
    return res.status(err.status).json({ error: err.message });
  }
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ error: "El cuerpo no es un JSON válido" });
  }
  // Error inesperado: se registra en la terminal, pero no se muestran detalles.
  console.error("Error inesperado:", err);
  res.status(500).json({ error: "Error interno del servidor" });
}

module.exports = { ErrorHttp, rutaNoEncontrada, manejadorErrores };