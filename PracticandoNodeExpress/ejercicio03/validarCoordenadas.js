// Middleware propio: valida el cuerpo ANTES de llegar al manejador de la ruta.
const esNumeroFinito = (valor) => typeof valor === "number" && Number.isFinite(valor);

function validarCampo(errores, cuerpo, campo, min, max) {
  if (!(campo in cuerpo)) {
    errores.push({ campo, motivo: "Es obligatorio" });
  } else if (!esNumeroFinito(cuerpo[campo])) {
    // No se convierten cadenas: "19.4" se rechaza.
    errores.push({ campo, motivo: "Debe ser un número finito (no texto)" });
  } else if (cuerpo[campo] < min || cuerpo[campo] > max) {
    errores.push({ campo, motivo: `Debe estar entre ${min} y ${max}` });
  }
}

function validarCoordenadas(req, res, next) {
  const cuerpo = req.body;

  if (!cuerpo || typeof cuerpo !== "object" || Array.isArray(cuerpo)) {
    return res.status(400).json({
      errores: [{ campo: "cuerpo", motivo: "Debe ser un objeto JSON con latitud y longitud" }],
    });
  }

  // Se acumulan los errores de ambos campos.
  const errores = [];
  validarCampo(errores, cuerpo, "latitud", -90, 90);
  validarCampo(errores, cuerpo, "longitud", -180, 180);

  if (errores.length > 0) {
    return res.status(400).json({ errores }); // NO se llama next()
  }

  next(); // datos correctos: pasa al manejador de la ruta
}

module.exports = validarCoordenadas;